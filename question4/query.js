const express = require('express');
const fs = require('fs');
const PORT = 3000;
const app = express();
app.use(express.json());
 
app.get("/user/getByName",(reg,res,next)=>{
    const {name}=reg.query
const userData=JSON.parse(fs.readFileSync("query.json","utf-8"));
for(let id in userData){
    if(userData[id].name === name){
        return res.status(200).json({message:"userfound",data:userData[id]})
    }
}
    return res.status(404).json({message:"user not found"})})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});