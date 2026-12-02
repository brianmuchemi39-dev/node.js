import {add, subtract} from './math.js' // named export
import {multiply as times} from './math.js' // import and rename
import * as math from "./math.js" // import everthing and rename
import greeting from './greeting.js'


console.log("Hello word from node js")
let a;
console.log(a)
console.log("1, start")
setTimeout(() => console.log("3, done working!!"), 1000);
console.log('2, still working')

console.log(add(30, 40))
console.log(subtract(10, 5))
console.log((times(2,3)))
console.log(math.add(10, 7))
console.log(greeting("amina"))