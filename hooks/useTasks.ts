
"use client";

import { useState, useEffect } from "react";

// Task data type

type Task = {
  id: number;
  title: string;
};

export default function useTasks() {

  // 1. State variables

  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");

  // 2. READ - Get all tasks

  useEffect(() => {

    let ignore = false;

    async function getTasks() {
      try {

        const response = await fetch("/api/tasks", {
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Could not load tasks");
        }

        const data: Task[] = await response.json();

        if (!ignore) {
          setTasks(data);
        }

      } catch {
        if (!ignore) {
          setError("Could not load tasks");
        }
      } finally {
        if (!ignore) {
          setBusy(false);
        }
      }
    }

    getTasks();

    return () => {
      ignore = true;
    };

  }, []);

  // 3. CREATE and UPDATE

  async function saveTask() {

    if (title.trim() === "") {
      setError("Please enter an activity");
      return;
    }

    setBusy(true);
    setError("");

    try {

      const response = await fetch("/api/tasks", {

        method: editingId === null ? "POST" : "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          id: editingId,
          title: title.trim()
        })

      });

      if (!response.ok) {
        throw new Error("Could not save task");
      }

      const data: Task[] = await response.json();

      setTasks(data);
      setTitle("");
      setEditingId(null);

    } catch {
      setError("Could not save task");
    } finally {
      setBusy(false);
    }
  }

  // 4. Select task for editing

  function editTask(task: Task) {

    setTitle(task.title);
    setEditingId(task.id);
    setError("");

  }

  // 5. Cancel editing

  function cancelEdit() {

    setTitle("");
    setEditingId(null);
    setError("");

  }

  // 6. DELETE - Remove a task

  async function deleteTask(id: number) {

    setBusy(true);
    setError("");

    try {

      const response = await fetch(
        `/api/tasks?id=${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Could not delete task");
      }

      const data: Task[] = await response.json();

      setTasks(data);

      if (editingId === id) {
        cancelEdit();
      }

    } catch {
      setError("Could not delete task");
    } finally {
      setBusy(false);
    }
  }

  // 7. Return state and functions

  return {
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
  };
}
