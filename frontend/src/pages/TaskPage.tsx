import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/taskApi";
import { Link } from "react-router-dom";

export default function TaskPage() {
  const [tasks, setTasks] = useState<any[]>([]);

  const load = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Tasks</h2>
      <Link to="/create">New Task</Link>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            {t.title} - {t.completed ? "Done" : "Pending"}
            <button onClick={()=>deleteTask(t.id).then(load)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}