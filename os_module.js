const os = require('os')
const path = require('path')

console.log(os.type())
console.log(os.version())
console.log(os.freemem())
console.log(os.cpus())

console.log("We have created a directory name as:",__dirname)
console.log("We have created a filename as:",__filename)
console.log("We created path is:",path.dirname(__filename))
