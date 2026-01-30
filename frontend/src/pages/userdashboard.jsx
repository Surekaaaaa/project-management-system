import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function UserDashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("/tasks").then(res => setTasks(res.data));
  }, []);

  return (
    <div className="glass">
      <h2>My Assigned Tasks</h2>

      {tasks.map(task => (
        <div key={task._id} className="glass">
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
        </div>
      ))}
    </div>
  );
}
