//  SELECT DOM ELEMENTS 
const taskInput   = document.getElementById('taskInput');
const addBtn      = document.getElementById('addBtn');
const taskList    = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
const emptyState  = document.getElementById('emptyState');
const emptyMsg    = document.getElementById('emptyMsg');
const clearBtn    = document.getElementById('clearBtn');
const filterTabs  = document.getElementById('filterTabs');


//  APP STATE 
// activeFilter: which tab is selected — 'all', 'active', or 'completed'
let activeFilter = 'all';

// tasks: master array of task objects, loaded from localStorage on start
// Each task looks like: { id, text, completed }
let tasks = loadFromStorage();


// INITIALISE 
// Render whatever tasks were saved from a previous session
render();


//  EVENT: ADD BUTTON CLICK 
addBtn.addEventListener('click', handleAdd);

//  EVENT: ENTER KEY IN INPUT 
taskInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') handleAdd();
});

//  EVENT: FILTER TAB CLICKS 
filterTabs.addEventListener('click', function(e) {
  const tab = e.target.closest('.tab');
  if (!tab) return;

  // Remove active class from all tabs, add to the clicked one
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  // Update the active filter and re-render
  activeFilter = tab.dataset.filter;
  render();
});

//  EVENT: CLEAR COMPLETED 
clearBtn.addEventListener('click', function() {
  // Keep only tasks that are NOT completed
  tasks = tasks.filter(t => !t.completed);
  saveToStorage();
  render();
});


//  FUNCTION: HANDLE ADD 
function handleAdd() {
  const text = taskInput.value.trim();

  // Don't add empty tasks
  if (!text) {
    // Shake the input to signal an error
    taskInput.classList.add('shake');
    taskInput.addEventListener('animationend', () => {
      taskInput.classList.remove('shake');
    }, { once: true });
    return;
  }

  // Build a new task object
  const newTask = {
    id:        Date.now(),    // unique ID using timestamp
    text:      text,
    completed: false,
  };

  // Add to the array, save, and re-render
  tasks.push(newTask);
  saveToStorage();

  // If we're on the "completed" filter, switch back to "all"
  // so the user can see the task they just added
  if (activeFilter === 'completed') {
    activeFilter = 'all';
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('active', t.dataset.filter === 'all');
    });
  }

  render();

  // Clear input and return focus
  taskInput.value = '';
  taskInput.focus();
}


//  FUNCTION: TOGGLE COMPLETE 
function toggleComplete(id) {
  // Find the task and flip its completed boolean
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;

  saveToStorage();
  render();
}


//  FUNCTION: DELETE A TASK 
function deleteTask(id) {
  // Find the <li> element for this task and animate it out first
  const li = taskList.querySelector(`[data-id="${id}"]`);

  if (li) {
    li.classList.add('removing');

    // Wait for the CSS animation to finish, then remove from array + re-render
    li.addEventListener('animationend', function() {
      tasks = tasks.filter(t => t.id !== id);
      saveToStorage();
      render();
    }, { once: true });
  }
}


//  FUNCTION: RENDER 
// Builds the visible task list based on the active filter
function render() {
  // Filter the tasks array based on the active tab
  let visible;
  if (activeFilter === 'active')    visible = tasks.filter(t => !t.completed);
  else if (activeFilter === 'completed') visible = tasks.filter(t => t.completed);
  else                               visible = tasks;   // 'all'

  // Clear the list and rebuild it
  taskList.innerHTML = '';

  if (visible.length === 0) {
    // Show the appropriate empty-state message
    emptyState.classList.remove('hidden');
    if (activeFilter === 'completed') emptyMsg.textContent = 'No completed tasks yet.';
    else if (activeFilter === 'active') emptyMsg.textContent = 'Nothing left to do!';
    else emptyMsg.textContent = 'No tasks yet. Add one above!';
  } else {
    emptyState.classList.add('hidden');

    // Build a <li> for each visible task
    visible.forEach(function(task) {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.dataset.id = task.id;   // store the id on the element for easy lookup

      // Unique id for linking checkbox to its label
      const checkId = `check-${task.id}`;

      li.innerHTML = `
        <input
          type="checkbox"
          class="check-input"
          id="${checkId}"
          ${task.completed ? 'checked' : ''}
        />
        <label class="check-label" for="${checkId}"></label>
        <span class="task-text ${task.completed ? 'done' : ''}">${escapeHTML(task.text)}</span>
        <button class="delete-btn" aria-label="Delete task">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      `;

      // Attach checkbox change event
      li.querySelector('.check-input').addEventListener('change', function() {
        toggleComplete(task.id);
      });

      // Attach delete button click event
      li.querySelector('.delete-btn').addEventListener('click', function() {
        deleteTask(task.id);
      });

      taskList.appendChild(li);
    });
  }

  updateCounter();
}


//  FUNCTION: UPDATE COUNTER 
// Updates the "N left" counter in the header
function updateCounter() {
  const remaining = tasks.filter(t => !t.completed).length;
  taskCounter.textContent = `${remaining} left`;
}


//  FUNCTION: ESCAPE HTML 
// Prevents XSS by converting special characters before inserting into innerHTML
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


//  LOCAL STORAGE: SAVE 
// Serialises the tasks array to a JSON string and saves it
function saveToStorage() {
  localStorage.setItem('taska-tasks', JSON.stringify(tasks));
}


// LOCAL STORAGE: LOAD
// Reads and parses tasks from localStorage; returns empty array if none found
function loadFromStorage() {
  try {
    const saved = localStorage.getItem('taska-tasks');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    // If parsing fails for any reason, start fresh
    return [];
  }
}
