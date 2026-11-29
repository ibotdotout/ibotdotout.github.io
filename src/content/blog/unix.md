---
title: Unix
tags: unix
updateDate: 2016-02-07
date: 2014-06-27
---

### Helper

```sh
$ ~ $ home user directory
$ ~+ # same as pwd
$ ~- # previous directory
$ ls -1 $PWD/*.txt # list all .txt with full path
$ cd - # cd to previous path
$ export EDITOR=vim # set vim as default editor
$ groups #list group
$ getent group <group_name> #list members of group
$ top #check performance
$ du -sh <folder> # summary disk usage of folder
$ df -h # disk free
$ chsh - <user> # change default ssh user
$ printenv # list environment variables
$ \<cmd> # run command by  avoid alias
```


### Command

```sh
nl #number line
xargs <cmd> #change input to arguments, use with pipe
sed #stream editor
pbcopy < <file> # OSX: copy file into clipboard
```

### Where command

```sh
$ hash # list command and its path
$ type -a <cmd> # tell all path of commamd
$ which <cmd> # tell default path of command
```

### [Redirection](http://en.wikipedia.org/wiki/Redirection_computing)

```sh
$ cmd > <file> # print output to file (overwrite)
$ cmd >> <file> # print output to file (append)
$ cmd 2> <file> # print error to file
$ cmd &> <file> # print output & error to file
$ cmd < <file> # use file as  input
$ cmd << <file> # use file as input
$ cmd <<< <any>  #use anyas input (here string not compute any tag)
# Redirection output wiht sudo
$ echo "hello" | sudo tee out > /dev/null # eq. echo "hello" > out
# echo "hello" | sudo tee -a out > /dev/null # eq echo "hello" > out
```

### [Jobs](http://www.thegeekstuff.com/2010/05/unix-background-job/) - [fg bg Tutorial](https://www.youtube.com/watch?v=r4xkCDRnGiw)

```sh
$ jobs # list suspended jobs
$ fg # put the top suspended job in the foreground
$ fg %1 # put the suspended job id 1 in the foreground
Ctrl-z # Suspend a foreground job
$ bg # run suspended job in background
$ kill # kill job
```

### Crontab Time schedule

```sh
$ crontab -e #edit crontab profile
# */5 * * * * cmd
# run cmd every five minutes
$ grep CRON /var/log/syslog #see crontablog (debian)
```

### Zsh History expansion
should also work with bash.

```sh
$ man zshexpn # manual for look in-depth
$ history # tell history command that keep in ~/.bash_history
$ history -c # clear history
! # previous that can combine with command and argument
$ !! # call previous command
$ !<str> # call last command that start with str
$ !?<str>[?] # call last command containing str
$ !<hist_number> # call command in nth of history files
 ^ # first argument
 $ # last argument
 :n # nth argument
 :m-n # mth to nth argument
 * # all argument
$ <space><cmd> # call command without keep history
```

### Zsh Basic Editing - [Bash Shortcuts](http://www.skorks.com/2009/09/bash-shortcuts-for-maximum-productivity/)
should also work with bash.

```sh
$ bindkey -v # vi mode
$ bindkey -e # emac mode
Ctrl + a # moves the cursor to begin of line
Ctrl + e # moves the cursor to end of line
Ctrl + u # delete current to begin of line
Ctrl + k # delete until end of line
Ctrl + l # clear
Ctrl + w # delete word backwords
Ctrl + d # delete char (moves forward)
Ctrl + f # move char foreward
Ctrl + b # move char backward
Meta + f # move word foreward
Meata + b # move word backward
Ctrl + y # yank last delete word
Ctrl + t # transpoes two characters
Esc + t # transpoes two words

Meta is your Alt key, normally.
For Mac OSX user need to enable it,  Open Terminal > Preferences > Settings > Keyboard, and enable Use option as meta key.
```

### [Diff Command](http://linux.about.com/library/cmd/blcmdl1_diff.htm)

```sh
$ diff --brief <file1> <file2>
```



### [HowTo: Find Out My Linux Distribution Name and Version](http://www.cyberciti.biz/faq/find-linux-distribution-name-version-number/)

```sh
$ cat /etc/*-release
```

### [Timezone setting in Linux](http://www.thegeekstuff.com/2010/09/change-timezone-in-linux/)

```sh
$ export TZ=Asia/Bangkok date
```

### [How to cycle through reverse-i-search in BASH?](http://unix.stackexchange.com/questions/73498/how-to-cycle-through-reverse-i-search-in-bash)

```sh
$ Ctrl+R grep Ctrl+R Ctrl+R
```

### [safeguard-rm](https://github.com/sindresorhus/guides/blob/master/how-not-to-rm-yourself.md#safeguard-rm)

```sh
# only zsh

$ setopt noclobber # prevents overwriting an existing file.
$ setopt clobber # disable

$ unsetopt RM_STAR_SILENT # ask before rm with star (*)
$ setopt RM_STAR_WAIT # wait 10 sec before exec rm with star
```

### [Mac style copy/paste for linux machines](https://www.youtube.com/watch?v=fKP0FLp3uW0)

```sh
# copy/paste for linux machines (Mac style)
# sudo apt-get install xclip
$ alias pbcopy='xclip -selection clipboard'
$ alias pbpaste='xclip -selection clipboard -o'
$ alias pbselect='xclip -selection primary -o'
```

### Bash

### Shell/Bash Script

```sh
#!/bin/bash

VAR = "hello"
if [ "$VAR" = "hello" ]; then  # use = to equal string not ==
  echo $VAR
else
  echo "fasle"
fi
```

### Run Script - [Different ways to execute a shell script](http://unix.stackexchange.com/questions/2976/different-ways-to-execute-a-shell-script)

```sh
$ ./script      #run with using shebang(#) in script ex. #!/usr/bin/python
$ . script      #run with shell (work in related bash)
$ source script #run with shell (work in both bash and csh)
```


### Shell function - [Passing argument to alias in bash](http://stackoverflow.com/questions/4060880/passing-argument-to-alias-in-bash)

```sh
$ echo 'rm() { mkdir -p /tmp/rm; /bin/mv "$@" /tmp/rm; }' >> .zshrc
```

### [Execute combine multiple linux commands in one line](http://stackoverflow.com/questions/13077241/execute-combine-multiple-linux-commands-in-one-line)

```sh
cmd1 && cmd2  # cmd 2 run only if cmd1 successful
cmd1 ; cmd2  # cmd 2 run whether failed or not
```

###  Parallel shell script
1. [Parallel batch processing in the shell](http://prll.sourceforge.net/shell_parallel.html)
2. [Bash script processing commands in parallel](http://stackoverflow.com/questions/19543139/bash-script-processing-commands-in-parallel)

```sh
process1 &
process2 &
process3 &
process4 &
wait  # wait until process1, 2, 3, 4 done
process5 &
process6 &
process7 &
process8 &
wait  # wait until process5, 6, 7, 8 done
```

3. [Parallelize Bash Script](http://stackoverflow.com/questions/38160/parallelize-bash-script)

```sh
#!/bin/bash

nproc=$(($(nproc)-1))  # number of core cpu - 1

# waitproc - wait until have core slots
waitproc () {
  jobcnt=($(jobs -p))
  until [ ${#jobcnt[@]} -lt $nproc ]; do
    sleep 0.05
    jobcnt=($(job -p))
  done
```

#### [Bash For Loop Array: Iterate Through Array Values](http://www.cyberciti.biz/faq/bash-for-loop-array/)
* [Introduction to if](http://www.tldp.org/LDP/Bash-Beginners-Guide/html/sect_07_01.html)

```sh
if [ $? -eq 0 ]
do
    echo "hello"
done
```

* [Linux seq command format option example](http://www.unixcl.com/2009/09/linux-seq-command-format-option-example.html)

```sh
#!/bin/bash

array=( one two three )

for i in "${array[@]}"
do
    echo $i
done
```

### [Get file directory path from filepath](http://stackoverflow.com/questions/6121091/get-file-directory-path-from-filepath#6121114)

```sh
$ dirname "/home/user/dir/file.py"
/home/user/dir
$ basename "/home/user/dir/file.py"
file.py
```

### [How to find out from the logs what caused system shutdown?](http://unix.stackexchange.com/questions/9819/how-to-find-out-from-the-logs-what-caused-system-shutdown)
- [Shutdown log Linux UserName](http://unix.stackexchange.com/questions/107501/shutdown-log-linux-username)
- [Linux last Reboot Time and Date Find Out Command](http://www.cyberciti.biz/tips/linux-last-reboot-time-and-date-find-out.html)

```sh
last reboot | less
last -x|grep shutdown | head -1
```

### Zsh
- [Improve Your oh-my-zsh Startup Time (Maybe)](http://blog.patshead.com/2011/04/improve-your-oh-my-zsh-startup-time-maybe.html)

  ```sh
  # check start zsh time
  /usr/bin/time zsh -i -c exit
  ```

- [zsh starts incredibly slowly](http://superuser.com/questions/236953/zsh-starts-incredibly-slowly)


### Bash References:
1. [Functions](http://tldp.org/HOWTO/Bash-Prog-Intro-HOWTO-8.html)
9. [Bash shell expansion](http://blog.sanctum.geek.nz/bash-shell-expansion/)
11. [bash-tricks](https://speakerdeck.com/nibalizer/bash-tricks)
1. [check command exitsts](http://stackoverflow.com/questions/592620/check-if-a-program-exists-from-a-bash-script)
2. [High-speed Bash](https://sanctum.geek.nz/arabesque/high-speed-bash/)


### ETC

* [Less is better, than tail](http://blog.libinpan.com/2009/07/less-is-better-than-tail/)

```sh
$ less +F log/production.log
```

## Reference
1. [learning the shell](http://www.linuxcommand.org/lc3_learning_the_shell.php)
2. [HowTo: Add Jobs To cron Under Linux or UNIX?](http://www.cyberciti.biz/faq/how-do-i-add-jobs-to-cron-under-linux-or-unix-oses/)
3. [how to set cron job to run every 5 mins?](http://www.linuxquestions.org/questions/linux-general-1/how-to-set-cron-job-to-run-every-5-mins-61667/)
4. [CronHowto](https://help.ubuntu.com/community/CronHowto)
5. [Checking UNIX Server Performance](http://www.sitepoint.com/unix-server-performance/)
6. [How do I use sudo to redirect output to a location I don't have permission to write to?](http://stackoverflow.com/questions/82256/how-do-i-use-sudo-to-redirect-output-to-a-location-i-dont-have-permission-to-wr)
7. [UNIX Disk Usage Command Examples](http://www.cyberciti.biz/faq/unix-disk-usage-command-examples/)
10. [Unix as IDE: Introduction](http://blog.sanctum.geek.nz/series/unix-as-ide/)
11. [หัดใช้ Command-line Interface เถอะ](https://leanpub.com/lets_learn_cli_right_now/read)
12. [Pimp my command line](http://macfeteria.com/2015/04/18/pimp-my-command-line/)
13. [The Art of Command Line](https://github.com/jlevy/the-art-of-command-line)
14. [Command Line Power User](https://www.youtube.com/playlist?list=PLu8EoSxDXHP7tXPJp5ZmUpuT7sFvrswzf)
15. [Here Strings](http://linux.die.net/abs-guide/x15683.html)
17. [what is the find command, and how do I use it to search](https://kb.iu.edu/d/admm)
18. [Totally Tooling Mini Tip: Command-line Keyboard Shortcuts](https://www.youtube.com/watch?v=ND-W4e-pqMo)
11. [10 examples of paste command usage in Linux](http://www.theunixschool.com/2012/07/10-examples-of-paste-command-usage-in.html)
12. [Bang! Previous Command Hotkeys - Linux CLI BASH ZSH](https://www.youtube.com/watch?v=R5fca6IUxHA)
