import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Notifier } from '../activityNotifier';

export function Dashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Jennifer';

  // State for tasks and daily quotes from the backend
  const [tasks, setTasks] = useState([]);
  const [quote, setQuote] = useState({ quote: "Focus on being productive instead of busy.", author: "Tim Ferriss" });

  // State for mood tracking
  const [mood, setMood] = useState(localStorage.getItem('mindwall_mood') || 'Not Set');

  // State for live WebSocket friend activity
  const [friendEvents, setFriendEvents] = useState([]);

  // Listen for incoming WebSocket events
  useEffect(() => {
    function handleFriendEvent(event) {
      let message = `${event.from} updated their activity.`;
      if (event.type === 'taskCompleted') {
        message = `${event.from} completed "${event.value.task}".`;
      } else if (event.type === 'taskAdded') {
        message = `${event.from} added task "${event.value.task}".`;
      } else if (event.type === 'moodUpdated') {
        message = `${event.from} set their mood to ${event.value.mood}.`;
      } else if (event.type === 'focusCompleted') {
        message = `${event.from} finished a ${event.value.durationMinutes}-minute focus session!`;
      } else if (event.type === 'friendActivity') {
        message = `${event.from} shared activity for ${event.value.friend}: "${event.value.activity}".`;
      }

      setFriendEvents((prev) => [message, ...prev.slice(0, 4)]);
    }

    Notifier.addHandler(handleFriendEvent);
    return () => Notifier.removeHandler(handleFriendEvent);
  }, []);

  // Fetch tasks and quote from backend when the dashboard loads
  useEffect(() => {
    fetch('/api/tasks')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch tasks');
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch((err) => {
        console.error('Error fetching tasks:', err);
        setTasks([
          { id: 1, text: 'Finish CS260 assignment', completed: false },
          { id: 2, text: 'Read a chapter of the textbook', completed: false }
        ]);
      });

    fetch('/api/quote')
      .then((res) => res.json())
      .then((data) => setQuote(data))
      .catch((err) => console.error('Error fetching quote:', err));
  }, []);

  async function toggleTask(id) {
    const taskToToggle = tasks.find(task => (task.id || task._id) === id);
    if (!taskToToggle) return;

    const updatedCompleted = !taskToToggle.completed;

    // Update local state immediately for instant feedback
    setTasks(tasks.map(task =>
      (task.id || task._id) === id ? { ...task, completed: updatedCompleted } : task
    ));

    // Broadcast task completion over WebSocket
    if (updatedCompleted) {
      Notifier.broadcastEvent(userName, 'taskCompleted', {
        task: taskToToggle.name || taskToToggle.text,
      });
    }

    // Sync with the backend
    try {
      const response = await fetch(`/api/task/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...taskToToggle, completed: updatedCompleted })
      });

      if (response.ok) {
        const serverTasks = await response.json();
        setTasks(serverTasks);
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  }

  function handleMoodChange(selectedMood) {
    setMood(selectedMood);
    localStorage.setItem('mindwall_mood', selectedMood);
    Notifier.broadcastEvent(userName, 'moodUpdated', { mood: selectedMood });
  }

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div style={{ display: 'flex', flex: 1, width: '100%' }}>
      <main style={{ flex: 2 }}>
        {/* Greeting Banner */}
        <section id="greeting" className="mb-4">
          <h1>Welcome, {userName}!</h1>
          <p className="text-muted">Let's find the best task for your energy and time right now.</p>
        </section>

        {/* Daily Quote (Fetched from backend/third-party API) */}
        <section id="quote-container" className="card p-3 mb-4 shadow-sm bg-light">
          <h3>Daily Quote</h3>
          <p className="mb-0 font-italic">"{quote.quote}" — {quote.author}</p>
        </section>

        {/* Task List */}
        <section id="tasks" className="card p-3 mb-4 shadow-sm">
          <h2>Today's Tasks</h2>
          <ul className="list-unstyled mt-3">
            {Array.isArray(tasks) && tasks.map(task => {
              const taskId = task.id || task._id;
              return (
                <li key={taskId} className="mb-2">
                  <input
                    type="checkbox"
                    id={`task-${taskId}`}
                    checked={task.completed}
                    onChange={() => toggleTask(taskId)}
                    className="me-2"
                  />
                  <label htmlFor={`task-${taskId}`} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                    {task.name || task.text}
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="mt-3">
            <button onClick={() => navigate('/timer')} className="btn btn-primary">Start Task -&gt;</button>
          </div>
        </section>

        <footer>
          <hr />
          <p>Created by: Jennifer Wall</p>
          <a href="https://github.com/jennypgalvez/startup">GitHub Repository</a>
        </footer>
      </main>

      {/* Right Sidebar */}
      <aside style={{ flex: 1 }} className="d-flex flex-column gap-3">
        <section id="mood-tracker" className="card p-3 shadow-sm">
          <h3>How are you feeling today?</h3>
          <p className="text-muted">Current mood: <strong>{mood}</strong></p>
          <div className="d-flex gap-2">
            {['Low', 'Medium', 'High'].map((m) => (
              <button
                key={m}
                onClick={() => handleMoodChange(m)}
                className={`btn btn-sm ${mood === m ? 'btn-primary' : 'btn-outline-primary'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        <section id="progress-widget" className="card p-3 shadow-sm">
          <h3>Your progress</h3>
          <p className="mb-0">You have completed {completedCount} out of {tasks.length} tasks.</p>
        </section>

        <section id="friend-activity" className="card p-3 shadow-sm">
          <h3>Recent Activity of Friends</h3>
          {friendEvents.length === 0 ? (
            <p className="mb-0 text-muted">Listening for live friend activity...</p>
          ) : (
            friendEvents.map((activity, index) => (
              <p key={index} className={index === friendEvents.length - 1 ? 'mb-0' : 'mb-1'}>
                {activity}
              </p>
            ))
          )}
        </section>

        <section id="encouragement" className="card p-3 shadow-sm">
          <h3>Keep going!</h3>
          <p className="mb-0 text-muted">Progress isn't about doing everything, it's about doing what matters.</p>
        </section>
      </aside>
    </div>
  );
}