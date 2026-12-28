import "./App.css";
import ToDolist from "./TodoList";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { TodoContext } from "./TodoContext/Todocontext";
function App() {
  const [Todos, setTodos] = useState([
    {
      id: uuidv4(),
      title: "homework",
      details: "do it befor denner",
      isComplet: true,
    },
  ]);
  return (
    <div
      style={{
        direction: "rtl",
        width: "100vw",
        height: "100vh",
        background: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TodoContext.Provider value={{ Todos, setTodos }}>
        <ToDolist />
      </TodoContext.Provider>
    </div>
  );
}
export default App;
