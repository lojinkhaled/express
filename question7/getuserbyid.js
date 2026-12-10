const express = require('express');
const fs = require('fs');
 const PORT = 3000;
const app = express();
app.use(express.json());
app.get("/user/:id", (req, res, next) => {
    const { id } = req.params;
    const userData = JSON.parse(fs.readFileSync("getuserbyid.json", "utf-8"));
    if (!userData[id]) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User found", data: userData[id] });
}
);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}   );