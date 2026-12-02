import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TasksContext.jsx';
import TaskForm from '../components/TaskForm.jsx';

const empty = { title: '', description: '', points: 3, status: 'todo' };

export default function NewTaskPage() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  async function handleSubmit(data) {
    await addTask(data);
    navigate('/');
  }

  return (
    <div>
      <h1>New task</h1>
      <TaskForm initial={empty} onSubmit={handleSubmit} submitLabel="Create task" />
    </div>
  );
}