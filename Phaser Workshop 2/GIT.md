# Working together with Git

In the first workshop you used Git alone: one repository, commits, and `git push` (see [Saving your work with Git](../Phaser%20Workshop%201/GIT.md)). Working as a group adds new problems: several people change the same project at the same time, and their work must be combined without losing anything.

This guide explains how your group sets up its shared repository, and how you work together on the game afterwards. Follow it **before writing any code**: it takes about 20 minutes.

## Contents

1. [Vocabulary](#vocabulary)
2. [Everyone: check your Git setup](#1-everyone-check-your-git-setup)
3. [One person: create the repository](#2-one-person-create-the-repository)
4. [Everyone: clone the repository](#3-everyone-clone-the-repository)
5. [Everyone: the daily workflow](#4-everyone-the-daily-workflow)
6. [Resolving a conflict](#5-resolving-a-conflict)
7. [Group rules](#6-group-rules)
8. [Cheat sheet](#cheat-sheet)

## Vocabulary

*Repository*, *commit*, *push* and *clone* were explained in the [first workshop](../Phaser%20Workshop%201/GIT.md#vocabulary). Here are the new words.

| Word | Meaning |
| --- | --- |
| **Branch** | A separate line of work. You make your changes on your own branch, so you don't disturb the others. |
| `main` | The main branch. It should always contain a version of the game that works. |
| **Pull** | Get the others' commits from GitHub. The opposite of push. |
| **Pull request** (PR) | A request, made on GitHub, to add the commits of your branch to `main`. The others can read and comment on it before it is accepted (*merged*). |
| **Conflict** | Two people changed the same lines of the same file. Git can't choose for you: you have to decide what to keep. |

## 1. Everyone: check your Git setup

Git and VS Code were configured during the first workshop (see [Install and configure Git](../Phaser%20Workshop%201/GIT.md#1-install-and-configure-git)). If you work on another computer, or if you skipped it, do that section now.

Check that Git knows who you are:

```bash
git config --global user.name
git config --global user.email
```

Both commands must show your name and the email of your GitHub account. Then give your GitHub username to the rest of the group.

## 2. One person: create the repository

Choose **one** member of the group to do this part. Everyone else waits.

1. On GitHub, click **New repository**.
   - Name: for example `phaser-group-3`.
   - Visibility: *Private* (or *Public* if your teachers ask you to).
   - Tick **Add a README file**.
   - In **Add .gitignore**, you can choose *Node*: it doesn't hurt, and it will be useful if you later use tools installed with npm.
2. Go to **Settings → Collaborators → Add people** and invite every member of the group, **and your teachers**, using their GitHub usernames. Each member must accept the invitation (they receive it by email, or on <https://github.com/notifications>).
3. Protect the `main` branch so that nobody pushes to it by mistake: **Settings → Branches → Add branch ruleset** (or *Add rule*), target the `main` branch, and tick **Require a pull request before merging**.

   > Branch protection is only available on private repositories with some GitHub plans. If you can't enable it, simply respect the rule "never push directly to `main`" (see [Group rules](#6-group-rules)).

4. Clone the repository (see the next step), add the starting files of the project (see [The project](README.md#the-project) in the README), then commit and push them **directly to `main`**. This is the only time anyone pushes to `main` directly.

   ```bash
   git add .
   git commit -m "Add the starting files of the project"
   git push
   ```

   If branch protection is already on, GitHub will refuse this push: either do this step before enabling protection, or put the files on a branch and open a pull request as described in step 4.

## 3. Everyone: clone the repository

Once the repository contains the starting files, every member gets their own copy.

1. On the repository's GitHub page, click the green **Code** button and copy the HTTPS address.
2. In VS Code: open the command palette (`Ctrl+Shift+P`), choose **Git: Clone**, paste the address and choose where to put the folder. Or in a terminal:

   ```bash
   git clone https://github.com/OWNER/phaser-group-3.git
   cd phaser-group-3
   ```

3. Check that you can run the game (see [Run the game](README.md#run-the-game) in the README).

> **Don't put the repository in a synchronised folder** (Dropbox, OneDrive, Google Drive, Nextcloud…). The synchronisation and Git both modify the `.git` folder, and they end up breaking it.

## 4. Everyone: the daily workflow

Each new task (a feature, a bug, a new level…) follows the same cycle. In VS Code, every command below also exists in the **Source Control** panel (`Ctrl+Shift+G`) and in the branch name at the bottom left of the window.

**1. Start from an up-to-date `main`**

```bash
git switch main
git pull
```

**2. Create a branch for your task.** Give it a short name that says what you are doing:

```bash
git switch -c add-enemies
```

**3. Work, and commit often.** A commit is cheap: make one each time something small works.

```bash
git status                         # what has changed?
git add src/scenes/GameScene.js    # choose the files to put in the commit
git commit -m "Add enemies that walk on the platforms"
```

A good commit message says **what** the change does, in a short sentence: *"Add a pause menu"*, *"Fix the player falling through moving platforms"*. Avoid *"update"*, *"fix"* or *"wip"*: in two weeks nobody will know what they mean.

**4. Push your branch to GitHub.** The first time, Git needs to know where to send it:

```bash
git push -u origin add-enemies     # the first time
git push                           # the following times
```

Push at least at the end of each work session, even if the task isn't finished: your work is then saved on GitHub, and the others can see where you are.

**5. Open a pull request.** On GitHub, a yellow banner offers to **Compare & pull request** for the branch you just pushed. Explain in a few lines what you did and how to test it.

**6. Have it reviewed.** Another member of the group reads the changes (**Files changed** tab), runs the game from your branch, and either comments or approves. Then they click **Merge pull request**, and **Delete branch**.

**7. Everyone updates their copy.** After a merge, `main` has changed on GitHub. Before starting a new task, go back to step 1. If you are in the middle of a task and need the new `main` in your branch:

```bash
git switch main
git pull
git switch add-enemies
git merge main
```

## 5. Resolving a conflict

A conflict happens when two branches changed the same lines of the same file. Git stops and marks the conflicting parts in the file:

```
<<<<<<< HEAD
player.setVelocityY(-350);
=======
player.setVelocityY(-400);
>>>>>>> main
```

- Between `<<<<<<<` and `=======`: your version.
- Between `=======` and `>>>>>>>`: the other version.

To resolve it:

1. Open the file in VS Code. Above each conflict, it offers **Accept Current Change**, **Accept Incoming Change** or **Accept Both Changes**. You can also edit the text yourself.
2. Make sure no `<<<<<<<`, `=======` or `>>>>>>>` line is left, and **test that the game still works**.
3. Finish the merge:

   ```bash
   git add .
   git commit -m "Merge main into add-enemies"
   git push
   ```

If you don't understand what the other version does, **ask the person who wrote it** rather than guessing. GitHub can also show conflicts directly in a pull request, with a **Resolve conflicts** button.

**Images and sounds can't be merged.** If two people change the same image, one of the two versions will be lost. Decide who is in charge of each asset.

## 6. Group rules

Discuss these rules together at the start and adapt them if needed.

1. **Never push directly to `main`.** Every change goes through a branch and a pull request.
2. **`main` must always work.** Test the game before opening a pull request, and before merging someone else's.
3. **One task, one branch, one person.** Split the work so that two people don't edit the same file at the same time: for example, one person on the player, one on the enemies, one on the menus, one on the graphics and sounds. Write the tasks as [GitHub Issues](https://docs.github.com/en/issues) and assign them, so that everyone knows who is doing what.
4. **Keep branches short.** A branch that lives for a few hours or a day is easy to merge. A branch that lives for two weeks will produce many conflicts.
5. **Pull before you start, push before you leave.**
6. **Review each other's pull requests.** It is the best way to know the whole game, not just your part.
7. **Don't commit what doesn't belong in the project:** files generated by your system (`.DS_Store`, `Thumbs.db`), passwords, or huge files (keep each asset under a few megabytes). Add unwanted files to `.gitignore`.

## Cheat sheet

| I want to… | Command |
| --- | --- |
| See what has changed | `git status` |
| See the changes line by line | `git diff` |
| Get the others' work | `git switch main` then `git pull` |
| Start a new task | `git switch -c task-name` |
| Save my work | `git add file` then `git commit -m "Message"` |
| Send my work to GitHub | `git push` (the first time: `git push -u origin task-name`) |
| See the history | `git log --oneline --graph` |
| List the branches | `git branch -a` |
| Change branch | `git switch branch-name` |
| Bring the new `main` into my branch | `git merge main` |
| Undo my changes to a file (not committed yet) | `git restore file` |
| Put my changes aside for a moment | `git stash`, and later `git stash pop` |
