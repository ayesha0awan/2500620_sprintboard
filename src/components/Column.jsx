import TaskCard from './TaskCard.jsx';

export default function Column({ title, tasks, onMove, onDelete }) {
  return (
    <div className="col">
      <h2>
        {title} ({tasks.length})
      </h2>
      {tasks.length === 0 && <p className="muted">Nothing here.</p>}
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onMove={onMove} onDelete={onDelete} />
      ))}
    </div>
  );
}