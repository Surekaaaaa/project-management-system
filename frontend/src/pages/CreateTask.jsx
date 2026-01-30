import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function CreateTask() {
  const [users, setUsers] = useState([]);
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Todo",
    priority: "Medium",
    assignedTo: ""
  });

  useEffect(() => {
    axios.get("/admin/users").then(res => setUsers(res.data));
  }, []);

  const submit = async () => {
    await axios.post("/tasks", task);
    alert("Task created");
  };

  return (
    <div className="glass">
      <h2>Create Task</h2>

      <input placeholder="Task Title" onChange={e => setTask({ ...task, title: e.target.value })} />
      <input placeholder="Description" onChange={e => setTask({ ...task, description: e.target.value })} />

      <select onChange={e => setTask({ ...task, status: e.target.value })}>
        <option>Todo</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select onChange={e => setTask({ ...task, priority: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select onChange={e => setTask({ ...task, assignedTo: e.target.value })}>
        <option>Select User</option>
        {users.map(u => (
          <option key={u._id} value={u._id}>{u.name}</option>
        ))}
      </select>

      <button onClick={submit}>Create Task</button>
    </div>
  );
}
