---
title: "All about Secure Shell"
tags: ssh
date: 2015-04-06
---

## SSH

### [SSH Alias Config](http://backdrift.org/transparent-proxy-with-ssh)


```sh
# .ssh/config
# use $ssh <hostname> to connect
# Host * //setting for every host
  Host <hostname>
  HostName <ip>
  User	 <username>
  Port  <port>
```

### [Using SSH ProxyCommand to Tunnel Connections](http://backdrift.org/transparent-proxy-with-ssh)

```sh
# .ssh/config
#ProxyCommand ssh someserver -W %h:%p
#  With the newer versions of openssh-client you can also use the -W option to forward the connection.
#LocalCommand
#  Specifies a command to execute on the local machine after successfully connecting to the server
#DynamicForward
#  Specifies that a TCP port on the local machine be forwarded over the secure channel, and the application protocol is then used to determine where to connect to from the remote machine.
#IdentityFile
#  Specifies a file from which the user's DSA, ECDSA, Ed25519 or RSA authentication identity is read

  Host <proxy>
  HostName <ip>
  User <user>
  ProxyCommand ssh <destination> -W %h:%p 2> /dev/null
  IdentityFile <ssh_key>
```

## [SSH login with key-based authentication](http://www.laubenheimer.net/ssh-keys.shtml)

```sh
# Client: generate key
$ ssh-keygen -t rsa -b 4096

# Server: put client key
# copy ~/.ssh/id_rsa.pub into ~/.ssh/authorized_keys in server
# (option: server denies passed auth)
$ sudo vim /etc/ssh/sshd_config
```

## [SSH Login with Password](http://askubuntu.com/questions/101670/how-can-i-allow-ssh-password-authentication-from-only-certain-ip-addresses)

```sh
# /etc/ssh/sshd_config
PasswordAuthentication no

Match address 192.0.2.0/24
    PasswordAuthentication yes
```

## [SSH Proxy with SOCKS5](https://thomashunter.name/blog/really-simple-ssh-proxy-socks5/)

```sh
$ ssh -N -D 8080 user@server -p 443
# should using port 443 to avoid blocking port 22
# setting proxy  on your browser
# sock host 127.0.0.1 port 8080
```

```sh
# .ssh/config
# use $ssh -N <proxy> -p 443
Host <proxy>
  HostName <ip>
  User <user>
  DynamicForward 8080
```

## [SSH Skip known_host](http://superuser.com/questions/125324/how-can-i-avoid-sshs-host-verification-for-known-hosts)

```sh
$ ssh -o "StrictHostKeyChecking no" user@host
```

### Resources
1. [Setup and Setting SSH](https://help.ubuntu.com/community/SSH/OpenSSH/Configuring)
2. [SSH Crash Course -- Fun With Remote Shells, From The Ground Up](https://www.youtube.com/playlist?list=PLtK75qxsQaMII75AbcuIruao1k2qdxwjg)
3. [SSH: Best practices](https://blog.0xbadc0de.be/archives/300)
