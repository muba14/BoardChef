// Yapay zekâ sayfayı dondurmasın diye ayrı iş parçacığında düşünür.
importScripts('chess.js', 'checkers.js', 'quoridor.js', 'reversi.js', 'gomoku.js', 'hex.js', 'tavla-net.js', 'tavla.js', 'ai.js');
onmessage = ({data: {id, game, state, opts}}) => postMessage({id, res: AI.think(game, state, opts)});
