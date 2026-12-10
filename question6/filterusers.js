const express = require('express');
const fs = require('fs');
 const PORT = 3000;
const app = express();
app.use(express.json());
app.get("/user/filter",(req,res,next)=>{
    const {minAge}=req.query;
    const userData =JSON.parse(
        fs.readFileSync("filter.json","utf-8"));
        const users= Object.values(userData);
        const filteruser =users.filter((user)=>user.age>=Number(minAge));
        if(filteruser.length===0){
            return res.status(404).json({message:"No users found "});
        } res.status(200).json({message:"users found",data:filteruser});
    
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}   );