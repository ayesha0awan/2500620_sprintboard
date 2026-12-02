const SIMULATE_OFFLINE = false;
const KEY = 'sprint-board-tasks';
const STATUSES = ['todo', 'doing', 'done'];

const SEED = [
  { id: 1, title: 'Design the login page', description: 'Wireframe and colours', points: 3, status: 'done' },
  { id: 2, title: 'Build the product list', description: 'Grid with cards', points: 5, status: 'doing' },
  { id: 3, title: 'Connect cart to the API', description: 'POST and DELETE calls', points: 8, status: 'todo' },
  { id: 4, title: 'Write the README', description: 'Run steps and screenshots', points: 2, status: 'todo' },
];

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

function readDb() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return SEED.map((t) => ({ ...t }));
}

function writeDb(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    // ignore storage errors
  }
}

function validate(body, partial) {
  const errors = {};
  if (!partial || 'title' in body) {
    if (typeof body.title !== 'string' || body.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 letters';
    }
  }
  if (!partial || 'points' in body) {
    const p = Number(body.points);
    if (!Number.isInteger(p) || p < 1 || p > 13) {
      errors.points = 'Points must be a whole number from 1 to 13';
    }
  }
  if (!partial || 'status' in body) {
    if (!STATUSES.includes(body.status)) {
      errors.status = 'Status must be todo, doing or done';
    }
  }
  return errors;
}

function check(body, partial) {
  const errors = validate(body, partial);
  if (Object.keys(errors).length > 0) {
    throw new ApiError('Validation failed', 400, errors);
  }
}

function clean(body) {
  const out = {};
  if ('title' in body) out.title = String(body.title).trim();
  if ('description' in body) out.description = String(body.description || '');
  if ('points' in body) out.points = Number(body.points);
  if ('status' in body) out.status = body.status;
  return out;
}

function handle(method, id, body) {
  const tasks = readDb();
  if (method === 'GET' && id === null) return tasks;

  const index = tasks.findIndex((t) => t.id === id);
  if (method !== 'POST' && id !== null && index === -1) {
    throw new ApiError('Task not found', 404);
  }

  if (method === 'GET') return tasks[index];

  if (method === 'POST') {
    check(body, false);
    const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const task = { id: nextId, description: '', ...clean(body) };
    writeDb([...tasks, task]);
    return task;
  }

  if (method === 'PUT' || method === 'PATCH') {
    check(body, method === 'PATCH');
    const saved = { ...tasks[index], ...clean(body), id };
    tasks[index] = saved;
    writeDb(tasks);
    return saved;
  }

  if (method === 'DELETE') {
    writeDb(tasks.filter((t) => t.id !== id));
    return null;
  }
}

function request(method, id, body) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE_OFFLINE) {
        reject(new ApiError('Cannot reach the server. Check your connection.', 0));
        return;
      }
      try {
        resolve(handle(method, id, body));
      } catch (e) {
        reject(e);
      }
    }, 300);
  });
}

export const tasksApi = {
  list: () => request('GET', null),
  get: (id) => request('GET', id),
  create: (task) => request('POST', null, task),
  update: (id, task) => request('PUT', id, task),
  patch: (id, changes) => request('PATCH', id, changes),
  remove: (id) => request('DELETE', id),
};