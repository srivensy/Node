const fs = require('fs')

fs.readFile("content.txt",'utf8',(err,result)=>{
    if(err){
        console.log(err)
    }else{
        console.log(result)
    }
})

const content = "We are going to build  MERN stack appliction"

fs.writeFile("sampledata.txt",content,(err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("File has beeb created.")
    }
})