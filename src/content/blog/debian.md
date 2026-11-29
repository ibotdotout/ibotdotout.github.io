---
title: Debian frist boot
tags: unix
date: 2014-09-10
---

### Make user can use Sudo command

```sh
$ su # aceess to root  
$ apt-get install sudo  
$ adduser <username> sudo  
$ reboot # or logout  
```
Ref:  
1. [How can I add a new user as sudoer using the command line?](http://askubuntu.com/questions/7477/how-can-i-add-a-new-user-as-sudoer-using-the-command-line)    
2. [Sudo Configuration in Debian](http://www.debianhelp.co.uk/sudo.htm)    

### [Upgrade Debian to Unstable(Sid)](https://www.digitalocean.com/community/tutorials/upgrading-debian-to-unstable)

```sh
$ sudo vi /etc/apt/sources.list
# edit all 'squeeze' that's version codename 
# to 'sid' that's unstable codename
# ex. deb http://ftp.us.debian.org/debian squeeze main 
# to deb http://ftp.us.debian.org/debian sid main
$ sudo apt-get update
$ sudo apt-get dist-upgrade
$ sudo reboot
```

### Using Lastest Package on Debian (Testing Package)

```sh
$ sudo vim /etc/apt/sources.list
# add "deb     http://http.debian.net/debian testing         main"
$ sudo apt-get update
$ sudo apt-get install <your package>
# don't call sudo apt-get upgrade if your don't want to upgrade your all system to lastest packages
```

### Check Version Debian

```sh
$ lsb_release -a #check debian version
$ uname -a #check linux version
```

### [How to switch between users on one terminal?](http://unix.stackexchange.com/questions/3568/how-to-switch-between-users-on-one-terminal)

```sh
$ su - <user>
```


### [How To Find Fastest Mirror Lists With ‘Netselect-apt’ On Debian](http://www.unixmen.com/how-to-find-fastest-official-mirror-lists-with-netselect-apt-on-debian/)

```sh
# choose set your region to your local frist
$ sudo apt-get install netselect-apt
$ sudo netselect-apt
```

### [Debian Linux Install OpenSSH SSHD Server](http://www.cyberciti.biz/faq/debian-linux-install-openssh-sshd-server/)

```sh
# install
$ sudo apt-get update
$ sudo apt-get install openssh-server

# control ssh-server
$ sudo service ssh stop
$ sudo service ssh start
$ sudo service ssh restart
$ sudo service ssh status
```

### [Set Bash Color on SSH](http://ubuntuforums.org/showthread.php?t=1733664)

```sh
# In your ssh server
$ echo "source your .bashrc" >> .bash_profile
# or you can try this [[ -f ~/.bashrc ]] && . ~/.bashrc
```

### [Extended monitor](http://unix.stackexchange.com/questions/101283/extended-monitor-scroll-right-to-access-left-screen)


```sh
$ xrandr --output VGA-1 --auto --primary --output DVI-I-1 --auto --left-of VGA-1
```

## Install locals to support many languages

```sh
# debian
$ sudo apt-get install locales
$ sudo dpkg-reconfigure locales
```

### Clean Uninstall

```sh
$ sudo apt-get remove --purge <packagename> # --purge delete all data and config
$ sudo apt-get autoremove --purge
$ sudo apt-get clean
$ locate <packagename> # manual delete
```

### [Show hidden file in GUI](http://ubuntuforums.org/showthread.php?t=1108528)

`Ctrl + H`


### [keyboard shortcut for pasting on the Gnome Terminal](http://askubuntu.com/questions/202459/keyboard-shortcut-for-pasting-on-the-gnome-terminal)

`Ctrl+Shift+V` - paste   
`Ctrl+Shift+C` - copy  

### [install and mount an exFAT partition](http://askubuntu.com/questions/100278/how-do-i-install-and-mount-an-exfat-partition)

```sh
$ sudo apt-get install exfat-fuse exfat-utils
```

### ETC.
* [25 Useful Basic Commands of APT-GET and APT-CACHE for Package Management](http://www.tecmint.com/useful-basic-commands-of-apt-get-and-apt-cache-for-package-management/)
* [8 Ways to Maintain a Clean, Lean Ubuntu Machine](https://www.maketecheasier.com/8-ways-to-maintain-a-clean-lean-ubuntu-machine/)
