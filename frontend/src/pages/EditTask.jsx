import axios from "../api/axios";

export default function EditTask({ task }) {
  const update = async (status) => {
    await axios.put(`/tasks/${task._id}`, { status });
    alert("Task updated");
  };

  return (
    <div className="glass">
      <h3>{task.title}</h3>

      <button onClick={() => update("Todo")}>Todo</button>
      <button onClick={() => update("In Progress")}>In Progress</button>
      <button onClick={() => update("Completed")}>Completed</button>
    </div>
  );
}
