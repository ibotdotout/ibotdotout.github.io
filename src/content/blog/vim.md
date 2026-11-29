---
title: Vim
tags: vim
date: 2014-06-09
---
## Tutorial


```sh
$ vimtutor
```

## Enter to Vim

```sh
  vim . # open with file browse
  vim -c "h quickref | only"
  vim -O < file1 > < file2 > ... # open in verticle
  vim -o < file1 > < file2 > ... # open in honzital
```

## Normal Mode
### Save, Exit

|Keys|Description|
|-------|-----------|
|ZZ | save and quit  |
|ZQ | save without quit  |

### Movements

|Keys|Description|
|-------|-----------|
|w\[ord\] | {letters, numbers, underscore}|
|W\[ORD\] | {non-blank characters}|
|g{motion} | work with display line ex. gj down one line, g$ go to end of display line|
|f{char} | move to next char  |
|t{char} | move to before next char  |
|; | repeat last search  |
|, | repeat last search backward  |

## Jump

|Keys|Description|
|-------|-----------|
|% | jump between open/close parentheses  |
|\<C-o\>, \<C-i\> | toggle jump position  |
|{num}&#124;(pipe) | Go to Column  |
|\<number\>G | go to line number|


### Visual

|Keys|Description|
|-------|-----------|
|v{motion} | visual mode select in line  |
|V{motion} | visual mode select line  |
|\<C-v\>{motion}{cIA} | change/insert/append in multiple lines |
|\<C-v\>{motion}: | command with multiple lines|

### Indent

|Keys|Description|
|-------|-----------|
|== | Auto Indent  |
|= | Auto Indent in selected on visual mode  |
|J | join the current line and next line together|

### Edit

|Keys|Description|
|-------|-----------|
|cw | change word  |
|gu{motion}, gU{motion} | lower/upper letter|

### Delete

|Keys|Description|
|-------|-----------|
|daw | delete a word  |
|das | delete a sentence  |
|dap | delete a paragraph  |
|dW | delete until space  |
|dG | delete until end of file  |
|d$ | delete until last of line  |
|dbw , \<C-w\> in insert mode | delete back one word  |
|d^ , \<C-u\> in insert mode | delete back to start of line  |

### Undo

|Keys|Description|
|-------|-----------|
|u | redo |
|\<C-r\> | Redo |

### Search

|Keys|Description|
|-------|-----------|
|\\\<word\>\\c | search word with ignore case|

### Repeat

|Keys|Description|
|-------|-----------|
|. | repeat last action (not include any move action)  |

### ETC

|Keys|Description|
|-------|-----------|
|\* | highlight word  |
|\<C-a\>,\<C-x\> | addition and subtraction on numbers that also find next number automatically if current cursor not a number|
|\<C-I\>|  Tab  |
|\<C-[\>|  Esc  |
|\<C-M\>|  Enter  |
|\<C-H\>|  Backspace  |


## In Insert Mode

|Keys|Description|
|-------|-----------|
|\<C-r\>=55\*10\<Cr\> in insert mode | calculate can print it|

## Windows Managements

### Windows Split

|Keys|Description|
|-------|-----------|
|\<C-ws\> | Split windows  |
|\<C-wv\> | Split windows vertically  |
|\<C-wq\> | Quit windows  |
|\<C-ww\> | switch between windows  |

You split navigations with

```sh
nnoremap <C-J> <C-W><C-J>
nnoremap <C-K> <C-W><C-K>
nnoremap <C-L> <C-W><C-L>
nnoremap <C-H> <C-W><C-H>
```

### Tab

|Command|Description|
|-------|-----------|
|:tabe[dit] {filename} | open file in new tab use gt, gT to move to next, previous tab |
|:tabc[lose] | close all tabs |
|:tabo[nly] | keep current tab and closing all others  |

## Vim spell

|Command|Description|
|-------|-----------|
|:set spell | enable spell checker  |
|[s, ]s | jump to miss spelling work  |
|z= | fix miss spelling word  |
|zg | add current word into spell dictionary  |
|zw | remove current word from spell dictionary|

## Repositioning the screen

|Command|Description|
|-------|-----------|
|zt | Move current line to top screen|
|zz | Move current line to mid screen|
|zb | Move current line to bottom screen|

## Scroll Screen

|Keys|Description|
|-------|-----------|
|\<C-f\> | scroll down one screen  |
|\<C-b\> | scroll up one screen  |
|\<C-d\> | scroll down half screen  |
|\<C-u\> | scroll up half screen  |

## Text object \<need to combine with cmd\>

|Keys|Description|
|-------|-----------|
|iw/aw | inside/around word  |
|is/as | inside/around sentences  |
|ip/ap | inside/around paragraph  |
|it/at | inside/around tag ex. html tag  |
|i” | inside double quote  |
|i) | inside parents  |


## Register

```sh
# update vim version
$ brew install vim
$ brew install reattach-to-user-namespace
```

|Command|Description|
|-------|-----------|
| :reg\[ister\] | check buffer register  |
| "\<register\>p | paste buffer  |
| "\<register\>yy | yank to buffer  |
| "\*yy  | yank to system clipboard  |

## [Vim Command](/vim-command)

## [Vim Plugins](/vim-plugins)

### Vim Script

7. [autocmd group](http://learnvimscriptthehardway.stevelosh.com/chapters/14.html)

### Vim Performances

#### Open vim without plugin no settings from your .vimrc

```sh
$ vim -u NONE -N
```

#### Open vim without plugin

```sh
$ vim --noplugin
```

- [Profiling Vimscript performance](http://vimcasts.org/episodes/profiling-vimscript-performance/)
- [Improving Vim's Startup Time](http://usevim.com/2012/04/18/startuptime/)
- [Profile Vim's Plugins, Generate Awesome Statistics and Optimize Vim Startup Time](https://github.com/hyiltiz/vim-plugins-profile)
- [Improving Performance in Vim](https://medium.com/@saaguero/improving-performance-in-vim-9b33598c8eaf)
- [Vim plugins and startup time](http://junegunn.kr/2014/07/vim-plugins-and-startup-time/)
- [Temporarily disable some plugins using pathogen in vim.](http://stackoverflow.com/questions/4261785/temporarily-disable-some-plugins-using-pathogen-in-vim)


## Reference:
1. [A vim Tutorial and Primer](http://www.danielmiessler.com/study/vim/)
2. [วิธีใช้ Vi และ Vim](http://www.joinstick.net/howto/vim.html)
3. [How to Use Vim's Spell checker](http://tips.webdesign10.com/vim/how-use-vims-spellchecker)
5. [Vi/Vim Cheat Sheet](http://www.worldtimzone.com/res/vi.html)
6. [Vim Cheat Sheet Graphical](https://cdn.shopify.com/s/files/1/0165/4168/files/preview.png)
7. [Vim & Tmux & System Clipboard](https://coderwall.com/p/j9wnfw)
9. [vim.rc & vim plugin (video th)](https://www.youtube.com/watch?v=k_KSeQgtrb4)
10. [John Crepezzi's Vim (video)](https://www.youtube.com/watch?v=BhwtnCaFTFk)
11. [Vi and Vim Macro Tutorial: How To Record and Play](http://www.thegeekstuff.com/2009/01/vi-and-vim-macro-tutorial-how-to-record-and-play/)
12. [VIM Grammar-Jaa-LGyagRA](https://github.com/JoelQ/vim-grammar/blob/master/presentation.md)
13. [Vim tips: Folding fun](http://www.linux.com/learn/tutorials/442438-vim-tips-folding-fun)
14. [Learn Vimscript the Hard Way](http://learnvimscriptthehardway.stevelosh.com)
15. [Vim as an IDE](https://github.com/jez/vim-as-an-ide)
16. [How to jump directly to a column number in Vim](http://stackoverflow.com/questions/9953082/how-to-jump-directly-to-a-column-number-in-vim)
17.[Coming Home to Vim](http://stevelosh.com/blog/2010/09/coming-home-to-vim/)
18. [Vim-LanguageTool](https://github.com/vim-scripts/LanguageTool)
19. [Vim Tips (KKLUG)](http://khonkaenlug.blogspot.com/2015/08/vim-tips.html)
20. [Vim multiline editing like in sublimetext?](http://stackoverflow.com/questions/11784408/vim-multiline-editing-like-in-sublimetext)
21. [A Good Vimrc](http://dougblack.io/words/a-good-vimrc.html)
22. [THE VIM PRESENTATION](http://inside.github.io/vim-presentation/)
23. [Vim Cast](http://vimcasts.org/categories/)
24. [vim-galore - Everything you need to know about Vim.](https://github.com/mhinz/vim-galore)
25. [Converting tabs to spaces](http://vim.wikia.com/wiki/Converting_tabs_to_spaces)
