import { useCallback, useMemo } from 'react';
import { useTasks } from '../context/TasksContext.jsx';
import Status from '../components/Status.jsx';
import Column from '../components/Column.jsx';

export default function BoardPage() {
  const { tasks, loading, error, actionError, reload, moveTask, removeTask } = useTasks();

  const handleMove = useCallback((id, status) => moveTask(id, status), [moveTask]);
  const handleDelete = useCallback((id) => removeTask(id), [removeTask]);

  const { total, done, percent } = useMemo(() => {
    const t = tasks.reduce((sum, x) => sum + x.points, 0);
    const d = tasks.filter((x) => x.status === 'done').reduce((sum, x) => sum + x.points, 0);
    return { total: t, done: d, percent: t === 0 ? 0 : Math.round((d / t) * 100) };
  }, [tasks]);

  return (
    <div>
      <h1>Sprint 1 board</h1>
      <p className="muted">
        {done} of {total} story points done ({percent}%)
      </p>
      <div className="bar">
        <div style={{ width: percent + '%' }} />
      </div>

      <Status loading={loading} error={error} onRetry={reload} />
      {actionError && <div className="status error">{actionError}</div>}

      <div className="board">
        <Column
          title="To do"
          tasks={tasks.filter((t) => t.status === 'todo')}
          onMove={handleMove}
          onDelete={handleDelete}
        />
        <Column
          title="Doing"
          tasks={tasks.filter((t) => t.status === 'doing')}
          onMove={handleMove}
          onDelete={handleDelete}
        />
        <Column
          title="Done"
          tasks={tasks.filter((t) => t.status === 'done')}
          onMove={handleMove}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}