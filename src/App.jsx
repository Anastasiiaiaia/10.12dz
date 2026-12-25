import React from "react";
import ColorChange from "./components/ColorChange";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div>
      <ColorChange  title="Choose a color"/>
      <TodoList  title="To do list"/>
    </div>
    );
}

export default App;