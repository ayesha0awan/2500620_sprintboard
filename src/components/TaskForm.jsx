import { useState, useRef } from 'react';
import { ApiError } from '../api/client.js';

export default function TaskForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function validate() {
    const err = {};
    if (form.title.trim().length < 3) err.title = 'Title must be at least 3 letters';
    const p = Number(form.points);
    if (!Number.isInteger(p) || p < 1 || p > 13) {
      err.points = 'Points must be a whole number from 1 to 13';
    }
    return err;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) {
      titleRef.current.focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit({ ...form, points: Number(form.points) });
    } catch (e2) {
      if (e2 instanceof ApiError) {
        setErrors(e2.errors);
        setMessage(e2.message);
      } else {
        setMessage('Something went wrong');
      }
      setSaving(false);
    }
  }

  return (
    <form className="box" onSubmit={handleSubmit} noValidate>
      {message && <div className="status error">{message}</div>}

      <label htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
        name="title"
        ref={titleRef}
        value={form.title}
        onChange={handleChange}
        className={errors.title ? 'bad' : ''}
      />
      {errors.title && <p className="err">{errors.title}</p>}

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        rows="3"
        value={form.description}
        onChange={handleChange}
      />

      <label htmlFor="points">Story points (1 to 13)</label>
      <input
        id="points"
        type="number"
        name="points"
        value={form.points}
        onChange={handleChange}
        className={errors.points ? 'bad' : ''}
      />
      {errors.points && <p className="err">{errors.points}</p>}

      <label htmlFor="status">Status</label>
      <select id="status" name="status" value={form.status} onChange={handleChange}>
        <option value="todo">To do</option>
        <option value="doing">Doing</option>
        <option value="done">Done</option>
      </select>

      <button className="btn" type="submit" disabled={saving} style={{ marginTop: 14 }}>
        {saving ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}