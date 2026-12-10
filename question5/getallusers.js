const express = require('express');
const fs = require('fs');

const PORT = 3000;
const app = express();

app.use(express.json());


app.get('/user', (req, res) => {
    const userdata = JSON.parse(fs.readFileSync('getallusers.json', 'utf-8'));
  
    return res.status(200).json(Object.values(userdata));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});