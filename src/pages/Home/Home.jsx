
import { useEffect, useState } from 'react';
import Header from '../../components/Header/Header';
import TaskCard from '../../components/TaskCard/TaskCard';
import styles from './Home.module.css';

const initialTasks = [
  {
    id: 1,
    title: 'Complete React laboratory',
    subject: 'Web Technologies',
    deadline: '2026-12-18',
    completed: false,
  },
  {
    id: 2,
    title: 'Prepare database assignment',
    subject: 'Databases',
    deadline: '2026-12-20',
    completed: false,
  },
  {
    id: 3,
    title: 'Review lecture notes',
    subject: 'Neural Networks',
    deadline: '2026-12-22',
    completed: false,
  },
  {
    id: 4,
    title: 'Submit previous homework',
    subject: 'English',
    deadline: '2026-12-10',
    completed: true,
  },
];

function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem('studyhub-tasks');

    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);

      if (Array.isArray(parsedTasks)) {
        return parsedTasks;
      }
    }

    return initialTasks;
  } catch {
    return initialTasks;
  }
}

function formatDeadline(deadline) {
  if (!deadline) {
    return 'No deadline';
  }

  const date = new Date(`${deadline}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return deadline;
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getDeadlineStatus(deadline) {
  if (!deadline) {
    return null;
  }

  const date = new Date(`${deadline}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const difference = Math.round(
    (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (difference < 0) {
    return { label: 'Overdue', className: 'overdue' };
  }

  if (difference === 0) {
    return { label: 'Due today', className: 'today' };
  }

  if (difference <= 3) {
    return { label: 'Coming soon', className: 'soon' };
  }

  return { label: 'Upcoming', className: 'upcoming' };
}

function Home() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [newTask, setNewTask] = useState('');
  const [newTaskSubject, setNewTaskSubject] = useState('');
  const [newTaskDeadline, setNewTaskDeadline] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem('studyhub-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const activeTasks = tasks
    .filter((task) => !task.completed)
    .sort((a, b) => {
      const dateA = new Date(`${a.deadline}T00:00:00`).getTime();
      const dateB = new Date(`${b.deadline}T00:00:00`).getTime();

      const validDateA = Number.isNaN(dateA) ? Infinity : dateA;
      const validDateB = Number.isNaN(dateB) ? Infinity : dateB;

      return validDateA - validDateB;
    });

  const completedTasks = tasks.filter((task) => task.completed);

  function handleAddTask(event) {
    event.preventDefault();

    const title = newTask.trim();
    const subject = newTaskSubject.trim();

    if (!title || !subject || !newTaskDeadline) {
      return;
    }

    const task = {
      id: Date.now(),
      title,
      subject,
      deadline: newTaskDeadline,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, task]);
    setNewTask('');
    setNewTaskSubject('');
    setNewTaskDeadline('');
    setShowForm(false);
  }

  function handleCompleteTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task,
      ),
    );
  }

  function handleDeleteTask(id) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Header />

        <main>
          <section className={styles.hero}>
            <div className={styles['hero-content']}>
              <div className={styles['welcome-label']}>
                <span>✦</span>
                YOUR PERSONAL STUDY PLANNER
              </div>

              <h1>
                Make today
                <br />
                <span>count!</span>
              </h1>

              <p className={styles.description}>
                A little progress every day adds up to big results.
                Organize your assignments and make studying easier.
              </p>

              <button
                className={styles['add-button']}
                type="button"
                onClick={() => setShowForm(!showForm)}
              >
                <span>＋</span>
                Add new task
              </button>
            </div>

            <div className={styles['hero-decoration']}>
              <div className={styles['sticker-note']}>
                <span className={styles['sticker-star']}>✦</span>
                <strong>Stay focused!</strong>
                <span>You've got this.</span>
                <div className={styles['sticker-line']}></div>
                <div className={styles['sticker-line-short']}></div>
              </div>

              <div className={styles.pencil}>✎</div>
              <div className={styles['decoration-circle']}></div>
              <div className={styles['decoration-sparkle']}>✧</div>
              <div className={styles['decoration-dots']}>⠿</div>
            </div>
          </section>

          {showForm && (
            <form
              className={styles['add-form']}
              onSubmit={handleAddTask}
            >
              <div className={styles['form-fields']}>
                <div className={styles['form-field']}>
                  <label htmlFor="task-title">Task title</label>
                  <input
                    id="task-title"
                    type="text"
                    placeholder="Write your new task..."
                    value={newTask}
                    onChange={(event) => setNewTask(event.target.value)}
                    required
                  />
                </div>

                <div className={styles['form-field']}>
                  <label htmlFor="task-subject">Subject</label>
                  <input
                    id="task-subject"
                    type="text"
                    placeholder="Enter subject..."
                    value={newTaskSubject}
                    onChange={(event) =>
                      setNewTaskSubject(event.target.value)
                    }
                    required
                  />
                </div>

                <div className={styles['form-field']}>
                  <label htmlFor="task-deadline">Deadline</label>
                  <input
                    id="task-deadline"
                    type="date"
                    value={newTaskDeadline}
                    onChange={(event) =>
                      setNewTaskDeadline(event.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <button
                className={styles['save-button']}
                type="submit"
              >
                Save task
              </button>
            </form>
          )}

          <section className={styles['section-heading']}>
            <div>
              <span className={styles['section-label']}>YOUR PROGRESS</span>
              <h2>Study overview</h2>
            </div>

            <span className={styles['overview-note']}>
              ✨ One step at a time
            </span>
          </section>

          <section className={styles.stats}>
            <div className={`${styles['stat-card']} ${styles['stat-blue']}`}>
              <div className={styles['stat-icon']}>📚</div>
              <span>Total tasks</span>
              <strong>{tasks.length}</strong>
              <small>All your assignments</small>
            </div>

            <div className={`${styles['stat-card']} ${styles['stat-yellow']}`}>
              <div className={styles['stat-icon']}>✏️</div>
              <span>In progress</span>
              <strong>{activeTasks.length}</strong>
              <small>Keep going!</small>
            </div>

            <div className={`${styles['stat-card']} ${styles['stat-green']}`}>
              <div className={styles['stat-icon']}>🌟</div>
              <span>Completed</span>
              <strong>{completedTasks.length}</strong>
              <small>Great work!</small>
            </div>
          </section>

          <section className={styles['section-heading']}>
            <div>
              <span className={styles['section-label']}>YOUR WORKSPACE</span>
              <h2>My study planner</h2>
            </div>
          </section>

          <section className={styles.dashboard}>
            <TaskCard
              title="My Tasks"
              count={activeTasks.length}
              variant="default"
              id="tasks"
            >
              {activeTasks.length === 0 ? (
                <p className={styles.empty}>
                  No active tasks. Time to relax!
                </p>
              ) : (
                activeTasks.map((task) => (
                  <div className={styles.task} key={task.id}>
                    <button
                      className={styles['check-button']}
                      type="button"
                      aria-label={`Complete ${task.title}`}
                      onClick={() => handleCompleteTask(task.id)}
                    >
                      <span></span>
                    </button>

                    <div className={styles['task-info']}>
                      <strong>{task.title}</strong>
                      <span>
                        {task.subject} · {formatDeadline(task.deadline)}
                      </span>
                    </div>

                    <button
                      className={styles['delete-button']}
                      type="button"
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </TaskCard>

            <TaskCard
              title="Upcoming Deadlines"
              count={activeTasks.length}
              variant="deadlines"
              id="deadlines"
            >
              {activeTasks.length === 0 ? (
                <p className={styles.empty}>
                  No upcoming deadlines.
                </p>
              ) : (
                activeTasks.map((task) => {
                  const status = getDeadlineStatus(task.deadline);

                  return (
                    <div className={styles.deadline} key={task.id}>
                      <div className={styles['calendar-icon']}>
                        <span>▦</span>
                      </div>

                      <div className={styles['deadline-info']}>
                        <strong>{task.title}</strong>
                        <span>{task.subject}</span>
                      </div>

                      <div className={styles['deadline-date']}>
                        <span
                          className={`${styles['deadline-status']} ${
                            styles[status?.className || 'upcoming']
                          }`}
                        >
                          {status?.label || 'Upcoming'}
                        </span>

                        <span className={styles.date}>
                          {formatDeadline(task.deadline)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </TaskCard>

            <TaskCard
              title="Completed Tasks"
              count={completedTasks.length}
              variant="completed"
            >
              {completedTasks.length === 0 ? (
                <p className={styles.empty}>
                  Your finished tasks will appear here.
                </p>
              ) : (
                completedTasks.map((task) => (
                  <div className={styles.task} key={task.id}>
                    <button
                      className={styles['completed-check']}
                      type="button"
                      aria-label={`Mark ${task.title} as active`}
                      onClick={() => handleCompleteTask(task.id)}
                    >
                      ✓
                    </button>

                    <div className={styles['task-info']}>
                      <strong className={styles['completed-title']}>
                        {task.title}
                      </strong>
                      <span>
                        {task.subject} · {formatDeadline(task.deadline)}
                      </span>
                    </div>

                    <button
                      className={styles['delete-button']}
                      type="button"
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </TaskCard>
          </section>

          <section className={styles['motivation-note']}>
            <span className={styles['motivation-icon']}>💡</span>
            <div>
              <strong>A little reminder</strong>
              <p>
                Don't forget to take breaks. You don't have to do
                everything at once!
              </p>
            </div>
            <span className={styles['motivation-star']}>✦</span>
          </section>
        </main>

        <footer className={styles.footer}>
          <span>StudyHub</span> — Made for curious minds.
          <span className={styles['footer-decoration']}>✿</span>
        </footer>
      </div>
    </div>
  );
}

export default Home;
