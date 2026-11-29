---
title: DevOps
tags: cloud
date: 2014-08-09
---

## [Varany vs. Docker](http://stackoverflow.com/questions/16647069/should-i-use-vagrant-or-docker-io-for-creating-an-isolated-environment)
Vagrant is a tool for managing virtual machines.  
Docker is a tool for building and deploying applications by packaging them into lightweight containers.

## Nginx ByPass Confixguration

bypass.conf

```sh
server {
    listen 80;

    location / {
        proxy_pass http://127.0.0.1:8000;
    }
}
```

```sh
# debian
$ sudo apt-get install nginx
$ sudo vim /etc/nginx/sites-available/<your>.conf
$ sudo rm /etc/ngin/sites-enabled/default.conf
$ suo ln -f /etc/nginx/sites-available/<your>.conf /etc/sites-enabled/
$ sudo services nginx reload
```

## Nginx Allow File browser list

```sh
# debain
$ cd /usr/share/nginx/html
$ ln -s <path> <link_name>
```

edit your nginx.conf

```sh
    location /<url> {
      alias /usr/share/nginx/html/<link_name>
      autoindex on;
      autoindex_exact_size off;
      autoindex_localtime on;
      auth_basic "Restricted";                #For Basic Auth
      auth_basic_user_file <your .htpasswd>;  #For Basic Auth
    }
```

### Useful command
* [Nethogs - Bandwidth Monitor](https://www.youtube.com/watch?v=Vd848ePkM_4)
* [watch - Execute Command Repeatedly - Linux TUI CLI](https://www.youtube.com/watch?v=39rzNcqNq1E)
* [nohup - Run Commands in the Background - Linux CLI](https://www.youtube.com/watch?v=sqXZirjvo6c)
* [Htop - Task Manager - Linux TUI](https://www.youtube.com/watch?v=ZnEDfqr4Rm0)
* [rsync - Backup and Sync Files - Linux CLI](https://www.youtube.com/watch?v=a2Kvj9ff8Qk)

### Rsync
1. [How to Backup Linux? 15 rsync Command Examples](http://www.thegeekstuff.com/2010/09/rsync-command-examples/)
2. [How To Use Rsync to Sync Local and Remote Directories on a VPS](https://www.digitalocean.com/community/tutorials/how-to-use-rsync-to-sync-local-and-remote-directories-on-a-vps)

### Ref::
1. [How to enable file browser mode in Nginx?](http://techglimpse.com/enable-directory-listing-mode-nginx/)
2. [How To Set Up HTTP Authentication With Nginx On Ubuntu 12.10](https://www.digitalocean.com/community/tutorials/how-to-set-up-http-authentication-with-nginx-on-ubuntu-12-10)
3. [วิธี setup Nginx ให้บริการ HTTPS](http://www.techsuii.com/2014/08/03/how-to-setup-https-for-nginx/)
4. [DevOps for Developers (Nginx + Ruby)](http://www.youtube.com/watch?v=xr5bZ2ZR28w&list=PLjQo0sojbbxUav7I746f0lT4apGX8-iON) 
5. [How To Use Fabric To Automate Administration Tasks And Deployments](https://www.digitalocean.com/community/tutorials/how-to-use-fabric-to-automate-administration-tasks-and-deployments)
6. [How to Deploy Python WSGI Apps Using Gunicorn HTTP Server Behind Nginx](https://www.digitalocean.com/community/tutorials/how-to-deploy-python-wsgi-apps-using-gunicorn-http-server-behind-nginx)
7. [How To Create a SSL Certificate on nginx for Ubuntu 12.04](https://www.digitalocean.com/community/tutorials/how-to-create-a-ssl-certificate-on-nginx-for-ubuntu-12-04)
8. [Auto Reload Gunicorn On File Change Event](http://bryanhelmig.com/auto-reload-gunicorn-on-file-change-event/)
9. [20 Linux System Monitoring Tools Every SysAdmin Should Know](http://www.cyberciti.biz/tips/top-linux-monitoring-tools.html)
10. [Awesome Sysadmin](https://github.com/n1trux/awesome-sysadmin)
11. [Server Admin for Programmers](https://serversforhackers.com)
12. [Ops School Curriculum](http://www.opsschool.org/)
13. [serverspec automation testing your configured(Ruby)](http://serverspec.org)
14. [Building Microservices Nginx](http://nginx.com/wp-content/uploads/2015/01/Building_Microservices_Nginx.pdf)
15. [Ansible is a radically simple IT automation platform](https://github.com/ansible/ansible)
16. [Vargrant GETTING STARTED](https://www.vagrantup.com/docs/getting-started/)
17. [LEARN CHEF](https://learn.chef.io)


