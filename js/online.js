// Arkadaşınla online oynama. Kendi sunucumuz ve üyelik yok: iki tarayıcı, herkese açık ücretsiz MQTT sunucuları üzerinden haberleşir.
// Aynı mesaj birkaç sunucuya birden gider, biri çalışmazsa öbürü yeter. Mesajlar linkteki gizli anahtarla şifrelenir, sunucular içeriği göremez.
self.Online = (() => {
  const SERVERS = ['wss://mqtt.eclipseprojects.io/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const te = new TextEncoder(), td = new TextDecoder();

  // ---------- en küçük MQTT 3.1.1 istemcisi (QoS 0)
  const len = n => { const o = []; do { let b = n & 127; n >>= 7; o.push(n ? b | 128 : b); } while (n); return o; };
  const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const packet = (type, body) => Uint8Array.from([type, ...len(body.length), ...body]);
  const connect = id => packet(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str(id)]); // temiz oturum, 40 sn canlılık
  const subscribe = topics => packet(0x82, [0, 1, ...topics.flatMap(t => [...str(t), 0])]);
  const publish = (topic, data, keep) => packet(keep ? 0x31 : 0x30, [...str(topic), ...data]);
  function reader(cb) { // WebSocket parçalarından tam paketleri ayır
    let buf = new Uint8Array(0);
    return chunk => {
      const a = new Uint8Array(buf.length + chunk.length); a.set(buf); a.set(chunk, buf.length); buf = a;
      for (;;) {
        let n = 0, i = 1, k = 0; for (;; i++) { if (i >= buf.length) return; n += (buf[i] & 127) * 2 ** (7 * k++); if (!(buf[i] & 128)) break; if (k > 3) { buf = new Uint8Array(0); return; } }
        if (buf.length < i + 1 + n) return; const type = buf[0], body = buf.slice(i + 1, i + 1 + n); buf = buf.slice(i + 1 + n);
        if (type >> 4 === 3) { const t = body[0] << 8 | body[1], q = type >> 1 & 3; cb('msg', td.decode(body.slice(2, 2 + t)), body.slice(2 + t + (q ? 2 : 0))); } else cb(type >> 4 === 2 ? 'conn' : type >> 4 === 9 ? 'sub' : 'other', body[1]);
      }
    };
  }
  function link(url, topics, on) { // kopunca artan aralıkla yeniden bağlanan tek sunucu bağlantısı
    let ws, up = false, dead = false, tries = 0, timer, ping, seen = 0;
    const down = () => { clearInterval(ping); const was = up; up = false; if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch {} ws = null; } if (was) on('down'); if (!dead) { clearTimeout(timer); timer = setTimeout(open, Math.min(15000, 800 * 2 ** tries++) * (.7 + Math.random() * .6)); } };
    function open() {
      clearTimeout(timer); if (dead) return; try { ws = new WebSocket(url, 'mqtt'); } catch { return down(); }
      ws.binaryType = 'arraybuffer'; seen = Date.now();
      const read = reader((k, a, b) => {
        if (k === 'conn') { if (a) return down(); ws?.send(subscribe(topics)); }
        else if (k === 'sub') { up = true; tries = 0; on('up'); }
        else if (k === 'msg') on('msg', a, b);
      });
      ws.onopen = () => ws.send(connect('bc' + Math.random().toString(36).slice(2, 14)));
      ws.onmessage = e => { seen = Date.now(); read(new Uint8Array(e.data)); };
      ws.onclose = ws.onerror = down;
      ping = setInterval(() => { if (Date.now() - seen > 24000) return down(); if (up) try { ws.send(Uint8Array.of(0xc0, 0)); } catch { down(); } }, 10000);
    }
    open();
    return {get up() { return up; }, send(t, d, keep) { if (up) try { ws.send(publish(t, d, keep)); } catch { down(); } },
      again() { tries = 0; down(); clearTimeout(timer); open(); }, close() { dead = true; clearTimeout(timer); down(); }};
  }

  // ---------- oda: linkteki gizli koddan konu adı ve şifre anahtarı çıkar
  const b64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const code = () => b64(crypto.getRandomValues(new Uint8Array(16)));
  const valid = c => /^[\w-]{22}$/.test(c);
  const ready = () => !!(self.WebSocket && self.crypto?.subtle);
  const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(s)));
  // on(tür, koltuk, veri): 'doc' kalıcı oyun durumu, 'beat' kalp atışı, 'net' bağlantı değişti
  function room(secret, on, servers = SERVERS) {
    let key, base, links = [], dead = false;
    (async () => {
      const h = await sha('boardchef-oda:' + secret); base = 'boardchef/v1/' + [...h.slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join('') + '/';
      key = await crypto.subtle.importKey('raw', await sha('boardchef-anahtar:' + secret), 'AES-GCM', false, ['encrypt', 'decrypt']); if (dead) return;
      links = servers.map(u => link(u, [base + '0', base + '1', base + 'b'], async (k, topic, data) => {
        if (dead) return; if (k !== 'msg') return on('net');
        try { // şifresi çözülmeyen ya da bozuk mesaj yok sayılır
          const o = JSON.parse(td.decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: data.slice(0, 12), additionalData: te.encode(topic)}, key, data.slice(12)))), s = topic.slice(base.length);
          if (!dead) s === 'b' ? on('beat', o.s, o) : on('doc', +s, o);
        } catch {}
      }));
    })();
    async function send(s, o, keep) {
      if (dead || !key) return; const t = base + s, iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: te.encode(t)}, key, te.encode(JSON.stringify(o))));
      const d = new Uint8Array(12 + c.length); d.set(iv); d.set(c, 12); links.forEach(l => l.send(t, d, keep));
    }
    return {doc: (s, o) => send(s, o, true), beat: o => send('b', o, false), get up() { return links.filter(l => l.up).length; }, again() { links.forEach(l => l.again()); }, close() { dead = true; links.forEach(l => l.close()); }};
  }
  return {room, code, valid, ready, SERVERS, _: {reader, publish, connect}};
})();
