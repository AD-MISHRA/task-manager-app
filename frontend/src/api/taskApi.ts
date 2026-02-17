import axios from "axios";

const API = "http://localhost:8080/api/tasks";

export const getTasks = () => axios.get(API);
export const createTask = (task:any) => axios.post(API, task);
export const deleteTask = (id:number) => axios.delete(`${API}/${id}`);