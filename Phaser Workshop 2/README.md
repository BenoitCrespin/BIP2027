# Phaser Workshop 2: making a game as a group

In this workshop you build a Phaser game **as a group**. Everyone writes code at the same time, on their own computer, so you need a way to share your work without overwriting each other's. That is what **Git** and **GitHub** are for.

## Working together with Git

Before writing any code, the whole group must follow the guide **[Working together with Git](GIT.md)**. It explains how to:

- check that Git is configured on each computer (it was done in the first workshop);
- create the group's repository on GitHub and invite the other members;
- work every day with branches and pull requests;
- resolve conflicts, and the rules the group should follow.

Setting this up takes about 20 minutes. Doing it later, once everyone has their own version of the game, is much harder.

## The project

Today's game is a simple **quiz**: a question appears with 4 possible answers, and the player clicks on the right one. The right answer turns green, a wrong answer turns red, and after the last question an end screen shows the score and a "Play again" button.

The game uses only basic Phaser features: text, rectangles, clickable objects, timers, and several scenes. It needs no images.

### How the code is organised

Instead of a single HTML file as in the first workshop, the code is **split into several files**. This way, each member of the group can work on a different file without creating conflicts with the others.

| File | Role |
| --- | --- |
| `index.html` | Loads Phaser, then the JavaScript files below, in this order. |
| `js/questions.js` | The list of questions: text, 4 answers, and the index of the right answer. |
| `js/scenes/QuizScene.js` | The main scene: shows each question and its answers, checks the answer, counts the score. |
| `js/scenes/EndScene.js` | The end screen: shows the score and the "Play again" button. |
| `js/main.js` | The game configuration (size, colours, list of scenes). Loaded last, it starts the game. |

Each scene is a **class** that extends `Phaser.Scene`. It is the same idea as the `preload`, `create` and `update` functions of the first workshop, but grouped in an object with a name (`'QuizScene'`, `'EndScene'`), which lets us switch from one scene to another with `this.scene.start('EndScene')`.

### Step 1: one student creates the project

The student who created the repository on GitHub (see [GIT.md](GIT.md#2-one-person-create-the-repository)) does this step alone.

1. Copy the **contents** of the [`starter/`](./starter/) folder (`index.html` and the `js/` folder) into the root of the cloned repository, next to its `README.md`.
2. Run the game (see [Run the game](#run-the-game)) and play it once to check that everything works.
3. Commit the files and push them to `main`:

   ```bash
   git add index.html js
   git commit -m "Add the starting files of the quiz"
   git push
   ```

4. On the repository's GitHub page, check that the files are there, then tell the rest of the group.

### Step 2: the others get the project and play

Every other member of the group:

1. Clones the repository if it isn't done yet (see [GIT.md](GIT.md#3-everyone-clone-the-repository)), or, if it is already cloned, gets the new files:

   ```bash
   git switch main
   git pull
   ```

2. Runs the game and plays it.
3. Reads the files, starting with `index.html` and `js/main.js`, and finds where each part of the game is coded.

## Version 2

Now that everyone has the game, the group improves it. Each member takes **one feature** from the list below and works on it in their own branch, following the workflow of [GIT.md](GIT.md#4-everyone-the-daily-workflow).

### Before you start

1. Together, read the list of features and decide **who does what**. If you are fewer than six, choose the features you prefer; if you are more, take ideas from [If you finish early](#if-you-finish-early).
2. Write each feature as a **GitHub Issue** (**Issues → New issue**), and assign it to the member who will do it.
3. Each member creates a branch named after their feature, for example `title-screen` or `timer`.

### The features

#### A. Title screen

**Goal:** before the first question, a screen shows the name of the game, the rules, and a "Start" button.

**Files:** a new file `js/scenes/MenuScene.js`, plus one line in `index.html` and one in `js/main.js`.

**Hints:**
- Start from `EndScene.js`: it already has a title, a text and a button.
- Load the new file in `index.html` **before** `main.js`.
- In `main.js`, the first scene of the list is the one started automatically.
- The rules can mention the number of questions: `QUESTIONS.length`.

#### B. Timer

**Goal:** the player has 10 seconds to answer each question. The remaining time is displayed; when it reaches 0, it counts as a wrong answer.

**File:** `js/scenes/QuizScene.js`.

**Hints:**
- `this.time.addEvent({ delay: 1000, callback: ..., callbackScope: this, loop: true })` calls a function every second. Store the returned event: `event.remove()` stops it.
- Don't forget to stop the timer when the player answers, and to start a new one for each question.
- `checkAnswer` currently needs the index of a button. What should it do when there is no button, because the time is up?
- Bonus: display the last 3 seconds in red with `text.setColor('#ff0000')`.

#### C. Shuffled questions and answers

**Goal:** the questions come in a different order in each game, and so do the 4 answers of each question.

**File:** `js/scenes/QuizScene.js`.

**Hints:**
- `Phaser.Utils.Array.Shuffle(array)` mixes an array. It changes the array itself: to keep `QUESTIONS` unchanged, shuffle a copy, `QUESTIONS.slice()`.
- Once the answers are shuffled, `q.correct` no longer gives the position of the right answer. One solution: before shuffling, turn each answer into an object that remembers whether it is the right one, for example `{ text: 'preload', isCorrect: true }`.

#### D. Feedback and sound

**Goal:** after each answer, a message says "Correct!" or "Wrong!", the clicked button moves, and a sound plays.

**Files:** `js/scenes/QuizScene.js` and a new folder `assets/sounds/`.

**Hints:**
- A **tween** changes a property of an object over time. To make a button grow and come back to its size:

  ```javascript
  this.tweens.add({ targets: [background, text], scale: 1.1, duration: 120, yoyo: true });
  ```

- `this.cameras.main.shake(200, 0.01)` shakes the screen: useful for a wrong answer.
- Load the sounds in a `preload` function with `this.load.audio('correct', 'assets/sounds/correct.wav')`, and play them with `this.sound.play('correct')`.
- To make your own sound effects, try <https://sfxr.me> and export them as WAV files. Keep them short and small.
- You may need to wait a bit longer before the next question, so that the player has time to see the message.

#### E. Best score

**Goal:** the end screen shows the best score ever reached in this browser, and says when the player has just beaten it.

**File:** `js/scenes/EndScene.js`.

**Hints:**
- `localStorage.setItem('name', value)` saves a value in the browser; it is still there after closing the page.
- `localStorage.getItem('name')` reads it back, **as a text**, or `null` if nothing was saved. `Number(...)` turns the text into a number.
- To test again from zero: in the browser's developer tools, **Application → Local storage**, delete the value.

#### F. More questions

**Goal:** add at least 5 new questions. They can be about the second part of the first workshop (the one-button runner), about another course, or about any topic the group chooses.

**File:** `js/questions.js`.

**Hints:**
- Keep exactly 4 answers per question, and check the value of `correct` (0 for the first answer, 3 for the last).
- Keep the answers short (about 30 characters at most) so that they fit in the buttons, and test every new question in the game.
- Vary the position of the right answer.

### Merging the features

Features B, C and D all change `QuizScene.js`, so their pull requests will probably **conflict**. To keep it manageable:

1. Merge first the features that don't touch `QuizScene.js`: A, E and F.
2. Then merge B, C and D **one at a time**. After each merge, the authors of the remaining branches bring the new `main` into their branch (`git merge main`), resolve the conflicts (see [GIT.md](GIT.md#5-resolving-a-conflict)), and test the game before asking for a review.

At the end, `main` must contain all the features, and the game must still work.

### If you finish early

- **Lives:** the player has 3 lives; each wrong answer costs one, and the game ends when there are none left.
- **Categories:** add a `category` field to each question, and let the player choose a category on the title screen.
- **Images:** add an optional `image` field to the questions, and show the image above the question (for example the sprites of the first workshop: "Which asset is this?").
- **Speed bonus:** the faster the answer, the more points it gives.
- **Keyboard:** let the player answer with the keys 1 to 4.

## Run the game

As in the first workshop, the HTML files must be served by a local web server: if you open them directly from disk (with a `file://` address), the browser blocks the loading of Phaser and of the images.

- **With VS Code:** install the *Live Server* extension, open the repository folder, then right-click `index.html` and choose *Open with Live Server*.
- **With Python:** run `python3 -m http.server` in the repository folder, then go to <http://localhost:8000> in your browser.
