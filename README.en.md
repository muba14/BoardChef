<p align="center"><img src="logo.svg" width="120" alt="BoardChef logo: a square pan with a checkerboard pattern"></p>

# BoardChef

[Türkçe](README.md)

Seven board games in one clean, modern website: **chess, checkers, backgammon, Quoridor, Reversi, Gomoku and Hex**. Play a computer opponent with five levels, a friend on the same screen, or a friend online through an invite link. No account or install needed.

**Live site:** https://muba14.github.io/BoardChef/ (use the TR/EN button in the header to switch language)

![Chess lesson in English](screenshots/22-ingilizce.png)

## Features

- **Computer opponent:** Beginner, Easy, Medium, Hard and Master
- **Online with a friend:** send a link and each of you plays on your own device. Moves travel encrypted over free public MQTT brokers, so there is no backend to host (and no uptime guarantee)
- **Quoridor with hidden walls:** both sides place their walls in secret, and a wall only appears when a pawn bumps into it. The computer does not peek at yours
- **Who is ahead:** a live advantage bar next to the board and an accuracy score for your last move
- **Game review:** winning chances graph, accuracy for both sides, mistakes and better moves
- **Sharing:** a finished game fits in a link. Whoever opens it can replay it move by move and play on from any position
- **Stats:** win rate by game and level, win streaks, your last 100 games
- **Lessons:** key ideas, openings, tactics and real championship games you can step through
- **Installable:** add it to your home screen, it works offline
- **Clocks, undo, hints,** full screen, board and piece colours, light and dark pages
- Works with mouse, touch and keyboard

![Game review](screenshots/20-mac-inceleme.png)

| Backgammon | Quoridor |
|---|---|
| ![Backgammon](screenshots/3-tavla.png) | ![Quoridor](screenshots/4-quoridor.png) |

| Hex | Stats |
|---|---|
| ![Hex](screenshots/5-hex.png) | ![Stats page](screenshots/21-istatistik.png) |

Most screenshots show the Turkish interface, every screen is also available in English.

## How the computer plays

- **Chess, checkers, Quoridor, Reversi, Gomoku:** iterative deepening alpha-beta search with a separate evaluation for each game
- **Hex:** Monte Carlo tree search (MCTS + RAVE)
- **Backgammon:** a small neural network trained with TD learning over about 1.6 million games of self-play

The engine runs in a Web Worker, so the page never freezes. Winning chances are estimates by this engine, calibrated on games it played against itself.

## Run it locally

```bash
git clone https://github.com/muba14/BoardChef.git
cd BoardChef
python3 -m http.server 8000
```

Open `http://localhost:8000`. There is no build step and there are no dependencies. Run the tests with `npm test`.

## License

[MIT](LICENSE)
