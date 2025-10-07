function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    
    if (taskInput.value.trim() !== '') {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        
        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(' ' + taskInput.value));
        taskList.appendChild(li);
        
        taskInput.value = '';
    }
}
