import { NavLink } from 'react-router-dom';
import { useTasks } from '../context/TasksContext.jsx';

const linkClass = ({ isActive }) => (isActive ? 'active' : '');

export default function Navbar() {
  const { tasks } = useTasks();
  return (
    <nav className="nav">
      <span className="brand">Sprint Board</span>
      <NavLink to="/" end className={linkClass}>
        Board ({tasks.length})
      </NavLink>
      <NavLink to="/new" className={linkClass}>
        New task
      </NavLink>
    </nav>
  );
}