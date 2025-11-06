// script.js
const inputbox = document.getElementById('inputbox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let editTodoElement = null; // holds <li> being edited (if any)

// Create an li element for a todo text
function createTodoElement(text) {
    const li = document.createElement('li');

    const p = document.createElement('p');
    p.textContent = text;
    li.appendChild(p);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Remove';
    deleteBtn.classList.add('btn', 'deleteBtn');
    li.appendChild(deleteBtn);

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.classList.add('btn', 'editBtn');
    li.appendChild(editBtn);

    return li;
}

// Add or finish editing a todo
const addToDo = () => {
    const text = inputbox.value.trim();
    if (text.length === 0) {
        alert('You must write something in your to do');
        return;
    }

    if (addBtn.value === 'Edit' && editTodoElement) {
        // update existing
        editTodoElement.querySelector('p').textContent = text;
        editTodoElement = null;
        addBtn.value = 'Add';
        inputbox.value = '';
        updateLocalTodos();
    } else {
        // create new
        const li = createTodoElement(text);
        todoList.appendChild(li);
        inputbox.value = '';
        saveLocalTodos(text);
    }
};

// Event handler for edit/remove buttons (event delegation)
const updateTodo = (e) => {
    const target = e.target;
    const li = target.closest('li');
    if (!li) return;

    if (target.classList.contains('deleteBtn')) {
        // remove from DOM and localStorage
        deletelocalTodos(li);
        li.remove();
    } else if (target.classList.contains('editBtn')) {
        // populate input for editing
        inputbox.value = li.querySelector('p').textContent;
        inputbox.focus();
        addBtn.value = 'Edit';
        editTodoElement = li;
    }
};

// Save one todo to localStorage
const saveLocalTodos = (todo) => {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
};

// Load todos from localStorage and render them
const getLocalTodos = () => {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => {
        const li = createTodoElement(todo);
        todoList.appendChild(li);
    });
};

// Delete a todo from localStorage (by matching text)
const deletelocalTodos = (todoElement) => {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    const todoText = todoElement.querySelector('p').textContent;
    const newTodos = todos.filter(t => t !== todoText);
    localStorage.setItem('todos', JSON.stringify(newTodos));
};

// Update localStorage to reflect current DOM (used after editing)
const updateLocalTodos = () => {
    const todos = [];
    document.querySelectorAll('#todoList li p').forEach(p => todos.push(p.textContent));
    localStorage.setItem('todos', JSON.stringify(todos));
};

// Allow Enter key to add
inputbox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addToDo();
});

// Event listeners
document.addEventListener('DOMContentLoaded', getLocalTodos);
addBtn.addEventListener('click', addToDo);
todoList.addEventListener('click', updateTodo);