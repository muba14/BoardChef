// Yapay zekâ sayfayı dondurmasın diye ayrı iş parçacığında düşünür.
importScripts('chess.js', 'checkers.js', 'quoridor.js', 'gizli.js', 'reversi.js', 'gomoku.js', 'hex.js', 'tavla-net.js', 'tavla.js', 'ai.js');
onmessage = ({data: {id, op = 'think', game, state, opts}}) => postMessage({id, res: AI[op](game, state, opts)});
