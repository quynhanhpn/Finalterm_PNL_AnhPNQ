import React, { useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Do coding challenges", active: true },
    { id: 2, title: "Do coding challenges", active: true },
    { id: 3, title: "Do coding challenges", active: false },
  ]);

  const [activeTab, setActiveTab] = useState("All");

  const [input, setInput] = useState("");

  const addTasks = tasks.filter((task) => {
    if (activeTab === "All") {
      return true;
    }
    if (activeTab === "Active") {
      return task.active === true;
    }
    if (activeTab === "Completed") {
      return task.active === false;
    }
  });

  const addTodo = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    const newTodo = {
      id: tasks.length + 1,
      title: input,
      active: true,
    };

    setTasks([...tasks, newTodo]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, active: !task.active } : task,
      ),
    );
  };

  // Xóa từng Task
  const deleteTodo = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Xóa tất cả Task đã completed
  const deleteAll = () => {
    setTasks(tasks.filter((task) => task.active === true));
  };

  return (
    <div className="h-100 w-80 items-center justify-between ">
      <h1 className="text-center">#todo</h1>

      <div className=" w-80 h-10 flex items-center justify-between px-4">
        {["All", "Active", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`w-1/3 border-b-2 pb-3 text-sm font-semibold transition ${
              activeTab === tab
                ? "border-blue-500 text-gray-800"
                : "border-transparent text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form action="" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Add details"
          className="border-1 rounded p-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-500 max-h-full p-1 h-full w-20 rounded-lg ml-3"
        >
          Add
        </button>
      </form>

      <div className="mt-5 space-y-4">
        {addTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={!task.active}
                onChange={() => toggleTodo(task.id)}
                className="h-4 w-4 cursor-pointer accent-blue-500"
              />

              <p
                className={`${
                  !task.active ? "line-through text-gray-800" : "text-gray-900"
                }`}
              >
                {task.title}
              </p>
            </div>

            {activeTab === "Completed" && (
              <button
                onClick={() => deleteTodo(task.id)}
                className="text-gray-400 hover:text-red-500 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>

      {activeTab === "Completed" && addTasks.length > 0 && (
        <div className="mt-8 flex justify-end">
          <button
            onClick={deleteAll}
            className="flex items-center gap-2 rounded bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="M19 6l-1 14H6L5 6" />
            </svg>
            Delete all
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
