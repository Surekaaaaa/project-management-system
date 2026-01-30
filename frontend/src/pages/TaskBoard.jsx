import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("/tasks").then(res => setTasks(res.data));
  }, []);

  const filter = status => tasks.filter(t => t.status === status);

  return (
    <div className="dashboard">
      <h2>Task Status Board</h2>

      <div className="task-grid">
        {["Todo", "In Progress", "Completed"].map(status => (
          <div key={status} className="glass">
            <h3>{status}</h3>
            {filter(status).map(task => (
              <div key={task._id} className="glass">
                <h4>{task.title}</h4>
                <p>{task.priority}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
