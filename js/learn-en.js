// Derslerin ve final maçlarının İngilizcesi. Sıra learn-data.js ve matches.js ile aynıdır:
// [başlık, açıklama, [bölge etiketleri], [hamle notları]]
self.LEARN_EN = {
chess: {
 key: [
  ['The four central squares', 'd4, e4, d5 and e5 are the heart of the board. Whoever holds the centre gets everywhere faster while the other side feels cramped. Use your first moves to claim the centre with a pawn, then bring out knights and bishops facing it.', ['Centre', 'Extended centre']],
  ['What the pieces are worth', 'Count a pawn as 1, a knight 3, a bishop 3, a rook 5 and a queen 9. The king has no value because it can never be lost. Add it up before trading: giving a knight for a rook wins you 2 points. Keeping both bishops is a small bonus too.', ['Queen, 9', 'Rooks, 5']],
  ['Keep knights off the edge', 'A knight in the centre reaches 8 squares, a knight in the corner only 2. That is why developing to c3 and f3 (c6 and f6 for Black) is almost always right.', ['8 squares from the centre', '2 squares from the corner']],
  ['Hide your king', 'Castle within the first 10 moves. The f, g and h pawns in front of the king are its shield. Leave them alone unless you must, because every pawn move opens a hole.', ['Shield pawns', 'King in safety']],
  ['Give your rook an open file', 'A rook is strong on a file without pawns. Take the open file first, then drop to the seventh rank. There it attacks pawns sideways and traps the king on the last rank.', ['Open file', 'Seventh rank'], ['There are no pawns on the d-file, so the rook is free.', 'Rook on the seventh. a7 and b7 are both under attack.', 'A pawn is won and the rook still stands perfectly.']]],
 open: [
  ['Italian Game', 'The easiest and most natural opening to learn. The bishop looks straight at f7 and you castle quickly.', [], ['Takes space in the centre and frees the bishop and queen.', 'Develops a knight while attacking e5.', 'Bishop on c4, aiming at f7, the weakest point for Black.', 'Prepares to push d4 later.', 'The king is safe and the pieces are out. The middlegame can begin.']],
  ['Spanish Opening (Ruy Lopez)', 'A classic of world championship matches. The bishop puts pressure on the knight that guards e5.', [], ['Attacks the knight, the defender of e5.', 'Black asks the bishop what it wants.', 'The bishop retreats but keeps the pressure.', 'The rook protects e4.', 'The bishop now looks at f7.']],
  ['Sicilian Defence (Najdorf)', 'The most ambitious answer to e4. Black breaks the symmetry and plays to win.', [], ['Pressure on the centre from a flank pawn.', 'Black has traded a flank pawn for a central one.', 'The Najdorf: it covers b5 and prepares the b5 push. A favourite of Kasparov and Fischer.']],
  ['French Defence', 'Solid and patient. Black challenges the centre with d5. The drawback is the c8 bishop, which stays locked in.', [], ['Challenges the e4 pawn.', 'The bishop pins the f6 knight.', 'Breaks the pin.']],
  ['Queen\'s Gambit', 'White offers a pawn. If Black takes it, Black gives up the centre, so most players decline with e6.', [], ['The c4 pawn is bait. The real target is d5.', 'Gambit declined: the centre stays solid.', 'Black has hidden the king as well.']],
  ['King\'s Indian Defence', 'Black lets White have the centre, then attacks it from a distance. For players who enjoy sharp, complex games.', [], ['The g7 bishop waits on the long diagonal.', 'White has built a big centre.', 'Black will now strike with e5 or c5.']]],
 tac: [
  ['Fork', 'One piece attacks two targets at once. The knight fork is the most dangerous.', [], ['King and rook are attacked at the same time.', 'The king had to move, so the rook falls.']],
  ['Pin', 'A piece with its king behind it cannot move. Attack a pinned piece with a pawn and you win it.', [], ['The knight is pinned. Moving it would expose the king.', 'A pawn attacks the knight that cannot move.', 'The knight is won.']],
  ['Skewer', 'A pin in reverse: the valuable piece in front runs away and the one behind is taken.', [], ['Check to the king, with the queen behind it.', 'The king moved, the queen is gone.']],
  ['Discovered check', 'The front piece steps aside and the one behind gives check. The piece that moved can do whatever it likes.', [], ['The rook gives check while the knight attacks the queen.', 'The queen comes for free.']],
  ['Back-rank mate', 'A king stuck behind its own pawns gets mated on the last rank. Push one pawn (h3 or g3) to give your king an escape square before the rooks come off.', ['Pawns blocking the escape'], ['Checkmate. The king is blocked by its own pawns.']],
  ['Scholar\'s mate and the defence', 'Queen and bishop attack f7 together. When the queen lands on h5, do not rush your knight to f6. Chase the queen with g6 first.', ['Target square'], ['The queen eyes e5 and f7.', 'The threat: mate on f7.', 'The right defence, the queen is chased away.', 'The mate threat is over and Black has developed comfortably.']]]},
checkers: {
 key: [
  ['Stand side by side', 'In Turkish draughts pieces capture in straight lines. Pieces standing next to or behind one another cannot be captured because there is no empty square behind them. Scattered pieces are easy prey.', ['A line that protects itself', 'Lone pieces']],
  ['Middle files', 'A piece in the middle can move in three directions, a piece on the edge has a wall on one side. Hold the middle files, but do not abandon the edges completely.', ['Mobile area', 'Safe but narrow']],
  ['Do not empty your back rows early', 'A king moves as far as it likes in a straight line and captures from a distance, so it is worth several men. Do not leave the back rows open where your opponent can crown.', ['Where the opponent crowns', 'Guards']],
  ['Kings capture from afar', 'A king jumps a piece from a distance if there is space behind it, then lands on any empty square beyond. The route that captures the most pieces is compulsory.', [], ['There is space behind the man on d5.', 'The king took d5, landed on d7 and took g7 in the same move.']],
  ['Hold the centre', 'In diagonal checkers a central man can go two ways while an edge man has only one. Whoever holds the centre chooses, the other side is forced.', ['Centre', 'Edge: safe but passive']],
  ['Protect your back row', 'Your opponent only gets a king by reaching your last row. Keeping the men on c1 and g1 at home lets two men guard four squares.', ['Move these last', 'These leave first']],
  ['Trade when you are ahead', 'Trading while a man up makes the lead grow: 8 against 7 is a small edge, 2 against 1 is a win. Avoid trades when you are behind.', ['3 men', '2 men']]],
 open: [
  ['A solid start', 'Turkish draughts has no widely used named openings like chess, so the principle matters: advance the front row bit by bit, let the second row fill in behind, and never send a man out alone.', [], ['Start from the middle.', 'The gap is filled from behind, so d4 cannot be captured.', 'A second man joins the first and they protect each other.', 'More support from behind. Two full files, no gaps.']],
  ['Old Faithful (11-15)', 'The most popular first move in English checkers. It plays to the centre without weakening the back. Moves use the official square numbers.', [], ['First man to the centre.', 'The "Single Corner" reply: an immediate exchange.', 'The gap is filled from behind.']],
  ['Bristol (11-16)', 'A calm start towards the side. It lets the opponent take the centre and then puts pressure on it.', [], ['A move towards the edge.', 'Forces an exchange.', 'A strong outpost in enemy territory.']]],
 tac: [
  ['Give one, take two', 'Compulsory capture is your strongest weapon. Sacrifice a man and drag your opponent where you want them.', [], ['White to move.', 'The sacrifice: Black must take this man.', 'Black has landed exactly on the desired square.', 'Two men in one move.']],
  ['Give one, take two', 'The basic shot of classic checkers. Pull an enemy man in with a sacrifice, then take two in a row.', [], ['Black must choose one of two captures, and both lose.', 'Two men taken, and this one is on its way to becoming a king.']]]},
tavla: {
 key: [
  ['The most valuable points', 'Your own 5 point is the strongest one to make, followed by the 7 (bar) and the 4. Your opponent\'s 5 point (your 20) is the best anchor.', ['Make these first', 'Anchors in the enemy home', 'Too deep early, wasted checkers']],
  ['The risk of a blot', 'At a distance of 6 or less, a single die can hit you. Hits out of 36 rolls: distance 1: 11, 2: 12, 3: 14, 4: 15, 5: 15, 6: 17. At distance 7 it drops to 6. If you must leave a blot, leave it more than 6 away.', ['Blot', 'Checkers that can hit it (9 away)']],
  ['Build a wall', 'No roll can jump six points made in a row. Even a wall of four or five locks up your opponent\'s back checkers.', ['A six-point prime', 'Trapped checkers']],
  ['Do not forget your back checkers', 'The two checkers in your opponent\'s home are your biggest worry. Move them towards your 20, 21 or 18 point early. Wait, and the way closes.', ['Back checkers', 'Target points']],
  ['Ahead, run. Behind, wait.', 'If you lead the pip count (shown above and below the board), break contact and race. If you trail, hold your point, wait for a blot and hit it.', ['The point the opponent is holding']]],
 open: [
  ['3-1: make the 5 point', 'One of the best opening rolls. Make the 5 point without hesitation.', ['The golden point'], ['One checker from the 8 and one from the 6 meet on the 5 point.']],
  ['4-2: make the 4 point', 'A second point in your home. It starts squeezing the enemy back checkers.', ['New point']],
  ['6-1: make the bar point', '6, 7 and 8 are now made side by side, a three-point wall.', ['Three-point wall']],
  ['5-3: make the 3 point', 'Makes a home point without leaving a blot.', ['New point']],
  ['6-5: run', 'One back checker reaches the 13 point in a single turn and is safe.', ['Safe landing spot']],
  ['4-3: prepare a point', 'Bring two checkers down from the midpoint. If they are not hit, you make a good point next turn.', ['Builders']]],
 tac: [
  ['Point on a blot', 'Hitting a blot while making a point in your home is the strongest move. You gain the 5 point and your opponent starts over.', [], ['Black has a blot on your 5 point.', 'The checker is hit and the 5 point is made.']],
  ['Closed board', 'Make all six points in your home and a hit checker cannot enter. Your opponent passes turn after turn while you bear off in peace.', ['Closed board'], ['Black has a checker on the bar and is to roll.', 'A 6-4, but there is nowhere to enter. Pass.', 'White starts bearing off without leaving a blot, which is essential while Black is on the bar.']]]},
quoridor: {
 key: [
  ['Count the path length', 'Quoridor is a race. Know two numbers on every move: how many steps you need, and how many your opponent needs. The shorter path leads, and having the move counts as half a step.', ['White is heading up', 'Black is heading down']],
  ['Save your walls', 'A player without walls can no longer stop the opponent. Do not place a wall that costs the other side less than two steps. These three walls stretched Black\'s path from 5 steps to 8, one step each: an average return. Entering the endgame with more walls usually wins.', ['The pawns are face to face, now the real fight begins']],
  ['Stay on the middle files', 'A pawn in the middle can dodge both ways, while one wall sends a pawn on the edge on a long detour. Do not let walls push you to the side.', ['Flexible area', 'Trap area']],
  ['Secure your own path', 'Cover both sides of your path yourself before your opponent can block it. Once you have only one short path left, the rules say it can no longer be closed.', ['Protected path']]],
 open: [
  ['Standard opening', 'Both pawns walk three steps to the middle. The race is level up to here, then the walls begin.', [], ['Walking without walls is the most efficient thing to do early on.', 'The pawns are close. Whoever places the first wall now sets the direction of the game.']],
  ['Shiller opening', 'After three steps each, White places a vertical wall on their own side. The aim is not to block but to prepare a corridor for later.', [], ['A vertical wall: your opponent has two ways down, and you can lengthen both of them later.']],
  ['Reed opening', 'Two walls in front of the opponent on the first two moves, leaving a single gate in the middle. Surprising, but experts do not rate it highly because it spends two walls so early.', ['The only gate'], ['The first wall.', 'Only one gate is left: the e-file.', 'Your opponent walks to the gate and you are two walls down.']]],
 tac: [
  ['Jump', 'When the enemy pawn is right in front of you, you jump over it, which is a free step. As the pawns approach, count ahead to see who gets to jump.', [], ['White to move.', 'Two squares in one move.']],
  ['Diagonal step', 'If there is a wall behind the enemy pawn you cannot jump straight, but you can step diagonally beside it.', [], ['There is a wall behind e5.', 'The diagonal step.']],
  ['Dead end', 'The best wall closes a path after your opponent has walked into it. Turning back costs double. Waiting is often better than blocking at once.', [], ['Black has entered the left corridor and is heading down.', 'The exit is closed. Black has to walk all the way back.']]]},
reversi: {
 key: [
  ['Corners are everything', 'A disc in the corner never flips and it strengthens its edges too. The square diagonal to a corner (the X-square) hands the corner to your opponent, so avoid it while the corner is empty.', ['Corners, your goal', 'X-squares, stay away', 'C-squares, be careful']],
  ['Flip few discs', 'Having many discs early is bad: your opponent gets more moves and you get fewer. In the first half, look for the move that flips the least and keep your discs on the inside.', ['Inner discs are safe']],
  ['Leave your opponent without moves', 'The goal is not to collect discs but to reduce the squares your opponent can play. Once they run out of options they have to play an X-square and give up the corner.', ['Where the fight for moves happens']],
  ['The last move advantage', 'Near the end, count the empty regions. Whoever enters a region with an odd number of empty squares first also makes the last move there. Discs flipped by the last move never flip back.', ['End of the 2018 final: empty regions']]],
 open: [
  ['Perpendicular: Tiger', 'The set-up seen most often in tournaments. The first and last games of the 2018 world final began this way.', [], ['The first move is symmetrical, all four choices are the same.', 'The perpendicular reply: the soundest answer.', 'The Tiger.']],
  ['Perpendicular: Cow', 'A different plan against the same reply. The discs stay more compact.', [], ['The Cow.']],
  ['Diagonal opening', 'White\'s second good option. The game becomes more open and lively.', [], ['The diagonal reply.']],
  ['Avoid the parallel opening', 'If White plays next to the first disc, Black gets an early advantage. Do not choose this as White.', ['Weak reply'], ['The parallel reply, considered weak.']]],
 tac: [
  ['Corner trap', 'When your opponent plays an X-square, take the corner along the diagonal.', ['The bad X-square', 'Corner'], ['The corner is empty, Black to move.', 'Black played the X-square. A big mistake.', 'White takes the corner. This disc stays white until the end.']],
  ['From corner to edge', 'After taking a corner, every disc you add along the edge is permanent too. Fill the edge starting from the corner.', ['Discs that never flip'], ['All discs from a1 to d1 are permanently white.']]]},
gomoku: {
 key: [
  ['Shapes you need to know', 'Open three: three stones with both ends free, it needs an answer at once. Open four: four stones with both ends free, it cannot be stopped. Closed four: four stones with one free end, one move stops it. The whole game is recognising these three.', ['Open three', 'Open four, wins', 'Closed four, can be stopped']],
  ['Start from the centre', 'A stone in the centre can build five in four directions, a stone on the edge in about half of them. Place your stones one or two squares apart, pointing in different directions.', ['Close link', 'One-gap link, more flexible']],
  ['Look for threats first', 'Before every move ask in order: Can I complete five? Do I have to block a four? Can I make an open four? Do I have to block an open three? Only if every answer is no should you follow your own plan.', ['If you do not block here now, you lose']]],
 open: [
  ['Direct opening', 'The second stone goes right next to the first. Black usually builds pressure in two directions.', [], ['The direct reply.', 'Black extends diagonally.']],
  ['Indirect opening', 'The second stone goes on the diagonal. It gives White a slightly easier defence.', [], ['The indirect reply.', 'Black opens the other diagonal.']],
  ['In tournaments: Swap2', 'In the free game the first player has a big advantage. World championships therefore use Swap2: one player places the first three stones (two black, one white), and the other picks a colour, or adds two more stones and hands the choice back.', [], ['The first three stones of Demján against Laube in the 2009 world final. Colours are chosen after this.']]],
 tac: [
  ['From open three to five', 'An open three left alone becomes an open four, and both ends cannot be blocked at once.', [], ['Black has an open three and is to move.', 'Open four. White can only block one end.', 'Five, completed at the other end.']],
  ['Four-three fork', 'Make a four and an open three with a single move. While your opponent blocks the four, your three becomes an open four.', [], ['One end of the three is blocked, but two stones wait on the k-file.', 'A four and a three at the same time.', 'White has to block the four.', 'The three has become an open four.', 'Five.']]]},
hex: {
 key: [
  ['The centre is strongest', 'A stone in the centre faces both edges and attacks and defends at once. If the swap rule is off, put your first stone right in the middle.', ['Centre', 'Area of influence']],
  ['Build bridges', 'Two stones that share two empty cells count as connected. If your opponent takes one, you take the other. Bridging is twice as fast as placing stones side by side.', ['Shared cells of the bridges']],
  ['Connecting to the edge', 'A stone on the second row already counts as connected to the edge, because there are two empty cells beneath it. You do not need to walk all the way.', ['If one is taken, use the other']],
  ['Block from a distance', 'Do not try to stop a stone by sticking to it, it will simply go around. Block a few cells ahead, where you can bridge to either side.', ['Adjacent block, easily passed', 'Distant block']],
  ['Defence and attack are the same', 'Hex never ends in a draw. Every chain that cuts your opponent\'s path is also a path for you. When in trouble, find your weakest link and strengthen it.', ['Both a wall and a path']]],
 open: [
  ['A balanced first stone', 'With the swap rule on, a first stone that is too strong goes to your opponent. Pick a spot near a corner, neither too strong nor too weak. Starts such as a4 and c1 were played at the 2009 Computer Olympiad.', ['Balanced', 'Gets swapped']],
  ['Answer in the centre', 'If your opponent starts at the side, take the middle. The Wolve against MoHex game at the 2009 Olympiad began like this, and the side that took the centre won.', [], ['A first stone near the edge.', 'White holds the centre.', 'Black blocks from the side.', 'White extends the chain.']]],
 tac: [
  ['Complete the bridge', 'When your opponent steps into your bridge, play the other cell without thinking and the link holds.', [], ['White is going to try to break the bridge.', 'White enters one of the shared cells.', 'Black takes the other and the stones are connected.']],
  ['Beware of ladders', 'A chain running parallel to the edge is called a ladder: both sides are forced to extend in turn. If you already have a stone where the ladder is heading (a ladder escape), you win.', ['Ladder escape'], ['Black wants to reach the bottom edge, and the stone on h10 waits ahead.', 'White has to close the bottom every time.', 'The ladder reaches h10. That stone has two empty cells below it.', 'White closed one, so Black gets through the other.']]]}
};
self.MATCHES_EN = { // [başlık, etkinlik, kaynak, [notlar]]
 quoridor: [['Sample game: Master - Master', 'A BoardChef sample game, not a real final', '', []]],
 chess: [
  ['Carlsen - Karjakin', '2016 World Championship, New York, last game (rapid tie-break)', 'Public PGN archive', ['The 12 classical games ended 6-6, so the title came down to rapid games.', 'Karjakin strikes in the centre with e5.', 'Black has the bishop pair, but the king is getting exposed.', 'The queen takes on f4 and f7 is under attack.', 'The rook checks on the back rank.', 'Queen sacrifice! If the king takes, rook h8 mates; if the pawn takes, rook f7 mates. Karjakin resigned and Carlsen kept the title.']],
  ['Karpov - Kasparov', '1985 World Championship, Moscow, 24th and final game', 'Public PGN archive', ['Kasparov leads 12-11. Karpov must win to keep his title.', 'Karpov pushes his pawns towards the king.', 'Kasparov opens the game with f5.', 'He gives up a pawn to activate his pieces.', 'The knights join the attack.', 'Karpov resigned. At 22, Kasparov became the youngest world champion up to that time.']],
  ['Spassky - Fischer', '1972 World Championship, Reykjavik, 21st and final game', 'Public PGN archive', ['Fischer leads 11.5 - 8.5, one win brings him the title.', 'This time Fischer avoids his favourite Najdorf and picks another Sicilian.', 'c4: Black breaks up the white pawns.', 'Black has won a rook for a bishop and the endgame begins.', 'Spassky sealed this move, then resigned by telephone the next day instead of playing on. Fischer is world champion.']]],
 checkers: [
  ['Sample game: Master - Medium', 'A BoardChef sample game, not a real final', '', []],
  ['Anderson - Wyllie', '1847 championship match, Edinburgh, game 14', 'Open Checker Archive (PDN)', ['One of the oldest major checkers matches on record.', 'A chain capture of three men.', 'Anderson gets a king.', 'Wyllie resigned.']]],
 reversi: [
  ['Aunchulee - Fukuchi, game 3', '2018 World Championship final, Prague, last game', 'WTHOR, French Othello Federation', ['Fukuchi, playing white, leads the series 1.5 - 0.5.', 'The Tiger.', '34-30. Keisuke Fukuchi, aged 11, became the youngest world champion in history.']],
  ['Fukuchi - Aunchulee, game 1', '2018 World Championship final, Prague, first game', 'WTHOR, French Othello Federation', ['The first game of the final. Fukuchi plays black.', 'The Tiger.', 'Black won 35-29. The second game ended 32-32.']]],
 gomoku: [
  ['Demján - Laube', '2009 World Championship, final stage, round 1', 'RenjuNet, Attila Demján\'s diary of the final', ['Tournament rule: colours are chosen after the first three stones.', 'Demján resigned. Laube won with only 7 stones, and later became world champion in 2023 and 2025.']],
  ['Demján - Tamioła', '2009 World Championship, final stage, round 5', 'RenjuNet, Attila Demján\'s diary of the final', ['White resigned.']]],
 hex: [
  ['MoHex - Six', '2009 Computer Olympiad, Pamplona', 'Benzene project, University of Alberta', ['Black connected top to bottom. MoHex won the gold medal.']],
  ['Wolve - MoHex', '2009 Computer Olympiad, Pamplona', 'Benzene project, University of Alberta', ['White (MoHex) took the centre.', 'White connected left to right.']],
  ['Six - MoHex', '2009 Computer Olympiad, Pamplona', 'Benzene project, University of Alberta', ['White connected left to right.']]],
 tavla: [['Mochizuki - Trabolt', '2009 World Championship final, Monte Carlo, 26th and last game', 'Hardy Hübener match archive', ['The last game of a 25-point final. Mochizuki leads 22-20.', 'Trabolt enters with a hit and the game heats up.', 'Mochizuki could not enter. Trabolt doubled the cube and Mochizuki accepted, so the game counts twice.', 'Gammon! Mochizuki won the match 25-20 and became the first world champion from Japan.']]]
};
self.PLAYERS_EN = { // [ülke, açıklama]
 chess: [['Norway', 'Five-time classical world champion (2013-2021).'], ['Russia', 'World champion from 1985 to 2000.'], ['USA', 'Ended Soviet dominance in 1972.'], ['India', 'Became the youngest world champion in 2024, aged 18.']],
 checkers: [['Türkiye', 'The most successful master of Turkish draughts, with 31 major titles according to a 2026 report in Aydınlık.'], ['USA', 'The legend of classic checkers: world champion 1955-58 and 1975-91, never lost a title match.'], ['Canada', 'A program from the University of Alberta. It took the Man-Machine world title in 1994.']],
 tavla: [['Japan', 'Monte Carlo world champion in 2009 and 2021.'], ['Denmark', 'World champion in 2008, finalist in 2009.']],
 reversi: [['Japan', 'Five-time world champion.'], ['Japan', 'Champion in 2018 aged 11, the youngest winner ever.'], ['Japan', 'World champion in 2024, beating Takanashi in the final.']],
 gomoku: [['Czechia', 'World champion in 2023 and 2025.'], ['Hungary', 'Finalist in 2009 who kept a diary of the final stage.']],
 hex: [['Canada', 'A program from the University of Alberta. It won one Computer Olympiad gold after another, starting in 2009.']],
 quoridor: [['China', 'One of the strongest players in the online Quoridor community.'], ['Russia', 'His best-of-five final against Dvaaaa was recorded on video.']]
};
self.INFO_EN = {
 quoridor: ['Quoridor has no official world championship archive and no final with written moves could be found. Below is a sample game the Master level played against itself.', '', 'Watch the Dvaaaa - Mikk final on YouTube'],
 turkish: ['Move records of Turkish draughts finals are not public. Below is a sample game between the Master and Medium levels. Switch to classic checkers for a real championship game.']
};
