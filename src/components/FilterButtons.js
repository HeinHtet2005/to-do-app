import { useEffect, useState } from "react";

export default function FilterButtons({filterToDo}) {

  const [filter,setFilter] = useState('All');
  useEffect(()=>{
    filterToDo(filter)
  },[filter,filterToDo])
  return (
          <div>
            <button className={`button filter-button ${filter === 'All'?"filter-button-active":" "}`}onClick={()=>setFilter('All')}>
              All
            </button>
            <button className={`button filter-button ${filter === 'Active'?"filter-button-active":" "}`} onClick={()=>setFilter('Active')}>Active</button>
            <button className={`button filter-button ${filter === 'Completed'?"filter-button-active":" "}`} onClick={()=>setFilter('Completed')}>Completed</button>
          </div>
  );
}
