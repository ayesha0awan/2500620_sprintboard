import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTasks } from '../context/TasksContext.jsx';
import Status from '../components/Status.jsx';
import TaskForm from '../components/TaskForm.jsx';

export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, loading, error, reload, updateTask, removeTask } = useTasks();

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  const task = tasks.find((t) => t.id === Number(id));
  if (!task) {
    return (
      <p>
        Task not found. <Link to="/">Back to the board</Link>
      </p>
    );
  }

  async function handleSubmit(data) {
    await updateTask(task.id, data);
    navigate('/');
  }

  async function handleDelete() {
    await removeTask(task.id);
    navigate('/');
  }

  return (
    <div>
      <h1>Edit task #{task.id}</h1>
      <TaskForm initial={task} onSubmit={handleSubmit} submitLabel="Save changes" />
      <p>
        <button className="btn danger" onClick={handleDelete}>
          Delete this task
        </button>
      </p>
    </div>
  );
}