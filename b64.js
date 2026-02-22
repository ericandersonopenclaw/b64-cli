#!/usr/bin/env node\nconst fs=require("fs");let i=process.argv.slice(2).join(" ");if(i==="-d"){i=fs.readFileSync("/dev/stdin","utf8").trim();console.log(Buffer.from(i,"base64").toString());}else{console.log(Buffer.from(i).toString("base64"));}

