import React, { useState } from 'react'
import './App.css';
import SignUp from './components/SignUp';

const TodoList = () => {  

  const todos = [
    {id: 1, text: "Learn JSX"},
    {id: 2, text: "Understand Props"},
    {id: 3, text: "Master state and events"}
  ]


  return (
    <div>
      <h2>React to-do list</h2>
      <ul>
        {todos.map((todo)=>
          <li key={todo.id}>{todo.text}</li>
        )}
      </ul>
    </div>
  )
}

 

function App() {
  const [name, setName] =useState(" ");
  return (
    <>
      <div>
          <SignUp/>
      </div>
    </>
  )
}

export default App
