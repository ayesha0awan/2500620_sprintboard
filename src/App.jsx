import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import BoardPage from './pages/BoardPage.jsx';
import NewTaskPage from './pages/NewTaskPage.jsx';
import TaskPage from './pages/TaskPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="wrap">
        <Routes>
          <Route path="/" element={<BoardPage />} />
          <Route path="/new" element={<NewTaskPage />} />
          <Route path="/task/:id" element={<TaskPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  );
}