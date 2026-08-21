
import { useState } from "react"



export default function ToDoForm({addToDo}){

    const [newToDo,setNewToDo]= useState('');
    const handleKeyDown = (e) => {
        if(e.key === 'Enter'){
            handleSubmit(e);
        }
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        let toDo = {
            id:Math.random(),
            title:newToDo,
            completed:false
        }
        addToDo(toDo)
        setNewToDo('')
       
    }
    return (
        <form action="#">
          <input
            type="text"
            className="todo-input"
            onChange={(e)=>setNewToDo(e.target.value)}
            placeholder="What do you need to do?"
            value={newToDo}
            onKeyDown={handleKeyDown}
          />
        </form>
    )
}