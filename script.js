const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const aiBtn = document.getElementById('aiBtn');
const taskList = document.getElementById('taskList');

// 1. Load tasks from LocalStorage on startup
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
renderTasks();

// 2. Add Task Function
function addTask(text) {
    if (text.trim() === "") return;
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(newTask);
    saveAndRender();
    taskInput.value = "";
}

// 3. AI Suggestion Feature
async function getAISuggestion() {
    const userInput = taskInput.value;
    if (!userInput) return alert("Type something first (e.g., 'math')");

    aiBtn.innerText = "Thinking...";
    
    // SIMULATED AI LOGIC (Replace with actual fetch() to Gemini/OpenAI API)
    setTimeout(() => {
        const enhancedTask = `Study ${userInput} for 2 hours and complete practice problems`;
        taskInput.value = enhancedTask;
        aiBtn.innerText = "✨ Get AI Suggestion";
    }, 800);
}

// 4. Delete & Toggle Logic
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveAndRender();
}

// 5. Data Persistence & Rendering
function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleComplete(${task.id})">
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

// Event Listeners
addBtn.addEventListener('click', () => addTask(taskInput.value));
aiBtn.addEventListener('click', getAISuggestion);