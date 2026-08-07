# Slot Machine MVC

## Overview

A TypeScript/ Pixi.js slot machine implementation using a simple MVC structure. The project covers the predefined reel bands, paylines, paytable wins, loading flow, responsive layout, and instant spin updates.

## Tech Stack

- Vite, Prettier, ESLint
- TypeScript
- Pixi.js, GSAP
- Jest

## Run the project

- Install dependencies > npm i
- Run the project > npm run dev

## Requirements

- 5x3 slot screen rendered with `PIXI.Sprite` symbols
- Initial reel positions from [0, 0, 0, 0, 0]
- Assets are loaded before the game screen is shown
- Loading progress is displayed with `PIXI.Text`
- Spin button uses the spin button image
- Spin picks random reel positions and updates symbols instantly
- Wins are calculated from the predefined paytable and 7 paylines
- Paylines pay left to right from the first reel
- Winnings are displayed with total win and payline details
- The format for win payline: `payline 2, hv2 x3, 5`
- Game layout is centered and resizes with the viewport

## Implementation scope

- Slot grid 5x3

- Loading screen uses GSAP for loading animation
- GSAP is used only for short delay of the completed loading state before click-to-continue text
- Loading screen and win result area for paylines uses `Pixi.Text`
- A click-to-continue step after loading completes

- Initial screen starts from [0, 0, 0, 0, 0]
- Symbols and spin button rendered with `Pixi.Sprite`
- Symbols were combined and optimized in atlas with `TexturePacker`

- Reels updates instantly, without reel animation
- Wins are calculated from the provided paytable and paylines
- Game layout is centered and responds to viewport resize

## Architecture

The project uses an MVC-style structure:

- `SlotModel` stores the slot state, current reel positions, visible screen, and latest win result. It uses the pure slot math functions for screen generation and win calculation
- `slotMath` contains the non-rendering slot rules: visible screen generation from reel positions and payline win calculation
- `SlotController` handles the spin flow: it receives the spin button action, calls the model, and passes the result to the game view
- `Game` initializes the Pixi application, loads assets, controls the loading-to-game flow, and wires the model, view, and controller together
- `GameView` is the main Pixi container for the game screen
- `ReelsView` creates the 15 visible symbol sprites once and updates their textures
- `SpinButtonView` renders the spin button and exposes the click handler
- `WinsTextView` renders total win and payline details
- `LoadingView` renders loading progress and the ready-to-start text
- `LayoutManager` positions the game views and keeps the layout responsive
  The model and slot math have no Pixi dependency. Views are responsible for rendering and do not calculate wins or own slot rules. The controller keeps the user spin flow explicit without adding an event bus or a heavy state machine

## Slot logic

- The visible screen is generated from reel starts position. Each reel uses the predefined reelband and wraps around when the selected position is near to the end of the band
- Paylines pays for 3, 4 and 5 of a kind
- Wins are evaluated only on the 7 paylines

## Tests

Jest tests cover the non-rendering slot logic:

- Screen generation
- Reel band wrap (in case the starting position for the 1st symbol is selected from the end of the array)
- Payline win calculation
- No-win cases
- Multiple paylines
- Initial model state
- Random spin boundary behaviour (with win)
- 3oak, 4oak, 5oak payouts

## Final Check

### Run tests

- Run all tests - npm run test:all
- Check specific module - test:slot-math OR test:slot-model

### Formatting

- The command will run all formatting checks - format:all
