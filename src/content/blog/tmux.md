---
title: Tmux
tags: tmux
date: 2014-06-09
---

### list binding key  

PREFIX ? - list keys  

### Leaving and Coming Back Again

PREFIX d - leave  

```sh
# Come Back
$ tmux a
```

### windows
PREFIX c - create window  
PREFIX , - rename window  
PREFIX n - next window  
PREFIX p - previous window  
PREFIX {num} - go to {num} window  
PREFIX & - exit window  

### panes
PREFIX % - split pane in vertically  
PREFIX " - split pane in horizontally  
PREFIX o - switch between panes  
PREFIX {arrow} - move around the panes  
PREFIX q - show pane number and its size  
PREFIX x - kill pane  
PREFIX z - toggle pane to be fullscreen  
PREFIX {, } - swap panes  
PREFIX ! - turn pane to window  

### Copy & Paste to System Clipboard  
[Copying between tmux buffers and the system clipboard](http://blog.joncairns.com/2013/06/copying-between-tmux-buffers-and-the-system-clipboard/)  
[Share buffer with system clipboard](http://unix.stackexchange.com/questions/131011/use-system-clipboard-in-vi-copy-mode-in-tmux)  
[tmux Copy & Paste on OS X: A Better Future](http://robots.thoughtbot.com/tmux-copy-paste-on-os-x-a-better-future)  
[Copy Mode - Linux TMUX Video Tutorial](https://www.youtube.com/watch?v=OW-lKJDFOzc)


```sh
# .tmux.conf
setw -g mode-keys vi
bind-key -t vi-copy 'v' begin-selection
bind-key -t vi-copy 'y' copy-selection
bind -t vi-copy y copy-pipe 'xclip -in -selection clipboard'
```
- Copy to Buffer

    1. `PREFIX [` - scroll buffer use arrow key to move around and enter to quit  
    2. v - select word  
    3. y - copy (yank) word  

- Paste from buffer  `PREFIX ]`

### [Create Custom Layout](https://www.youtube.com/watch?v=sxw-n5Du600)

```sh
#Window: python dev (Prefix - Meta(Alt) + d)
# -v = split horizontal
bind-key M-d split-window -v -p 30 -t 0 \; \
         send-keys './watchdog_python.py' 'Enter' \; \
         select-pane -t 0
```

### [tmuxinator](https://github.com/tmuxinator/tmuxinator)

```sh
$ gem install tmuxinator
export EDITOR=vim
```

### [wemux](https://github.com/zolrath/wemux)

```sh
# OSX via Homebrew
$ brew install wemux
```

### [Unable to use 'open' command in OSX tmux](http://www.elmund.io/osx/2015/07/10/open-command-in-osx-tmux/)

```sh
brew update
brew install reattach-to-user-namespace
echo "set -g default-command \"reattach-to-user-namespace -l ${SHELL}\"" >> ~/.tmux.conf
```

### [How to convert 2 horizontal panes to vertical panes in tmux?](http://superuser.com/questions/493048/how-to-convert-2-horizontal-panes-to-vertical-panes-in-tmux)

`Prefix + space`

## Reference:
1. [A tmux Tutorial and Primer](http://www.danielmiessler.com/study/tmux/)
2. [love hate tmux](http://robots.thoughtbot.com/love-hate-tmux)
3. [Thoughtbot tmux](https://learn.thoughtbot.com/tmux)
4. [screen and tmux](http://www.dayid.org/os/notes/tm.html)
5. [screen to tmux: A Humble Quick-start Guide](http://myhumblecorner.wordpress.com/2011/08/30/screen-to-tmux-a-humble-quick-start-guide/)
6. [Tmux: A Simple Start](http://www.sitepoint.com/tmux-a-simple-start/)
7. [Humans Present: tmux](http://www.youtube.com/watch?v=CKC8Ph-s2F4)
8. [tmux tutorial](https://www.youtube.com/playlist?list=PLtK75qxsQaMJ_DmXk9yZbCBJuG9HRwlGc)
9. [Practical Tmux](https://mutelight.org/practical-tmux)
10. [tmuxinator: Save tmux pane and window layouts](https://fabianfranke.de/2013/11/19/use-tmuxinator-to-recreate-tmux-panes-and-windows/)
11. [Tmuxify your Tmux. Powerful session, window & pane management for Tmux.](https://github.com/jimeh/tmuxifier)
12. [Beginner’s Guide to Tmux: Recommended Configuration, Plugins and Navigation Demo](https://www.codementor.io/tmux/tutorial/beginners-guide-to-tmux-navigating-and-configuring-your-tmux)
13. [Tmux Plugin Manager](https://github.com/tmux-plugins/tpm) - [tmux-plugins](https://github.com/tmux-plugins)
