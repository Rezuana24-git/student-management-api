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

app.post("/students",(req,res)=>{
    const{name,age,department}= req.body || {};
    if(!name || !age || !department){
       return res.status(400).json({error:"name, age and department are required"})
    }
    const n =students.length
    const id = n === 0 ? 1 : students[n -1].id + 1;
    const student = {
        id,
        name,
        age,
        department
    };
    students.push(student);
    res.status(201).json(student)
});
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const stud = students.find((s) => s.id === id);

    if (!stud) {
        return res.status(404).json({ error: "Student not found" });
    }

    const { name, age, department } = req.body || {};

    if (!name || !age || !department) {
        return res.status(400).json({ error: "name, age and department are required" });
    }

    stud.name = name;
    stud.age = age;
    stud.department = department;

    res.json(stud);
});
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Student not found" });
    }

    const [deleted] = students.splice(index, 1);
    res.json({ message: "Student deleted", student: deleted });
});
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON" });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
});
app.listen(3000 ,()=>{
    console.log("Listening on port 3000");
})
