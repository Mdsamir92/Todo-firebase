import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { db, auth } from "../firebase/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

function Home() {
  const [todos, setTodos] = useState([]);
  const [todoText, setTodoText] = useState("");
  const [editId, setEditId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);

        const todosCollection = collection(db, "todos");
        const q = query(todosCollection, where("uid", "==", user.uid));

        // Realtime listener
        const unsubscribeTodos = onSnapshot(q, (snapshot) => {
          setTodos(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        });

        return () => unsubscribeTodos();
      } else {
        setCurrentUser(null);
        setTodos([]);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!todoText || !currentUser) return;

    if (editId) {
      const todoDoc = doc(db, "todos", editId);
      await updateDoc(todoDoc, { text: todoText });
      setEditId(null);
    } else {
      await addDoc(collection(db, "todos"), {
        text: todoText,
        uid: currentUser.uid,
        completed: false,
        createdAt: new Date(),
      });
    }
    setTodoText("");
  };

  const handleDelete = async (id) => {
    const todoDoc = doc(db, "todos", id);
    await deleteDoc(todoDoc);
  };

  const handleEdit = (todo) => {
    setTodoText(todo.text);
    setEditId(todo.id);
  };

  const toggleComplete = async (todo) => {
    const todoDoc = doc(db, "todos", todo.id);
    await updateDoc(todoDoc, { completed: !todo.completed });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 shadow-lg rounded-xl">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        My Todo List
      </h1>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex mb-6">
        <input
          type="text"
          placeholder="Enter a new todo..."
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-500 text-white px-5 rounded-r-lg hover:bg-indigo-600 transition-colors"
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.length === 0 && (
          <p className="text-center text-gray-400">No todos yet. Add one!</p>
        )}
        {todos
          .sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds)
          .map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={todo.completed || false}
                  onChange={() => toggleComplete(todo)}
                  className="w-5 h-5 text-indigo-500 focus:ring-indigo-400 border-gray-300 rounded"
                />
                <span
                  className={`text-gray-800 font-medium ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEdit(todo)}
                  className="text-yellow-500 hover:text-yellow-600 font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="text-red-500 hover:text-red-600 font-semibold"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default Home;