const express=require("express");
const app=express();
//in memoery 
app.use(express.json());
let todo=[
    {
        "id":'1',
        "task":"Go to gym"
    },
       {
        "id":'2',
        "task":"Go to College",
    },
]
//get all todos 
app.get("/todos",(req,res)=>{
    res.json(todo);
});

//create todo 
app.post("/createTodo",(req,res)=>{
   //crete todo 
   //get todod from req
   const task=req.body.task;
   console.log("new Todo's task",task);
   const newTodo={
    id:todo.length+1,
    task:task,
   }
   console.log("new todo is-->",newTodo);
   //push into the todod 
    todo.push(newTodo);

    res.status(201).json("Todod created successfully");
})

app.listen(8000,()=>{
    console.log("Server running at 8000");
})