---
title: Dotfile
tags: [unix]
updateDate: 2016-03-27
excerpt: learn about dotfile.
date: 2016-03-27
---

> A file begins with . that is hidden file on unix based. Mostly use as configuration file ex. `.gitconfig`, `.vimrc`, `.bashrc`  - [What are dotfiles?](https://www.quora.com/What-are-dotfiles) 

Keep dotfiles with github like backup yours machine's setting. Your can move to new machine with same feeling from old one by restore dotfiles backup.

<!-- more -->

For [My OSX Dev Developement](https://github.com/ibotdotout/dotfiles), I use

* OSX - [Brewfile](https://robots.thoughtbot.com/brewfile-a-gemfile-but-for-homebrew) and [Brew Bundle](https://github.com/Homebrew/homebrew-bundle) to backup and restore homebrew dependentcies.
* [dotbot](https://github.com/anishathalye/dotbot/) to link dotfiles.
* [vim-plug](https://github.com/junegunn/vim-plug) - install vim plugins via	`.vimrc`
* [tpm](https://github.com/tmux-plugins/tpm) - install tmux plugins via `.tmux.conf`


## References

11. [What are dotfiles?](https://www.quora.com/What-are-dotfiles)
16. [Dotfile Github](http://dotfiles.github.io)
17. [Awesome Dotfile](https://github.com/webpro/awesome-dotfiles)
18. [USING GIT AND GITHUB TO MANAGE YOUR DOTFILES](http://blog.smalleycreative.com/tutorials/using-git-and-github-to-manage-your-dotfiles/)
19. [mildronize/dotfiles](https://github.com/mildronize/dotfiles)
