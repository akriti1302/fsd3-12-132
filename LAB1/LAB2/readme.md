# EventLoop
js is synchronous and single threaded bydefault
## there can be async behaviour 
- with BrowserAPI -
setTimeout, setInterval,
setImmediate, nextTick
- with promises
- with event handlers
# promise
a function not executed immediately but it must be executed after a while . it has some status during the execution.
at final it may 
reslove (success)
reject (unsuccess)
# call back function
call back function=> that pass as argument or the parameter to another function .


modern java script divided into two characterstics
1. commonJS (.cjs)-> supports OOPS -> require - priority (nextTick, promise, setImmediate/setTimeout)
2. ModuleJS (.mjs) -> follow modular approach -> import - priority (promise , nextTick ,setImmidiate/setTimeout)
