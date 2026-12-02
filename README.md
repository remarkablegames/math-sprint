<p align="center">
  <img src="public/logo.svg" width="100" alt="Math Sprint">
</p>

# Math Sprint

[![build](https://github.com/remarkablegames/math-sprint/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/math-sprint/actions/workflows/build.yml)
[![test](https://github.com/remarkablegames/math-sprint/actions/workflows/test.yml/badge.svg)](https://github.com/remarkablegames/math-sprint/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/remarkablegames/math-sprint/graph/badge.svg?token=Em97xLATrz)](https://codecov.io/gh/remarkablegames/math-sprint)

➕ **Math Sprint** is an educational game where you solve equations against the clock. Sharpen your skills, build your streak, and see how many problems you can answer before time runs out.

Play in your browser:

- [remarkablegames](https://remarkablegames.org/math-sprint/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/math-sprint/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/math-sprint/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/math-sprint/releases/latest/download/linux.zip)

## How to Play

- Choose a difficulty:
  - **Easy** adds and subtracts to 20
  - **Medium** adds times tables to 10
  - **Hard** includes all 4 operations
- Solve as many equations as you can in 60 seconds
- Type with your keyboard or tap the on-screen keypad
  - A correct answer advances automatically
  - A wrong answer starts a new equation and resets your streak
  - Use **Skip** if you want to pass
- Your personal best score is saved in your browser for each difficulty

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
