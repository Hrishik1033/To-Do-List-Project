import { useState } from 'react'
import './ToDo.css'

function ToDo() {

  let [todoList,setToDoList] = useState([])

  function saveToDoList(event){

    let task_inp = event.target.task.value;

    if(!todoList.includes(task_inp)) {
      let finalToDoList = [...todoList,task_inp]
      setToDoList(finalToDoList)
    }
    else{
      alert("Task already exists...")
    }
    //alert(task_inp+" entered")
    event.preventDefault();
  }

  let list_tasks = todoList.map((value,index)=>{
    return (
      <TaskComponent task={value} key={index} indexNumber = {index} 
      todoList={todoList} setToDoList={setToDoList}/>
    )
  })

  return (
    <>
      <h1 className='title'>To-Do List</h1>
      <form className='takeTask' onSubmit={saveToDoList}>
        <input type = "text" placeholder='Enter task...' className='text_inp' name = "task"></input>
        <button className='button_inp'>Add Task</button>
      </form>
      <div>
        {list_tasks}
      </div>

      
    </>
  )
}

function TaskComponent({task,indexNumber,todoList,setToDoList}) {
let [status,setStatus] = useState(false)

  function deleteTask() {
    let finalList = todoList.filter((value,index)=>index!=indexNumber)
    setToDoList(finalList)
  }

  function doneTask() {
    setStatus(!status)
  }

  return(
    <>
    <div className={(status)?'complete_task':'task_component'}>
      <h3 className='task_name'>{indexNumber+1}{")"} {task}</h3>
      <button onClick={deleteTask} className='delete_task'>Delete</button>
      
      <button onClick={doneTask} className='done_task'>Done</button>
    </div>
    </>
  )
}

export default ToDo