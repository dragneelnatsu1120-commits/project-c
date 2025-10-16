const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const progressFill = document.getElementById('progress');

let tasks = [];

function updateProgress() {
    const total = tasks.length;
    if(total === 0) {
        progressFill.style.width = '0%';
        return;
    }
    const completed = tasks.filter(t => t.completed).length;
    const percent = Math.round((completed / total) * 100);
    progressFill.style.width = percent + '%';
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        if(task.completed) li.classList.add('completed');
        li.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
            updateProgress();
        });
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tasks.splice(index,1);
            renderTasks();
            updateProgress();
        });
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
    updateProgress();
}

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if(text) {
        tasks.push({text: text, completed: false});
        taskInput.value = '';
        renderTasks();
    }
});

taskInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') addTaskBtn.click();
});
