<p align="center">
  <img src="public/cover.jpeg" width="500" alt="Math Sprint">
</p>

# Math Sprint

[![build](https://github.com/remarkablegames/math-sprint/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/math-sprint/actions/workflows/build.yml)
[![test](https://github.com/remarkablegames/math-sprint/actions/workflows/test.yml/badge.svg)](https://github.com/remarkablegames/math-sprint/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/remarkablegames/math-sprint/graph/badge.svg?token=Em97xLATrz)](https://codecov.io/gh/remarkablegames/math-sprint)

➕ **Math Sprint** is an educational game where you solve equations against the clock. Sharpen your arithmetic skills and build your streak. How many equations can you solve in 60 seconds?

Play in your browser:

- [Wavedash](https://wavedash.com/games/math-sprint/)
- [itch.io](https://remarkablegames.itch.io/math-sprint)
- [remarkablegames](https://remarkablegames.org/math-sprint/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/math-sprint/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/math-sprint/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/math-sprint/releases/latest/download/linux.zip)

Read the [blog post](https://remarkablegames.org/posts/math-sprint/).

## How to Play

- Select a difficulty: **Easy**, **Medium**, **Hard**
- Solve as many equations as you can in 60 seconds
- Type answers or tap the on-screen keypad:
  - A correct answer advances automatically
  - A wrong answer starts a new equation and resets your streak
  - Skip to pass an equation

## Features

- Three difficulties:
  - **Easy**: add/subtract to 20
  - **Medium**: add/subtract to 50; times tables to 10
  - **Hard**: all 4 operations; addition to 100; times tables to 12
- 60-second sprints with timer
- Keyboard and on-screen keypad support
- Game over screen
  - View score, accuracy, and streak
  - Review right and wrong answers
- Personal best score is saved per difficulty in your browser
- Responsive layout with dark mode support

## Credits

- Sound effects from [websfx](https://github.com/remarkablemark/websfx)

## Prerequisites

[nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
brew install nvm
```

## Install

Clone the repository:

```sh
git clone https://github.com/remarkablegames/math-sprint.git
cd math-sprint
```

Install the dependencies:

```sh
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the game in development mode.

Open [http://127.0.0.1:5173](http://127.0.0.1:5173) to view it in the browser.

The page will reload if you make edits.

You will also see any errors in the console.

### `npm run build`

Builds the game for production to the `dist` folder.

It correctly bundles in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

Your game is ready to be deployed!

### `npm run lint`

Checks the code quality.

### `npm run lint:tsc`

Checks for type errors.

### `npm test`

Runs the tests.

## License

[MIT](LICENSE)
