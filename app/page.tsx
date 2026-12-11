
"use client";

import useTasks from "../hooks/useTasks";

export default function Home() {

  // Get state and functions from custom hook

  const {
    title,
    setTitle,
    tasks,
    editingId,
    busy,
    error,
    saveTask,
    editTask,
    cancelEdit,
    deleteTask
  } = useTasks();

  return (
    <div className="max-w-2xl mx-auto">

      {/* Page heading */}

      <h1 className="text-3xl font-bold mb-2">
        My Activities
      </h1>

      <p className="text-gray-500 mb-6">
        Manage your daily activities.
      </p>

      {/* Activity input section */}

      <div className="bg-white p-5 rounded-lg shadow">

        <input
          type="text"
          aria-label="Activity title"
          placeholder="Enter your activity"
          className="border p-3 rounded-lg w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={busy}
        />

        {/* Add or Update button */}

        <button
          onClick={saveTask}
          disabled={busy}
          className="bg-blue-600 text-white p-3 rounded-lg mt-3 w-full hover:bg-blue-700 disabled:opacity-50"
        >
          {editingId === null ? "Add Task" : "Update Task"}
        </button>

        {/* Cancel button */}

        {editingId !== null && (
          <button
            onClick={cancelEdit}
            disabled={busy}
            className="bg-gray-500 text-white p-3 rounded-lg mt-2 w-full"
          >
            Cancel
          </button>
        )}

        {/* Error message */}

        {error && (
          <p role="alert" className="text-red-600 mt-3">
            {error}
          </p>
        )}

      </div>

      {/* Activity list heading */}

      <div className="flex justify-between items-center mt-6 mb-3">

        <h2 className="text-xl font-bold">
          Activity List
        </h2>

        <p className="text-gray-500">
          Total: {tasks.length}
        </p>

      </div>

      {/* Loading message */}

      {busy && (
        <p className="text-gray-500 mb-3">
          Processing...
        </p>
      )}

      {/* Empty activity list */}

      {!busy && !error && tasks.length === 0 && (
        <p className="text-gray-500 text-center">
          No activities available.
        </p>
      )}

      {/* Display activities */}

      {tasks.map((task) => (

        <div
          key={task.id}
          className="bg-white p-4 rounded-lg shadow mb-3 flex flex-wrap gap-3 justify-between items-center"
        >

          <p>{task.title}</p>

          <div className="flex gap-2">

            {/* Edit button */}

            <button
              onClick={() => editTask(task)}
              disabled={busy}
              className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50"
            >
              Edit
            </button>

            {/* Delete button */}

            <button
              onClick={() => deleteTask(task.id)}
              disabled={busy}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}
