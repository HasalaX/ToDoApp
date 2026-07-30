import { useState, useEffect } from "react";
import axios from "axios";
import { MdOutlineDone, MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa";

function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState("");

  const getTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/todos", { description, completed: false });
      setDescription("");
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await axios.put(`http://localhost:5000/todos/${todo.todo_id}`, {
        completed: !todo.completed,
      });
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/todos/${id}`);
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(`http://localhost:5000/todos/${id}`, {
        description: editText,
      });
      setEditingTodo(null);
      setEditText("");
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <div className="bg-gray-50 rounded-2xl shadow-xl w-full max-w-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800">PERN TODO APP</h1>

        <form onSubmit={onSubmitForm} className="flex items-center gap-2 shadow-sm border p-2 rounded-lg mb-6">
          <input
            className="flex-1 outline-none px-3 py-2 text-gray-700 placeholder:gray-400"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What needs to be done?"
            required
          />
          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md font-medium cursor-pointer">
            Add Task
          </button>
        </form>

        <div className="flex flex-col gap-y-4">
          {todos.map((todo) => (
            <div key={todo.todo_id} className="pb-4">
              {editingTodo === todo.todo_id ? (
                <div>
                  <div className="flex items-center gap-x-3">
                    <input
                      className="flex-1 p-3 border border-gray-300 rounded-lg"
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                  </div>
                  <div>
                    <button
                      onClick={() => saveEdit(todo.todo_id)}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg mr-2 mt-2 hover:bg-green-600 duration-200"
                    >
                      <MdOutlineDone />
                    </button>
                    <button
                      onClick={() => setEditingTodo(null)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg mt-2 hover:bg-gray-600 duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-x-4">
                    <button
                      onClick={() => toggleComplete(todo)}
                      className={`h-6 w-6 border-2 rounded-full flex items-center justify-center shrink-0 ${
                        todo.completed
                          ? "bg-green-500 border-green-500 text-white"
                          : "border-gray-300 hover:border-blue-400"
                      }`}
                    >
                      {todo.completed && <MdOutlineDone size={16} />}
                    </button>
                    <span>{todo.description}</span>
                  </div>
                  <div className="flex gap-x-2">
                    <button
                      onClick={() => {
                        setEditingTodo(todo.todo_id);
                        setEditText(todo.description);
                      }}
                      className="p-2 text-blue-500 hover:text-blue-700 rounded-lg hover:bg-blue-50 duration-200"
                    >
                      <MdModeEditOutline />
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.todo_id)}
                      className="p-2 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 duration-200"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;