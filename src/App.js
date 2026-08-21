import './reset.css';
import './App.css';
import ToDoForm from './components/ToDoForm';
import ToDoList from './components/ToDoList';
import CheckAllRemaining from './components/CheckAllRemaining';
import FilterButtons from './components/FilterButtons';
import { ClearCompleted } from './components/ClearCompleted';
import { useCallback, useEffect, useState } from 'react';

function App() {
  const [todos,setToDos] = useState([]);
  const [filteredTodos, setFilterTodos] = useState([]);

  let url = 'http://localhost:3001/todos';
  
  useEffect(()=>{
    fetch(url)
    .then(res=>res.json())
    .then(data => {
      setToDos(data)
      setFilterTodos(data)})
  },[url])

  const filterToDo = useCallback((filter) => {
    switch (filter) {
      case 'All':
        setFilterTodos(todos)
        break;
      case 'Active':
        setFilterTodos(todos.filter(t=>!t.completed));
        break;
      case 'Completed':
      setFilterTodos(todos.filter(t=>t.completed));
      break;
      default:
        setFilterTodos(todos)
        break;
    }
  },[todos])

  const addToDo=(todo)=>{
    fetch(url,{
      method:'POST',
      headers:{
        "Content-Type": "application/json"
      },
      body:JSON.stringify(todo)
    })
    console.log(todo)
    setToDos(prev=>[...prev,todo]);
  }

  const deleteToDobyID = (toDoID)=>{
    fetch(`http://localhost:3001/todos/${toDoID}`,{
      method:'DELETE'
    })
    setToDos((prev)=>{
      return prev.filter((todo)=>{
        return todo.id !== toDoID
      })
    })
  }
  

  const updateToDo = (updateToDoData)=>{

    fetch(`http://localhost:3001/todos/${updateToDoData.id}`,{
      method:'PATCH',
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(updateToDoData)
    })
    console.log(updateToDoData)
    setToDos((prev)=>{
      return prev.map((toDo)=>{
        if(toDo.id === updateToDoData.id){
          return updateToDoData
        }
        return toDo
      })
    })
  }

  const checkAll = ()=>{
    todos.forEach((todo)=>{
      todo.completed = true;
      updateToDo(todo)
    })


    setToDos((prev)=>{
      return prev.map((prev)=>{
        return {...prev,completed:true}
      })
    })

  }
  const clearCompleted = () => {

    todos.forEach((todo)=>{
      if(todo.completed){
        return deleteToDobyID(todo.id)
      }
      
    })

      setToDos((prev)=>{
      return prev.filter((todo)=>{
        return !todo.completed
      })
    })

  }

  const countRemaining=todos.filter(t=>!t.completed).length
  return (
    <div className="todo-app-container">
      <div className="todo-app">
        <h2>Todo App</h2>
        <ToDoForm addToDo={addToDo}/>

        <ToDoList todos={filteredTodos} deleteToDobyID={deleteToDobyID} updateToDo={updateToDo} />
        
        <CheckAllRemaining countRemaining={countRemaining} checkAll={checkAll}/>
        
        <div className="other-buttons-container">
        <FilterButtons filterToDo={filterToDo}/>
        <ClearCompleted clearCompleted={clearCompleted} />
        </div>
      </div>
    </div>
  );
}

export default App;
