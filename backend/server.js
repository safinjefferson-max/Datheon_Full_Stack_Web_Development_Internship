const express=require("express")
const mysql=require("mysql2")
const cors=require("cors")
require("dotenv").config()

const app=express()
app.use(express.json())
app.use(cors())

const db=mysql.createConnection({
     host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    dateStrings:true
})

db.connect((err)=>{
    if(err){
        console.log("error connection to mysql")
    }
    else{
        console.log("mysql connected successfully")
    }
})
app.post("/submit",(req,res)=>{
    const{task,category,date}=req.body
    const sql="insert into users(task,category,duedate) values(?,?,?)"
    db.query(sql,[task,category,date],(err,result)=>{
        if(err){
            return res.status(500).send("error inserting task")
        }
        else{
            res.send("task added successfully")
        }
    })
})

app.get("/getUsers",(req,res)=>{
    const sql="select * from users"
    db.query(sql,(err,result)=>{
        if(err){
            return res.status(500).send("error getting details")
        }
        else{
            res.json(result)
        }
    })
})
app.put("/updateCompleted/:id",(req,res)=>{
    const{id}=req.params
    const{completed}=req.body
      console.log("ID:", id)
    console.log("Completed:", completed)

    const sql="update users set completed=? where id=?"
    db.query(sql,[completed,id],(err,result)=>{
        if(err){
            console.log(err)
            return res.status(500).send("error updating")
        }
        else{
            console.log(result)
            res.send("update successful")
        }
    })
})

app.delete("/remove/:id",(req,res)=>{
    const{id}=req.params
    const sql="delete from users where id=?"
    db.query(sql,[id],(err,result)=>{
        if(err){
            return res.status(500).send("error deleting task")
        }
        else{
            res.send("task deleted successfully")
        }
    })
})
app.put("/update/:id",(req,res)=>{
    const{id}=req.params
    const {task,category,date}=req.body
    const sql="update users set task=?, category=?, duedate=? where id=?"
    db.query(sql,[task,category,date,id],(err,result)=>{
        if(err){
            return res.status(500).send("error updating task")
        }
        else{
            res.send("updated task")
        }
    })

})
app.listen(5000,()=>{
    console.log("server listening on port 5000")
})