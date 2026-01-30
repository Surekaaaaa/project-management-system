import { useState } from "react";
import axios from "../api/axios";

export default function CreateUser() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const submit = async () => {
    await axios.post("/admin/create-user", {
      ...user,
      role: "user"
    });
    alert("User created successfully");
  };

  return (
    <div className="glass">
      <h2>Create New User</h2>

      <input placeholder="Name" onChange={e => setUser({ ...user, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setUser({ ...user, email: e.target.value })} />
      <input placeholder="Password" onChange={e => setUser({ ...user, password: e.target.value })} />

      <button onClick={submit}>Create User</button>
    </div>
  );
}
