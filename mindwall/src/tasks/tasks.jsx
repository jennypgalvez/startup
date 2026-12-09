import React, { useState, useEffect } from 'react';
import { Notifier } from '../activityNotifier';

export function Tasks() {
  const userName = localStorage.getItem('userName') || 'Jennifer';

  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    fetch('/api/tasks')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch tasks');
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch((err) => {
        console.error('Error fetching tasks:', err);
        // Fallback default tasks if API fails
        setTasks([
          { id: 1, text: 'Finish CS260 assignment', completed: false },
          { id: 2, text: 'Read a chapter of the textbook', completed: false },
          { id: 3, text: 'Plan a project', completed: false },
        ]);
      });
  }, []);

  async function handleToggle(id) {
    const taskToToggle = tasks.find(task => (task._id || task.id) === id);
    if (!taskToToggle) return;

    const updatedCompleted = !taskToToggle.completed;
    
    setTasks(tasks.map(task =>
      (task._id || task.id) === id ? { ...task, completed: updatedCompleted } : task
    ));

    if (updatedCompleted) {
      Notifier.broadcastEvent(userName, 'taskCompleted', {
        task: taskToToggle.text || taskToToggle.name,
      });
    }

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

  async function handleAddTask(e) {
    e.preventDefault();
    const cleanText = inputText.trim();
    if (cleanText === '') return;

    try {
      const response = await fetch('/api/task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText })
      });

      if (response.ok) {
        const updatedTasks = await response.json();
        setTasks(updatedTasks);
        setInputText('');
        setShowInput(false);

        Notifier.broadcastEvent(userName, 'taskAdded', {
          task: cleanText,
        });
      } else {
        alert('Failed to add task. Please try again.');
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`/api/task/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        const serverTasks = await response.json();
        setTasks(serverTasks);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  }

  return (
    <>
      <main className="p-4">
        <section>
          <h2>Your Tasks</h2>
          <ul style={{ paddingLeft: '0' }}>
            {Array.isArray(tasks) && tasks.map(task => {
              const taskId = task._id || task.id;
              return (
                <li key={taskId} className="mb-2" style={{ listStyle: 'none' }}>
                  <div>
                    <input
                      type="checkbox"
                      id={`task-${taskId}`}
                      checked={task.completed}
                      onChange={() => handleToggle(taskId)}
                    />
                    <label
                      htmlFor={`task-${taskId}`}
                      style={{
                        marginLeft: '8px',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#6c757d' : 'inherit'
                      }}
                    >
                      {task.text || task.name}
                    </label>
                  </div>
                  <button
                    onClick={() => deleteTask(taskId)}
                    className="btn btn-danger btn-sm"
                    style={{ marginLeft: '8px' }}
                  >
                    Delete
                  </button>
                </li>
              );
            })}
          </ul>

          {showInput ? (
            <form onSubmit={handleAddTask} style={{ marginTop: '1rem' }}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter a new task..."
                className="form-control mb-2"
                style={{ maxWidth: '300px', display: 'inline-block', marginRight: '8px' }}
                autoFocus
              />
              <button type="submit" className="btn btn-success btn-sm">Save Task</button>
            </form>
          ) : (
            <button
              className="btn btn-primary"
              style={{ marginTop: '1rem' }}
              onClick={() => setShowInput(true)}
            >
              Add New Task
            </button>
          )}
        </section>

        <footer>
          <hr />
          <p>Created by: Jennifer Wall</p>
          <a href="https://github.com/jennypgalvez/startup">GitHub Repository</a>
        </footer>
      </main>
    </>
  );
}