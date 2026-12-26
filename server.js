const express = require('express');
const app = express();

app.use(express.json());
app.get("/",(req,res)=>{
    res.json({message:"Server is working"})
});
app.listen(3000 ,()=>{
    console.log("Listening on port 3000");
})
