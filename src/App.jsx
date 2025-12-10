import { useState } from "react";
import Task1 from "./task1/Task1";
import Task2 from "./task2/Task2";
import Task3 from "./task3/Task3";

function App() {
  const [task, setTask] = useState("first");

  return (
    <>
      <div className="btnCont">
        <button
          className={task === "first" ? "active" : ""}
          onClick={() => setTask("first")}
        >
          1
        </button>
        <button
          className={task === "second" ? "active" : ""}
          onClick={() => setTask("second")}
        >
          2
        </button>
        <button
          className={task === "third" ? "active" : ""}
          onClick={() => setTask("third")}
        >
          3
        </button>
      </div>
      {task === "first" && <Task1 />}
      {task === "second" && <Task2 />}
      {task === "third" && <Task3 />}
    </>
  );
}

export default App;
