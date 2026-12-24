# Saving your work with Git

In this workshop you work **alone**, and you save your work with **Git**. Git records the history of your project: each time something works, you save a snapshot of your files. You also send these snapshots to **GitHub**, a website that keeps a copy of your project online.

At the end of the workshop, you **share your GitHub repository with your teachers**: that is your deliverable.

Follow sections 1 to 3 **before writing any code**. It takes about 20 minutes.

## Contents

1. [Vocabulary](#vocabulary)
2. [Install and configure Git](#1-install-and-configure-git)
3. [Create your repository](#2-create-your-repository)
4. [Add the assets: your first commit](#3-add-the-assets-your-first-commit)
5. [Work and commit](#4-work-and-commit)
6. [Hand in your work](#5-hand-in-your-work)
7. [Cheat sheet](#cheat-sheet)

## Vocabulary

| Word | Meaning |
| --- | --- |
| **Repository** (repo) | Your project folder, with the full history of every change. There is one copy on your computer, and one on GitHub. |
| **Commit** | A saved snapshot of the project, with a message that explains what changed. |
| **Push** | Send your new commits from your computer to GitHub. |
| **Clone** | Download a repository from GitHub to your computer, to work on it. |

## 1. Install and configure Git

1. **Install Git** from <https://git-scm.com> (on Linux, it is probably already installed). Check in a terminal:

   ```bash
   git --version
   ```

2. **Create a GitHub account** at <https://github.com> if you don't have one.

3. **Tell Git who you are.** This name and email will appear on each of your commits. Use the same email as your GitHub account:

   ```bash
   git config --global user.name "Firstname Lastname"
   git config --global user.email "your.email@example.com"
   ```

4. **Choose sensible defaults:**

   ```bash
   git config --global init.defaultBranch main   # the main branch is called main
   git config --global pull.rebase false         # "git pull" merges, the simplest behaviour
   git config --global core.editor "code --wait" # use VS Code to write messages (optional)
   ```

5. **Connect VS Code to GitHub.** In VS Code, click the account icon at the bottom of the left bar and choose *Sign in with GitHub*. VS Code will then handle the authentication when you push: you won't have to type a password.

   > If you use the terminal outside VS Code, GitHub no longer accepts your password: use [GitHub CLI](https://cli.github.com) (`gh auth login`) or an [SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) instead.

You only need to do this section once per computer. You will not have to do it again for the next workshops.

## 2. Create your repository

1. On GitHub, click **New repository**.
   - Name: for example `phaser-workshop-1`.
   - Visibility: **Private**.
   - Tick **Add a README file**.
2. On the repository's page, click the green **Code** button and copy the HTTPS address.
3. In VS Code: open the command palette (`Ctrl+Shift+P`), choose **Git: Clone**, paste the address and choose where to put the folder, then open it. Or in a terminal:

   ```bash
   git clone https://github.com/YOUR-USERNAME/phaser-workshop-1.git
   cd phaser-workshop-1
   ```

> **Don't put the repository in a synchronised folder** (Dropbox, OneDrive, Google Drive, Nextcloud…). The synchronisation and Git both modify the hidden `.git` folder, and they end up breaking it.

## 3. Add the assets: your first commit

1. Copy the [`assets/`](./assets/) folder of the workshop (the images) into your repository folder, next to its `README.md`.
2. Create your game file, `index.html`, in the same folder. You will write the game in it while following the tutorial.
3. Save these files in a first commit, and send it to GitHub:

   ```bash
   git add assets index.html
   git commit -m "Add the assets and an empty game file"
   git push
   ```

4. Reload your repository's page on GitHub: the files should be there.

## 4. Work and commit

Each time something works, make a commit. A good habit for this workshop: **one commit at the end of each part of the tutorial**.

```bash
git status                  # what has changed?
git add index.html          # choose the files to put in the commit
git commit -m "Part 5: add the player and its animations"
git push                    # send it to GitHub
```

In VS Code, you can do the same from the **Source Control** panel (`Ctrl+Shift+G`): write the message in the text box, click **Commit**, then **Sync Changes** (or **Push**). If VS Code asks whether to stage all the changes automatically, you can answer *Yes*.

**Writing a good message.** Say **what** the change does, in a short sentence: *"Add the score"*, *"Fix the player falling through the ground"*. Avoid *"update"*, *"test"* or *"wip"*: in two weeks nobody will know what they mean, not even you.

**Push at least at the end of each session.** Your work is then saved on GitHub, even if something happens to your computer.

**Going back.** If you broke something and want to go back to the last commit, `git restore index.html` cancels every change made to that file since the last commit. Be careful: these changes are lost.

## 5. Hand in your work

Your deliverable is your GitHub repository.

1. Check that your last commit has been pushed: on GitHub, the latest commit message is shown above the list of files.
2. Go to **Settings → Collaborators → Add people**, and add your teachers using the GitHub usernames given in class.
3. That's it: your teachers will see your code and the history of your commits. Keep the repository private.

Your teachers will look at the **history of your commits**, not only at the final result: several commits with clear messages are better than a single one at the end.

## Cheat sheet

| I want to… | Command |
| --- | --- |
| See what has changed | `git status` |
| See the changes line by line | `git diff` |
| Save my work | `git add file` then `git commit -m "Message"` |
| Send my work to GitHub | `git push` |
| See the history | `git log --oneline` |
| Undo my changes to a file (not committed yet) | `git restore file` |
