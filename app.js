const STORAGE_KEY = 'activity-log-app-logs';
const logForm = document.getElementById('logForm');
const logList = document.getElementById('logList');
const refreshBtn = document.getElementById('refreshBtn');

const defaultLogs = [
  {
    id: Date.now(),
    title: 'System start',
    type: 'info',
    message: 'Application initialized successfully.',
    createdAt: new Date().toISOString(),
  },
  {
    id: Date.now() + 1,
    title: 'Deploy completed',
    type: 'success',
    message: 'Production deployment finished without errors.',
    createdAt: new Date(Date.now() - 60000).toISOString(),
  },
];

function loadLogs() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultLogs));
    return defaultLogs;
  }

  try {
    return JSON.parse(saved);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultLogs));
    return defaultLogs;
  }
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString();
}

function renderLogs(logs) {
  if (!logs.length) {
    logList.innerHTML = '<div class="card"><p>No activity logs yet.</p></div>';
    return;
  }

  logList.innerHTML = logs
    .slice()
    .reverse()
    .map(
      (log) => `
        <div class="log-item">
          <span class="type-badge ${log.type}">${log.type}</span>
          <div class="log-content">
            <h3>${log.title}</h3>
            <p>${log.message}</p>
            <div class="log-meta">${formatDate(log.createdAt)}</div>
          </div>
          <button class="delete-btn" data-id="${log.id}">Delete</button>
        </div>
      `
    )
    .join('');

  document.querySelectorAll('.delete-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id);
      const logs = loadLogs();
      const filtered = logs.filter((log) => log.id !== id);
      saveLogs(filtered);
      renderLogs(filtered);
    });
  });
}

logForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const type = document.getElementById('type').value;
  const message = document.getElementById('message').value.trim();

  if (!title || !message) return;

  const logs = loadLogs();
  logs.push({
    id: Date.now(),
    title,
    type,
    message,
    createdAt: new Date().toISOString(),
  });

  saveLogs(logs);
  logForm.reset();
  renderLogs(logs);
});

refreshBtn.addEventListener('click', () => {
  renderLogs(loadLogs());
});

renderLogs(loadLogs());
