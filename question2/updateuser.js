const express = require('express');
const fs = require('fs');
 const PORT = 3000;
const app = express();
app.use(express.json());
 app.patch("/user/:id", (req, res, next) => {
    const { id } = req.params;
    const { name, age, email } = req.body;
    const userData = JSON.parse(fs.readFileSync("update.json", "utf-8"));
    if (!userData[id]) {
        return res.status(404).json({ message: "User not found" });
    }
    if(name !== undefined || age !== undefined || email !== undefined){
        Object.assign(userData[id], req.body);
    }else{
    return res.status(400).json({message:"no data updated"});
    }
    fs.writeFileSync("update.json", JSON.stringify(userData, null, 2));
    res.status(200).json({ message: "User updated successfully" });
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}   );