import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Home.css'

function Home() {
    const[task,setTask]=useState("")
    const[date,setDate]=useState("")
    const[category,setCategory]=useState("")
    const[details,setDetails]=useState([])
    const[filter,setFilter]=useState("all")
    const[editId,setEditId]=useState(null)
    const handleSubmit=async(e)=>{
        e.preventDefault();
        if(!task.trim() || !date || !category){
          alert("please fill in all field")
          return
        }
        if(editId===null){
        const res=await axios.post("http://localhost:5000/submit",{task,category,date})
        console.log(res.data)
        getUsers()
        setTask("")
        setCategory("")
        setDate("")
        }
        else{
         
          const res=await axios.put(`http://localhost:5000/update/${editId}`,{
            task,category,date
          })
          setTask("")
        setCategory("")
        setDate("")
        getUsers()
        setEditId(null)
          console.log(res.data)
        
      
    }
  }

    const getUsers=async()=>{
        const res=await axios.get("http://localhost:5000/getUsers")
            setDetails(res.data)
            
      }
    useEffect(() => {
      
      getUsers()
    }, [])

    const updateCompleted=async(id,completed)=>{
      try{
      const res=await axios.put(`http://localhost:5000/updateCompleted/${id}`,{
        completed
      })
      console.log(res.data)
      setDetails((prevDetails) =>
    prevDetails.map((users) =>
        users.id === id ? {...users, completed} : users
    )
)
    }
    catch(err){
      if(err){
        console.log("updating error")
      }
    }
    }

    const filteredDetails=details.filter((users)=>{
      if(filter==="all"){
        return true
      }
     else if(filter==="pending"){
        return users.completed===0
      }
      else if(filter==="completed"){
        return users.completed===1
      }
      
    })

    const remove=async(id)=>{
      const res=await axios.delete(`http://localhost:5000/remove/${id}`)
      getUsers()
      console.log(res.data)
    }
    const totalTasks=details.length
    const completedTasks=details.filter((users)=>Boolean(users.completed)).length
    const pendingTasks=totalTasks-completedTasks

    const handleEdit=(users)=>{
      setTask(users.task)
      setCategory(users.category)
      setDate(users.duedate)
      setEditId(users.id)
    }
  return (

    <div className='dashboard'>
    <h1>Task Manager</h1>
      <div className='summary'>
        <div className='summary-card'>
          <h3>Total tasks</h3>
          <h2>{totalTasks}</h2>
        </div>
        <div className='summary-card'>
          <h3>Completed tasks</h3>
          <h2>{completedTasks}</h2>
        </div>
        <div className='summary-card'>
          <h3>Pending tasks</h3>
          <h2>{pendingTasks}</h2>
        </div>
      </div>
       
      <form onSubmit={handleSubmit}>
      <input placeholder='enter your task' onChange={(e)=>setTask(e.target.value)} value={task}></input>
      <select name='category' onChange={(e)=>setCategory(e.target.value)} value={category}>
        <option value="">--select category--</option>
        <option value="personal">personal</option>
        <option value="work">work</option>
        
      </select>

      <input type='date'  onChange={(e)=>setDate(e.target.value)} value={date}></input>
     <button type='submit'>{editId===null?"Add Task":"Update Task"}</button>
    </form>
    <button onClick={()=>setFilter("all")}>all</button>
        <button onClick={()=>setFilter("pending")}>pending</button>
            <button onClick={()=>setFilter("completed")}>completed</button>


    <ol>
    {filteredDetails.map((users)=>(
     <li key={users.id}>
      <p>{users.task}</p>
      <p>{users.category}</p>
       <p>due date:{users.duedate}</p>
       <label>
    <input
    type="checkbox"
    checked={Boolean(users.completed)}
    onChange={(e) => {
        console.log(e.target.checked)
        updateCompleted(users.id, e.target.checked)
    }}
/>completed
       </label>
       <button style={{marginLeft:"20px"}} onClick={()=>remove(users.id)}>delete</button>
       <button style={{marginLeft:"15px"}} onClick={()=>handleEdit(users)}>edit</button>
      </li>
    ))}
    </ol>
    </div>
  )
}

export default Home
