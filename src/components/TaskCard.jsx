import { memo } from 'react';
import { Link } from 'react-router-dom';

const ORDER = ['todo', 'doing', 'done'];

function TaskCard({ task, onMove, onDelete }) {
  const index = ORDER.indexOf(task.status);
  return (
    <div className="task">
      <h3>
        <Link to={'/task/' + task.id}>{task.title}</Link>{' '}
        <span className="pts">{task.points}</span>
      </h3>
      <button
        className="btn ghost"
        disabled={index === 0}
        onClick={() => onMove(task.id, ORDER[index - 1])}
      >
        &lt; Back
      </button>
      <button
        className="btn"
        disabled={index === ORDER.length - 1}
        onClick={() => onMove(task.id, ORDER[index + 1])}
      >
        Next &gt;
      </button>
      <button className="btn danger" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default memo(TaskCard);