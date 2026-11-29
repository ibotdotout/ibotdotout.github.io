---
title: Git
tags: git
date: 2014-07-29
---

## Git Rebase

Michael Crichton said, “Great books aren’t written– they’re rewritten.”

## fatal: CRLF would be replaced by LF in ...

Because there is differenced end of line in dos and unix.

```sh
# open file that error in vim
:set noendofline binary
:wq
```

## Global Ignore

```sh
# set where is global gitignore file
$ git config --global core.excludesfile ~/.gitignore_global
# write some ignore file in global gitignore
$ echo "tags" >> ~/.gitignore_global
```

## Git stash

```sh
git stash
git stash pop
git revert
```


## Git Alis

```sh
git config --global alias.tree "log --graph --decorate --oneline --abbrev-commit"
git config --global alias.hist "log --pretty=format:'%h %ad | %s%d [%an]' --graph --date=short"
```

## [Git Taggin](http://git-scm.com/book/en/v2/Git-Basics-Tagging)

```sh
$ git tag -a <tag name> <commit id> -m “desc"
$ git push origin —tags
$ git pull --tags
```

## [Keep file in a Git repo, but don't track changes](http://stackoverflow.com/questions/9794931/keep-file-in-a-git-repo-but-dont-track-changes)

Should keep database.php.example and config.php.example in the repo.
Then add config.php and database.php to the .gitignore file.

## [Remove sensitive files and their commits from Git history](http://stackoverflow.com/questions/872565/remove-sensitive-files-and-their-commits-from-git-history) - [GitHub answered exactly that question as an FAQ](https://help.github.com/articles/remove-sensitive-data)

## [pick out individual commits](http://gitready.com/intermediate/2009/03/04/pick-out-individual-commits.html)

## [cleaning up untracked files](http://gitready.com/beginner/2009/01/16/cleaning-up-untracked-files.html)

## [http://gitready.com/advanced/2009/02/10/squashing-commits-with-rebase.html](http://gitready.com/advanced/2009/02/10/squashing-commits-with-rebase.html) 



## Reference
1. [git replacing LF with CRLF](http://stackoverflow.com/questions/1967370/git-replacing-lf-with-crlf)
2. [Generating SSH Keys](https://help.github.com/articles/generating-ssh-keys)
3. [Anatomy Of A Good Commit Message](https://adamcod.es/2012/07/03/anatomy-of-a-good-commit-message.html)
4. [Stop using `git pull`: A better workflow](https://adamcod.es/2014/12/10/git-pull-correct-workflow.html)
5. [gitignore.io - Create Useful .gitignore Files For Your Project](https://gitignore.io/)
6. [Git คืออะไร ? + พร้อมสอนใช้งาน Git และ Github](http://devahoy.com/posts/introduction-to-git-and-github/)
7. [Git Pro Book](http://git-scm.com/book/en/v2)
8. [Git Ready Tips](http://gitready.com)
9. [Keeping A GitHub Fork Updated](https://robots.thoughtbot.com/keeping-a-github-fork-updated)
10. [Understanding the Git Workflow](https://sandofsky.com/blog/git-workflow.html)

```
The intended workflow is:

Create a private branch off a public branch.
Regularly commit your work to this private branch.
Once your code is perfect, clean up its history.
Merge the cleaned-up branch back into the public branch.
```

11. [Learn Git Branching](http://learngitbranching.js.org/?demo)
12. [Linux.conf.au 2013 - Git For Ages 4 And Up](https://www.youtube.com/watch?v=1ffBJ4sVUb4)
13. [A Tale of Three Trees](https://speakerdeck.com/schacon/a-tale-of-three-trees)
14. [Try Git: Git Tutorial](https://try.github.io/)
15. [Git Commit Good Practice - OpenStack](https://wiki.openstack.org/wiki/GitCommitMessages)
16. [Becoming a Git Master](https://www.youtube.com/watch?v=-kVzV6m5_Qg)
17. [Lesser known Git commands](https://hackernoon.com/lesser-known-git-commands-151a1918a60)
18. [Git from the inside out](https://codewords.recurse.com/issues/two/git-from-the-inside-out)
19. [Oh shit, git!](http://ohshitgit.com)


