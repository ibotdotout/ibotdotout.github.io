---
title: Watchdog
tags: python
date: 2014-07-20
---
### [Watchdog](https://github.com/gorakhargosh/watchdog)  
Python API and shell utilities to monitor file system events.

```sh
pip install watchdog
```

### Watching python file changes 

<script src="https://gist.github.com/ibotdotout/8f42fbc0ee122f89e728.js"></script>

### Watchdog over Docker (VM) via polling - [Ref](http://brunorocha.org/python/watching-a-directory-for-file-changes-with-python.html)

```python
from watchdog.observers.polling import PollingObserver as Observer
Observer() #polling every 1 second
```


### References:
1. [Event Handler Classes](https://pythonhosted.org/watchdog/api.html#event-handler-classes)
2. [Watching a directory for file changes](http://brunorocha.org/python/watching-a-directory-for-file-changes-with-python.html)  
3. [Continuous integration in python using watchdog](http://ginstrom.com/scribbles/2012/05/10/continuous-integration-in-python-using-watchdog/)

