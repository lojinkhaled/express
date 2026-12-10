const express = require('express');
const fs = require('fs');
const PORT = 3000;
const app = express();
app.use(express.json());

app.delete("/user/:id", (req, res, next) => {
    const { id } = req.params;
const userData=JSON.parse(fs.readFileSync("delete.json","utf-8"));
if(!userData[id]){
    return res.status(404).json({message:"User not found"});
}
delete userData[id];
fs.writeFileSync("delete.json",JSON.stringify(userData,null,2));
res.status(200).json({message:"User deleted successfully"});
})
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});