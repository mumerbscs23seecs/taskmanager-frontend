import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Syne', sans-serif;
    background: #0a0a0f;
    color: #e8e6f0;
    min-height: 100vh;
  }

  .bg-glow {
    position: fixed; top: -200px; left: 50%; transform: translateX(-50%);
    width: 600px; height: 400px;
    background: radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }

  .bg-glow-2 {
    position: fixed; bottom: -100px; right: -100px;
    width: 400px; height: 400px;
    background: radial-gradient(ellipse, rgba(20,184,166,0.08) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }

  .page {
    min-height: 100vh; padding: 2rem 1rem;
    position: relative; z-index: 1;
  }

  .container { max-width: 520px; margin: 0 auto; }

  /* LOGIN */
  .login-wrap {
    min-height: 100vh; display: flex;
    align-items: center; justify-content: center;
    animation: fadeUp 0.5s ease both;
  }

  .login-card {
    background: #13111f;
    border: 1px solid rgba(139,92,246,0.2);
    border-radius: 20px; padding: 2.5rem;
    width: 100%; max-width: 380px;
  }

  .logo { display: flex; align-items: center; gap: 10px; margin-bottom: 2rem; }

  .logo-dot {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, #8b5cf6, #14b8a6);
    border-radius: 8px;
  }

  .logo-text { font-size: 20px; font-weight: 700; letter-spacing: -0.5px; color: #f0eeff; }

  .login-title { font-size: 26px; font-weight: 700; color: #f0eeff; margin-bottom: 0.4rem; }
  .login-sub { font-size: 14px; color: #6b6880; margin-bottom: 2rem; }

  .field { margin-bottom: 1rem; }

  .field label {
    display: block; font-size: 12px; font-weight: 600;
    letter-spacing: 0.08em; color: #8b80a0;
    text-transform: uppercase; margin-bottom: 6px;
  }

  .field input {
    width: 100%; background: #0d0b18;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px; padding: 12px 14px;
    font-size: 15px; font-family: 'Syne', sans-serif;
    color: #e8e6f0; outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .field input:focus {
    border-color: rgba(139,92,246,0.5);
    box-shadow: 0 0 0 3px rgba(139,92,246,0.1);
  }

  .btn-primary {
    width: 100%; padding: 13px;
    background: linear-gradient(135deg, #8b5cf6, #7c3aed);
    border: none; border-radius: 10px;
    color: white; font-size: 15px; font-weight: 600;
    font-family: 'Syne', sans-serif; cursor: pointer;
    margin-top: 0.5rem; letter-spacing: 0.02em;
    transition: opacity 0.2s, transform 0.15s;
  }

  .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }

  /* APP */
  .header {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  margin-bottom: 2.5rem;
}

  .page-title { font-size: 38px; font-weight: 700; color: #f0eeff; letter-spacing: -0.5px; align-item:center; justify-content:center}
  .page-sub { font-size: 13px; color: #6b6880; margin-top: 2px; }

  .btn-logout {
    position: absolute;
    right: 0;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px; color: #8b80a0;
    font-size: 13px; font-family: 'Syne', sans-serif;
    padding: 8px 14px; cursor: pointer;
    transition: all 0.2s;
  }

  .btn-logout:hover { background: rgba(255,255,255,0.08); color: #e8e6f0; }

  .stats-row { display: flex; gap: 12px; margin-bottom: 1.5rem; animation: fadeUp 0.42s ease both; }

  .stat-pill {
    background: #13111f;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px; padding: 6px 14px;
    font-size: 12px; color: #6b6880;
    font-family: 'DM Mono', monospace;
  }

  .stat-pill span { color: #8b5cf6; font-weight: 500; }

  .add-row { display: flex; gap: 10px; margin-bottom: 1rem; animation: fadeUp 0.45s ease both; }

  .add-input {
    flex: 1; background: #13111f;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px; padding: 13px 16px;
    font-size: 15px; font-family: 'Syne', sans-serif;
    color: #e8e6f0; outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .add-input::placeholder { color: #4a4560; }

  .add-input:focus {
    border-color: rgba(139,92,246,0.4);
    box-shadow: 0 0 0 3px rgba(139,92,246,0.08);
  }

  .add-input.error-state {
    border-color: rgba(239,68,68,0.5);
    box-shadow: 0 0 0 3px rgba(239,68,68,0.1);
    animation: shake 0.35s ease;
  }

  .btn-add {
    background: linear-gradient(135deg, #8b5cf6, #7c3aed);
    border: none; border-radius: 12px;
    color: white; font-size: 22px;
    width: 48px; height: 48px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; transition: opacity 0.2s, transform 0.15s;
  }

  .btn-add:hover { opacity: 0.85; transform: scale(1.05); }
  .btn-add:active { transform: scale(0.97); }

  .error-msg {
    display: flex; align-items: center; gap: 8px;
    background: rgba(239,68,68,0.1);
    border: 1px solid rgba(239,68,68,0.2);
    border-radius: 8px; padding: 10px 14px;
    font-size: 13px; color: #f87171;
    margin-bottom: 1rem; animation: fadeUp 0.25s ease both;
  }

  .error-dot { width: 6px; height: 6px; background: #f87171; border-radius: 50%; flex-shrink: 0; }

  .loading-row { display: flex; align-items: center; gap: 10px; color: #6b6880; font-size: 14px; padding: 1rem 0; }

  .spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(139,92,246,0.2);
    border-top-color: #8b5cf6;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  .task-list { display: flex; flex-direction: column; gap: 8px; animation: fadeUp 0.5s ease both; }

  .task-item {
    background: #13111f;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 14px; padding: 14px 16px;
    display: flex; align-items: center; gap: 14px;
    transition: border-color 0.2s, background 0.2s, transform 0.15s;
    animation: slideIn 0.3s ease both;
    cursor: pointer; 
  }

  .task-item:hover { border-color: rgba(139,92,246,0.2); background: #161325; transform: translateX(2px); }
  .task-item.done { opacity: 0.5; }

  .checkbox {
    width: 20px; height: 20px; border-radius: 6px;
    border: 1.5px solid rgba(255,255,255,0.15);
    flex-shrink: 0; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; background: transparent;
  }

  .checkbox.checked {
    background: linear-gradient(135deg, #8b5cf6, #14b8a6);
    border-color: transparent;
  }

  .task-title { flex: 1; font-size: 15px; color: #d4d0e8; font-weight: 400; transition: color 0.2s; }
  .task-item.done .task-title { text-decoration: line-through; color: #4a4560; }

  .btn-delete {
    background: none; border: none; color: #4a4560;
    cursor: pointer; padding: 4px; border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    transition: color 0.2s, background 0.2s;
  }

  .btn-delete:hover { color: #f87171; background: rgba(239,68,68,0.1); }

  .empty-state { text-align: center; padding: 3rem 1rem; animation: fadeUp 0.5s ease both; }
  .empty-icon { font-size: 40px; margin-bottom: 1rem; opacity: 0.4; }
  .empty-title { font-size: 16px; font-weight: 600; color: #4a4560; margin-bottom: 4px; }
  .empty-sub { font-size: 13px; color: #2e2a40; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [taskError, setTaskError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  useEffect(() => {
    if (token) loadTasks(token);
  }, [token]);

  async function auth() {
  const endpoint = isRegister ? '/register' : '/login';

  try {
    const res = await fetch(`${API}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    // REGISTER FLOW
    if (isRegister) {
      if (!res.ok) {
        setLoginError(data.error || 'Registration failed');
        return;
      }

      // auto-login after register
      setIsRegister(false);

      const loginRes = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const loginData = await loginRes.json();

      if (loginData.token) {
        localStorage.setItem('token', loginData.token);
        setToken(loginData.token);
      } else {
        setLoginError('Registered but login failed');
      }

      return;
    }

    // LOGIN FLOW
    if (data.token) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
    } else {
      setLoginError(data.error || 'Auth failed');
    }

  } catch {
    setLoginError('Server error');
  }
}

  async function loadTasks(t) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/tasks`, {
        headers: { Authorization: `Bearer ${t || token}` }
      });
      if (!res.ok) throw new Error('Failed to load tasks');
      setTasks(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addTask() {
    if (!newTask.trim()) {
      setTaskError('Task title cannot be empty.');
      return;
    }
    setTaskError('');
    try {
      await fetch(`${API}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: newTask.trim() })
      });
      setNewTask('');
      loadTasks(token);
    } catch {
      setError('Failed to add task.');
    }
  }

  async function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
    try {
      await fetch(`${API}/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch {
      setError('Failed to delete task.');
    }
  }

  async function toggleTask(id) {
  try {
    const res = await fetch(`${API}/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const updated = await res.json();

    setTasks(prev =>
      prev.map(t => (t.id === id ? updated : t))
    );

  } catch {
    setError('Failed to update task.');
  }
}

  function logout() {
    localStorage.removeItem('token');
    setToken('');
    setTasks([]);
  }

  const done = tasks.filter(t => t.done).length;

  if (!token) return (
    <>
      <style>{styles}</style>
      <div className="bg-glow" />
      <div className="bg-glow-2" />
      <div className="login-wrap">
        <div className="login-card">
          <div className="logo">
            <div className="logo-dot" />
            <span className="logo-text">Taskflow</span>
          </div>
          <div className="login-title">Welcome back</div>
          <div className="login-sub">Sign in to manage your tasks</div>
          {loginError && <div className="error-msg"><div className="error-dot" />{loginError}</div>}
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && auth()} />
          </div>
          <button className="btn-primary" onClick={auth}>{isRegister ? 'Create account' : 'Sign in'} →
          </button>

          <p style={{ marginTop: 10, fontSize: 13, color: '#8b80a0' }}>
  {isRegister ? 'Already have an account?' : "Don't have an account?"}
  <span
    onClick={() => setIsRegister(!isRegister)}
    style={{ color: '#8b5cf6', cursor: 'pointer', marginLeft: 6 }}
  >
    {isRegister ? 'Login' : 'Register'}
  </span>
</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="bg-glow" />
      <div className="bg-glow-2" />
      <div className="page">
        <div className="container">
          <div className="header">
            <div>
              <div className="page-title">My Tasks</div>
              <div className="page-sub">Stay focused, get things done</div>
            </div>
            <button className="btn-logout" onClick={logout}>Sign out</button>
          </div>

          {tasks.length > 0 && (
            <div className="stats-row">
              <div className="stat-pill"><span>{tasks.length}</span> total</div>
              <div className="stat-pill"><span>{done}</span> done</div>
              <div className="stat-pill"><span>{tasks.length - done}</span> remaining</div>
            </div>
          )}

          <div className="add-row">
            <input
              className={`add-input${taskError ? ' error-state' : ''}`}
              placeholder="Add a new task..."
              value={newTask}
              onChange={e => { setNewTask(e.target.value); if (taskError && e.target.value.trim()) setTaskError(''); }}
              onKeyDown={e => e.key === 'Enter' && addTask()}
            />
            <button className="btn-add" onClick={addTask}>+</button>
          </div>

          {taskError && <div className="error-msg"><div className="error-dot" />{taskError}</div>}
          {error && <div className="error-msg"><div className="error-dot" />{error}</div>}

          {loading && (
            <div className="loading-row">
              <div className="spinner" />
              <span>Loading tasks...</span>
            </div>
          )}

          {!loading && tasks.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <div className="empty-title">No tasks yet</div>
              <div className="empty-sub">Add your first task above</div>
            </div>
          )}

          <div className="task-list">
            {tasks.map(t => (
              <div
  key={t.id}
  className={`task-item${t.done ? ' done' : ''}`}
  onClick={() => toggleTask(t.id)}
>
                <div className={`checkbox${t.done ? ' checked' : ''}`} onClick={() => toggleTask(t.id)}>
                  {t.done && (
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                      <path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="task-title">{t.title}</span>
                <button className="btn-delete" onClick={e => { e.stopPropagation(); deleteTask(t.id); }}>
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M3 3L12 12M12 3L3 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}