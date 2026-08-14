import { useState } from "react";

function App() {
    const[todo,settodo]= useState('');
    const[status,setstatus]=useState('');
    const [show,setshow]=useState([]);
 
    function buttonHandler(){
      //fetch values 
      const newtodo={
        todo:todo,
        status:status
      }
      //show on UI 
      setshow([...show,newtodo]);
    }
  return (
  
    <>
   <h1>Create An Todo</h1>
     <input type="text" 
     placeholder="Add Todo" 
     value={todo}
     onChange={(e)=>settodo(e.target.value)}
     >
     </input>
     <input type="text"
      placeholder="status"
       value={status}
       onChange={(e)=>setstatus(e.target.value)}
       ></input>
     <button onClick={buttonHandler}>Add Todo</button>
     {/* //show all todos */}
     {show.map((item,id)=>(
      <div key={id}>
      <h1 >{item.todo}</h1>
      <p>{item.status}</p>
      </div>
     )
     )}
    </>
  )
}

export default App
