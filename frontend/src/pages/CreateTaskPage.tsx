import { useState } from "react";
import { createTask } from "../api/taskApi";
import { useNavigate } from "react-router-dom";

export default function CreateTaskPage() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    await createTask({ title });
    navigate("/");
  };

  return (
    <div>
      <h2>Create Task</h2>
      <input value={title} onChange={e=>setTitle(e.target.value)} />
      <button onClick={submit}>Save</button>
    </div>
  );
}