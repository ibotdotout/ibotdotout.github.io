---
title: Babel
tags: [babel, js]
updateDate: 2016-11-15
date: 2016-11-15
---

[Babel](https://babeljs.io) is a JavaScript compiler. Use next generation JavaScript, today.
That make you can use ES6, even ES7 with ES5 javascript engine.

* [babel - How to use the CLI tools.](https://babeljs.io/docs/usage/cli/)
* [babel - present](https://babeljs.io/docs/plugins/#presets)
* [babel - How to use the babelrc](https://babeljs.io/docs/usage/babelrc/)

<!-- more -->

## Babel with NodeJs
* [CONFIGURING BABEL 6 FOR NODE.JS](http://jsrocks.org/2016/01/configuring-babel-6-for-node-js/)
* [Example Node Server w/ Babel](https://github.com/babel/example-node-server) - support watch build, mocha
* [generator-node-es7-backend](https://github.com/chrisza4/generator-node-es7-backend)

```sh
/src ---> Put your code here
/dist ----> Where real node code will be built by babel
```

### Coverage with Babel

* [Running Mocha + Istanbul + Babel](http://stackoverflow.com/a/35976233)
* [No coverage information was collected, exit without writing coverage information, istanbul coverage](http://stackoverflow.com/a/35010781)

```
babel-node ./node_modules/.bin/babel-istanbul cover ./node_modules/.bin/_mocha ./src/**/__tests__/*.js
```

### CommonJS with Babel
* [Better local require() paths for Node.js](https://gist.github.com/branneman/8048520)
* [Static module resolution](http://calculist.org/blog/2012/06/29/static-module-resolution/)
* [ES2015 modules to CommonJS transform](http://babeljs.io/docs/plugins/transform-es2015-modules-commonjs/)
* [Babel Root Import](https://github.com/michaelzoidl/babel-root-import)
* [Babel Resolver Plugin](https://github.com/jshanson7/babel-plugin-resolver)

### Async/Await with Babel
* [ES2017 preset](https://babeljs.io/docs/plugins/preset-es2017/)

### Object rest spread transform

* [Object rest spread transform](https://babeljs.io/docs/plugins/transform-object-rest-spread/)

### ETC
* [babel CLI copy nonjs files](http://stackoverflow.com/questions/32642685/babel-cli-copy-nonjs-files/35033177#35033177)
