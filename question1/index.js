const express=require('express');
const fs=require('fs');

const PORT=3000;
const app=express();
app.use(express.json());
app.post("/user",(req,res,next)=>{
    const { name,age,email}=req.body;
    const userData=JSON.parse(fs.readFileSync("user.json","utf-8"));    
    if(userData[email]){
        return res.status(400).json({message:"User already exists"}); 
    }
   userData[email] = {
    name,
    age,
    email
};
    fs.writeFileSync("user.json",JSON.stringify(userData,null,2));
    res.status(201).json({message:"User created successfully"});
})
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
} );  