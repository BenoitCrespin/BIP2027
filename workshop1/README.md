# Phaser Workshop

This folder contains two game development tracks built with Phaser 3:

- `part1.html` to `part10.html` follow the official tutorial, “Making your first Phaser game.”
- `runner1.html` to `runner4.html` form an original project: a one-button runner developed step by step.

## Phaser tutorial

This track is based on the official tutorial: [Making your first Phaser game](https://phaser.io/oss/docs/phaser/getting-started/making-your-first-phaser-game).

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

## Original project: One Button Runner

This series uses some of Phaser’s mechanics to create a different game. The character stays on the left side of the screen; pressing a key, clicking, or tapping makes it jump as the scenery moves.

| File | Step |
| --- | --- |
| [runner1.html](./runner1.html) | First playable version: fixed ground, animated character, and one-button jumping. |
| [runner2.html](./runner2.html) | Add moving platforms that spawn at varying intervals, heights, and speeds. |
| [runner3.html](./runner3.html) | Add stars carried by the platforms and a collection score. |
| [runner4.html](./runner4.html) | Add bombs that appear as stars are collected, a game-over state, and a restart button. |

## Run a game

Open any of the HTML files in a browser. Phaser is loaded from jsDelivr, and the game assets are in [`assets/`](./assets/).