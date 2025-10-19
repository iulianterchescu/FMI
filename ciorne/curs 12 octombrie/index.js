const express= require("express");
const path= require("path");
const fs=require("fs");


app= express();

app.set("view engine", "ejs")
console.log("Folder index.js", __dirname);
console.log("Folder curent (de lucru)", process.cwd());
console.log("Cale fisier", __filename);






app.listen(8080);