# Phaser Workshop 1: Create your first game

In this workshop you make your first game with Phaser 3, **on your own**. You set up your development workspace, learn how a Phaser scene works, and build a single-screen platformer level.

## Goals

- Set up your development workspace: VS Code, a local web server, and a Git repository.
- Understand the life cycle of a Phaser scene: `preload`, `create` and `update`.
- Build a level layout on your own: platforms, hazards and collectibles placed at fixed positions on a single screen.

## What you will learn

- **Configuring a Phaser game:** create the game with a fixed canvas size (800 × 600 pixels) and choose its physics engine.
- **Managing assets:** load the images of the game in `preload`: the player's sprite sheet, the platforms, the hazards (bombs) and the collectible items (stars).
- **Building a level:** display these assets and place them on the screen in `create`.
- **Saving your work with Git:** you already met Git in module 1.4. Here you use it for a real project: commit regularly and share your repository.

## Schedule

| | Activity |
| --- | --- |
| **Part 1** | Follow the official Phaser tutorial, "Making your first Phaser game". |
| **Break** | Questions and answers. |
| **Part 2** | Make a similar but slightly different game with the same assets: the One Button Runner (optional, if you have time). |
| **Part 3** | Discover the types of games you can make with Phaser. |

## Before you start: Git

You save your work with Git and GitHub, and your deliverable is your GitHub repository. Before writing any code, follow sections 1 to 3 of the guide **[Saving your work with Git](GIT.md)**: install and configure Git, create your repository, and make your first commit.

## Deliverable

A working Phaser project that displays a level built with the workshop's assets, saved in your GitHub repository. The repository must contain:

- your game from the Phaser tutorial (`index.html` and the `assets/` folder);
- if you did Part 2, your runner in a second file (for example `runner.html`);
- **several commits** with clear messages, for example one per step of the tutorial.

Share it with your teachers as explained in [Hand in your work](GIT.md#5-hand-in-your-work).

## Run a game

The HTML files must be served by a local web server: if you open them directly from disk (with a `file://` address), the browser blocks the loading of Phaser and of the images.

- **With VS Code:** install the *Live Server* extension, open this folder or your repository, then right-click an HTML file and choose *Open with Live Server*.
- **With Python:** run `python3 -m http.server` in this folder or in your repository, then go to <http://localhost:8000> in your browser.

Phaser is loaded from jsDelivr, so you also need an Internet connection. The game assets are in [`assets/`](./assets/).

## Part 1: The Phaser tutorial

Follow the official tutorial: [Making your first Phaser game](https://phaser.io/oss/docs/phaser/getting-started/making-your-first-phaser-game). Write the game in the `index.html` file of your repository, and make a commit at the end of each part.

The files below contain the code at the end of each part of the tutorial. Use them if you are stuck, or to compare with your own code.

| File | Step |
| --- | --- |
| [part1.html](./part1.html) | Set up the Phaser game and its scene (`preload`, `create`, `update`). |
| [part2.html](./part2.html) | Load the images and the character sprite sheet. |
| [part3.html](./part3.html) | Display the background and the first scene object. |
| [part4.html](./part4.html) | Enable Arcade Physics and create the ground and platforms. |
| [part5.html](./part5.html) | Add the character, its physics properties, and its animations. |
| [part6.html](./part6.html) | Add collision between the character and the platforms. |
| [part7.html](./part7.html) | Add keyboard controls for movement, animations, and jumping. |
| [part8.html](./part8.html) | Add stars for the character to collect. |
| [part9.html](./part9.html) | Display the score and award points for each collected star. |
| [part10.html](./part10.html) | Add bombs, a game-over state, and a way to restart the game. |

## Part 2: One Button Runner (optional)

Do this part only if you have finished the tutorial. This series uses some of Phaser’s mechanics to create a different game. The character stays on the left side of the screen; pressing a key, clicking, or tapping makes it jump as the scenery moves.

The step-by-step tutorial for this part is in [runner-tutorial.html](./runner-tutorial.html). Start a new file in your repository, for example `runner.html`, from a copy of your tutorial game, and commit at the end of each step. The files below contain the code at the end of each step.

| File | Step |
| --- | --- |
| [runner1.html](./runner1.html) | First playable version: fixed ground, animated character, and one-button jumping. |
| [runner2.html](./runner2.html) | Add moving platforms that spawn at varying intervals, heights, and speeds. |
| [runner3.html](./runner3.html) | Add stars carried by the platforms and a collection score. |
| [runner4.html](./runner4.html) | Add bombs that appear as stars are collected, a game-over state, and a restart button. |

## Part 3: What types of games can you make?

Look at the games made with Phaser on the [Phaser website](https://phaser.io/#games), and play a few of them. For each one, try to guess which Phaser features it uses.

Phaser is a 2D game framework, and the features used in this workshop (sprites, animations, Arcade Physics, groups, collisions, input, text) are enough to start many other kinds of games. For each type below, the table lists the Phaser features you would mostly rely on.

| Type of game | Examples of mechanics | Useful Phaser features |
| --- | --- | --- |
| Platformer | Run, jump, collect items, avoid enemies across a level | Arcade Physics, tilemaps (`this.make.tilemap`), camera following the player (`this.cameras.main.startFollow`) |
| Endless runner | The world scrolls, the player dodges obstacles for as long as possible | Moving groups, timers (`this.time.delayedCall`), tile sprites for scrolling backgrounds |
| Shoot 'em up | A ship moves and shoots at waves of enemies | Groups and object pooling for bullets, overlaps, timed enemy waves |
| Top-down adventure / RPG | Explore a map, talk to characters, pick up objects | Tilemaps made with the Tiled editor, 8-direction movement, camera, several scenes (map, inventory, dialogue) |
| Puzzle game | Match-3, sliding tiles, Sokoban, memory | Grids of sprites, pointer input, tweens (`this.tweens.add`) for smooth moves, no physics needed |
| Physics puzzle | Throw, stack or balance objects | Matter.js physics (`physics: { default: 'matter' }`) for realistic shapes, rotation and joints |
| Arcade classics | Breakout, Pong, Snake, Asteroids-style games | Bouncing bodies (`setBounce`), world bounds, keyboard input |
| Card and board games | Solitaire, chess, quiz games | Drag and drop (`setInteractive({ draggable: true })`), containers, text, scene changes |
| Tower defense / strategy | Place units, enemies follow a path | Paths and path followers, timers, pointer input, groups |
| Rhythm / music game | Press keys in time with music | Audio (`this.load.audio`, `this.sound`), precise timing, tweens |
| Idle / clicker game | Click to earn resources, buy upgrades | Pointer input, text, timers, saving with `localStorage` |
| Narrative game / visual novel | Story told through text, images and choices | Text, interactive buttons, several scenes |

Most of these games also benefit from features not covered in this workshop: several scenes (title screen, game, game over), tweens for animations, particles for effects, and sound. The [Phaser examples](https://phaser.io/examples) site has a runnable example for almost each of them.
