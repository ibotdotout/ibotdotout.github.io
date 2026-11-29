---
title: All about Python
tags: python
date: 2014-06-08
---

### Tips:
* Flattened list of list

  ```python
  >>> l = [[1,5,6], [4,5,9,7] ,[] ,[] ,[9]]
  [[1, 5, 6], [4, 5, 9, 7], [], [], [9]]
  >>> sum(l, [])
  [1, 5, 6, 4, 5, 9, 7, 9]
  >>> [i for x in l for i in x if type(x) is list]
  [1, 5, 6, 4, 5, 9, 7, 9]
  ```
* Else with for loop

  ```python
  >> for i, v in enumerate(range(10)):
  >>   print i,
  >> else:
  >>   print 10
  1 2 3 4 5 6 7 8 9 10
  ```
* Zen of Python :: run this command in python console

  ```python
  import this
  ```
* Virtualenv with system package

  ```sh
   virtualenv --system-site-packages <env_name>
  ```
* Virtualenv with python3

  ```sh
  virtualenv --python=$(which python3) <env_name>
  ```
* Virtualenv can't move. You must edit environment path in

  ```sh
  <your_env>/bin/activate
  <your_env>/bin/activate.csh
  <your_env>/bin/activate.finsh
  ```
* Install py package into python2

  ```sh
  pip install <package>
  ```
* Install py package into python3

  ```sh
  pip3 install <package>
  ```
* Pip upgrade

  ```sh
  pip install <package> --upgrade
  ```

  or you can use [pip-tool](https://github.com/nvie/pip-tools) to review all pip-package to upgrade

  ```sh
  pip install pip-tools
  pip-review
  pip-dump
  ```

* Install Project as develop via pip

  ```sh
  # same as 'python setup.py develope'
  pip install --use-mirrors --editable .
  ```

* [Print without newline or spaces](http://stackoverflow.com/questions/493386/how-to-print-in-python-without-newline-or-space)

  ```python
  import sys

  for i in xrange(0,10):
      sys.stdout.write(".")
      sys.stdout.flush()
  ```
* [How to execute a file within the python interpreter?](http://stackoverflow.com/questions/1027714/how-to-execute-a-file-within-the-python-interpreter)

```python
>>> execfile('filename.py')
```

* [How to reload python module imported](http://stackoverflow.com/questions/5516783/how-to-reload-python-module-imported-using-from-module-import)

```python
import X
reload( X )
```

* [How to use Python's pip to download and keep the zipped files for a package?](http://stackoverflow.com/questions/7300321/how-to-use-pythons-pip-to-download-and-keep-the-zipped-files-for-a-package)

```sh
$ pip install --download-cache="/pth/to/downloaded/files" package
```

* [Embedding python in bash scripts](http://bhfsteve.blogspot.se/2014/07/embedding-python-in-bash-scripts.html)
  - [Running a python function as a bash command](http://stackoverflow.com/questions/29734394/running-a-python-function-as-a-bash-command)
  - [Embed Python in a bash script](https://gist.github.com/jiaaro/5452675)

    ```sh
    function line {
    PYTHON_ARG="$1" python - <<END
    import os
    line_len = int(os.environ['PYTHON_ARG'])
    print '-' * line_len
    END
    }
    ```

  - [Calling a python function from bash script](http://stackoverflow.com/questions/2119702/calling-a-python-function-from-bash-script)

    ```sh
    python -c'import themodule; themodule.thefunction("boo!")'
    ```

* [How to print to stderr in Python?](http://stackoverflow.com/questions/5574702/how-to-print-to-stderr-in-python)

  ```python
  print >> sys.stderr, 'word'
  ```

## Tools:
* [Virtualenv](http://virtualenv.readthedocs.org)
  [Python Power Tools: virtualenv](http://code.tutsplus.com/articles/python-power-tools-virtualenv--net-31560)

  ```sh
  pip install virtualenv
  ```

  Or

  ```sh
  brew install pyenv-virtualenv
  ```
* [VirtualenvWrapper](http://virtualenvwrapper.readthedocs.org) -  [Python Power Tools: virtualenvwrapper](http://code.tutsplus.com/articles/python-power-tools-virtualenvwrapper--net-31569)

  ```sh
  pip install virtualenvwrapper
  ```
  add this into your .bashrc/.zshrc

  ```sh
  export WORKON_HOME=<env_path>
  source /usr/local/bin/virtualenvwrapper.sh
  ```

* [AutoEnv](https://github.com/kennethreitz/autoenv)

  ```sh
  brew install autoenv
  echo 'source /usr/local/opt/autoenv/activate.sh' >> ~/.zshrc
  ```

* [AutoPEP8](https://github.com/hhatto/autopep8)

```sh
# install
$ pip install --upgrade autopep8
# usage
$ autopep8 --in-place --aggressive --aggressive <filename>
```

* [Pyreverse : UML Diagrams for Python](https://www.logilab.org/blogentry/6883)

```sh
# install
$ pip install pylint
$ apt-get install graphviz

# usage
pyreverse -o png <code>
```

* [Essential python tools - Quality](http://aboumrad.info/essential-python-tools-quality.html)


## Python Project
1. [What are good open source projects in Python to contribute to and start learning Python?](https://www.quora.com/What-are-good-open-source-projects-in-Python-to-contribute-to-and-start-learning-Python)
2. [OpenHatch find project to contribute](http://openhatch.org/search/?toughness=bitesize&language=Python)
3. [Ask HN: Good Python codebases to read?](https://news.ycombinator.com/item?id=9896369)

## Idiomatic Python:
2. [Be Pythonic](http://www.cafepy.com/article/be_pythonic/)
1. [What is Pythonic?](http://blog.startifact.com/posts/older/what-is-pythonic.html)
3. [Python track: python idioms](http://courses.cms.caltech.edu/cs11/material/python/misc/python_idioms.html)
4. [Code Like a Pythonista: Idiomatic Python](http://python.net/~goodger/projects/pycon/2007/idiomatic/handout.html)
5. [PEP8](http://legacy.python.org/dev/peps/pep-0008/)
6. [The Hitchhiker’s Guide to Python!](http://docs.python-guide.org/en/latest/)
7. [Index of Python Enhancement Proposals](http://legacy.python.org/dev/peps/)
8. [30 Python Language Features and Tricks You May Not Know About](http://sahandsaba.com/thirtyMalika-python-language-features-and-tricks-you-may-not-know.html)
9. [Transforming code into Beautiful, Idiomatic Python by Raymond Hettinger](https://speakerdeck.com/pyconslides/transforming-code-into-beautiful-idiomatic-python-by-raymond-hettinger-1)
10. [Python Tips, Tricks, and Hacks](http://www.siafoo.net/article/52)
11. [Writing Idiomatic Python](http://www.jeffknupp.com/blog/2012/10/04/writing-idiomatic-python/)
12. [Python 3 Patterns, Recipes and Idioms](http://python-3-patterns-idioms-test.readthedocs.org/en/latest/)
13. [Decorators: A Powerful Weapon in Your Python Arsenal](https://speakerdeck.com/pycon2014/decorators-a-powerful-weapon-in-your-python-arsenal-by-colton-myers)
14. [Anti-Patterns in Python Programming](http://lignos.org/py_antipatterns/)
15. [Best python tricks and one-liners](http://www.reddit.com/r/Python/comments/2e5wb7/best_python_tricks_and_oneliners/)
16. [Python Tips and Traps](https://www.airpair.com/python/posts/python-tips-and-traps)
17. [Python: faster way Tricks for your code run faster](http://zokis.github.io/Python--Faster-Way/)
18. [The Little Book of Python Anti-Patterns](http://docs.quantifiedcode.com/python-anti-patterns/index.html#)

## Tutorial Python
1. [Python Koans](http://github.com/gregmalcolm/python_koans)
2. [New Coder Python](http://newcoder.io)
3. [Problem Solving with Algorithms and Data Structures Python](http://interactivepython.org/runestone/static/pythonds/index.html)
4. [Everyday Python Project](http://interactivepython.org/runestone/static/everyday/index.html)
5. [Python Regular Expressions](https://developers.google.com/edu/python/regular-expressions)
6. [Python Practice Book](http://anandology.com/python-practice-book/index.html)

## Functional Programming in Python
1. [O'Reilly Functional Programming in Python](http://www.oreilly.com/programming/free/files/functional-programming-python.pdf)
2. [FUNCTIONAL PROGRAMMING WITH PYTHON by BY ALEXEY KACHAYEV, 2012](http://kachayev.github.io/talks/uapycon2012/#/)
3. [Functional Programming HOWTO](https://docs.python.org/3.5/howto/functional.html)


## Design Patterns Python:
1. [Python Patterns](https://github.com/faif/python-patterns)
2. [Six GoF design patterns, Python style](http://ginstrom.com/scribbles/2007/10/08/design-patterns-python-style/)
3. [Generic adapter class in Python](http://ginstrom.com/scribbles/2008/11/06/generic-adapter-class-in-python/)
4. [Bridge Patterns Python](http://en.wikibooks.org/wiki/Computer_Science_Design_Patterns/Bridge_Pattern#Python)
5. [Python Best Practice Patterns by Vladimir Keleshev](http://stevenloria.com/python-best-practice-patterns-by-vladimir-keleshev-notes/)
6. [Python SOLID](http://www.slideshare.net/DrTrucho/python-solid)
7. [The Clean Architecture in Python](http://pyvideo.org/video/2840/the-clean-architecture-in-python)
8. [Stop Writing Classes](http://pyvideo.org/video/880/stop-writing-classes)


## Optimization Python
1. [10 Ways to Make Python Go Faster](http://ianwitham.wordpress.com/2009/12/18/making-python-programs-run-faster/)
2. [Speeding Up Your Python Code](http://maxburstein.com/blog/speeding-up-your-python-code/)
3. [PythonSpeed](https://wiki.python.org/moin/PythonSpeed)
4. [How to Make Python Faster Without Trying That Much](http://lukauskas.co.uk/articles/2014/02/12/how-to-make-python-faster-without-trying-that-much/)

## Python Debugger (pdb)
1. [Getting started with the Python Debugger pdb](http://stackoverflow.com/questions/4228637/getting-started-with-the-python-debugger-pdb)
2. [Python Debugging Techniques](https://gimmebar-assets.s3.amazonaws.com/4fe38b76be0a5.html)
3. [Debugging in Python](https://pythonconquerstheuniverse.wordpress.com/2009/09/10/debugging-in-python/)
4. [Getting Started with the Python Debugger](http://tech.pro/tutorial/1382/getting-started-with-the-python-debugger)
5. [pdb – Interactive Debugger](http://pymotw.com/2/pdb/#temporary-breakpoints)
6. [Tutorial: Debugging your Python Applications with pdb(Youtube)](https://www.youtube.com/watch?v=bZZTeKPRSLQ)
7. [Introduction to PDB(Youtube)](https://www.youtube.com/watch?v=vfPtGsSJldg)
8. [setting breakpoints with nosetests --pdb option](http://stackoverflow.com/questions/4950637/setting-breakpoints-with-nosetests-pdb-option)

## Logging
1. [Become a logging expert in 30 minutes(Youtube)](https://www.youtube.com/watch?v=24_4WWkSmNo)

## Framework
1. [Awesome Python](https://github.com/ibotdotout/awesome-python)

## Python Tutorial
1. [Must-watch videos about Python](https://github.com/s16h/py-must-watch)
2. [pyvideo.org](http://pyvideo.org)

## [Python Testing](/python-testing)


## ETC.
1. [Terminating a Python script](http://stackoverflow.com/questions/73663/terminating-a-python-script)
2. [Should I put #! (shebang) in Python scripts, and what form should it
take?](http://stackoverflow.com/questions/6908143/should-i-put-shebang-in-python-scripts-and-what-form-should-it-take)
3. [Simple file server to serve current directory](http://stackoverflow.com/questions/15328623/simple-file-server-to-serve-current-directory)
4. [How to reload python module imported using "from module import *"](http://stackoverflow.com/questions/5516783/how-to-reload-python-module-imported-using-from-module-import)
5. [10 awesome features of Python that you can't use because you refuse to upgrade to Python 3](https://asmeurer.github.io/python3-presentation/slides.html#1)
6. [From C++ to Python (1) - ไทย](http://thep.blogspot.com/2016/04/from-c-to-python-1.html)
6. [From C++ to Python (2) - ไทย](http://thep.blogspot.com/2016/05/from-c-to-python-2.html)
