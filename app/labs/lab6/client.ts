import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/api/lab6`;

export const fetchConnection = async () => {
  const response = await axios.get(`${LAB6_API}/connection`);
  return response.data;
};

export const findTodos = async (completed?: boolean) => {
  const url = completed ? `${LAB6_API}/todos?completed=true` : `${LAB6_API}/todos`;
  const response = await axios.get(url);
  return response.data;
};

export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const response = await axios.post(`${LAB6_API}/todos`, todo);
  return response.data;
};

export const updateTodo = async (todo: { _id: string; completed: boolean }) => {
  const response = await axios.put(`${LAB6_API}/todos/${todo._id}`, todo);
  return response.data;
};

export const deleteTodo = async (id: string) => {
  const response = await axios.delete(`${LAB6_API}/todos/${id}`);
  return response.data;
};
