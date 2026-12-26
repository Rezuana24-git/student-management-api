const express = require('express');
const app = express();

app.use(express.json());
app.get("/",(req,res)=>{
    res.json({message:"Server is working"})
});
let students = [
    {
        id: 1,
        name: "Wanofi Gebisa",
        age: 20,
        department: "CSE"
    },{
        id: 2,
        name: "Samuel Gosaye",
        age: 21,
        department:"CSE"
    },{
        id:3,
        name: "Koket Degefa",
        age: 20,
        department: "Mechanical"
    }
]
app.get("/students",(req,res)=>{
    res.json(students)
});
app.get("/students/:id",(req,res)=>{
    const id = Number(req.params.id);
    const stud = students.find((s)=> s.id === id);

    if(!stud){
        return res.status(404).json({error:"Student not found"});
    }
    res.json(stud)
})
app.listen(3000 ,()=>{
    console.log("Listening on port 3000");
})
