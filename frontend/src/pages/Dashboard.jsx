import { useCallback, useEffect, useState } from "react";
import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load tasks. Check the backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleCreateTask(task) {
    try {
      setSubmitting(true);
      setError("");
      const createdTask = await createTask(task);
      setTasks((current) => [createdTask, ...current]);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create task.");
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateTask(id, updatedTask) {
    try {
      setError("");
      const savedTask = await updateTask(id, updatedTask);

      setTasks((current) =>
        current.map((task) => task.id === id ? savedTask : task)
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task.");
    }
  }

  async function handleDeleteTask(id) {
    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {
      setError("");
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "in_progress"
  ).length;

  return (
    <main className="app-container">
      <Header />

      {error && (
        <div className="error-message" role="alert">
          {error}
          <button type="button" onClick={() => setError("")}>Dismiss</button>
        </div>
      )}

      <section className="summary-grid">
        <div className="summary-card">
          <span>Total Tasks</span>
          <strong>{totalTasks}</strong>
        </div>
        <div className="summary-card">
          <span>Pending</span>
          <strong>{pendingTasks}</strong>
        </div>
        <div className="summary-card">
          <span>In Progress</span>
          <strong>{inProgressTasks}</strong>
        </div>
        <div className="summary-card">
          <span>Completed</span>
          <strong>{completedTasks}</strong>
        </div>
      </section>

      <section className="dashboard-layout">
        <aside>
          <TaskForm
            onSubmit={handleCreateTask}
            submitting={submitting}
          />
        </aside>

        <section className="tasks-section">
          <div className="section-heading">
            <h2>Tasks</h2>
            <span>{totalTasks} total</span>
          </div>

          <TaskList
            tasks={tasks}
            loading={loading}
            onDelete={handleDeleteTask}
            onStatusChange={handleUpdateTask}
          />
        </section>
      </section>

      <footer className="footer">
        Enterprise Three-Tier Application | 2027 Project
      </footer>
    </main>
  );
}

export default Dashboard;