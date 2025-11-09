const todoForm=document.querySelector("form")
const todoInput=document.querySelector(".form_input")
const todoTextarea=document.querySelector("textarea")
const todoSelect=document.querySelector("select")

const waitdiv=document.querySelector(".wait")
const donediv=document.querySelector(".done")

todoForm.addEventListener("submit",function(event){
event.preventDefault();

const todoName=todoInput.value;
const todoDescription=todoTextarea.value;
const todoStatus=todoSelect.value;
if(todoName&&todoDescription&&todoStatus){
    addTodoItem(todoName,todoDescription,todoStatus);
    todoForm.reset();
}
});

function addTodoItem(name,description,status){
    const newdiv=document.createElement('div');
    newdiv.classList.add('task')
    newdiv.innerHTML=structorNewTodo(name,description,status);
    waitdiv.appendChild(newdiv)
}

function structorNewTodo(name,description,status){
    return `<div class="task_info">
        <h2>Name:${name}</h2>
        <h3>Description:${description}</h3>
        <p>Direction:${status}</p>
    </div>
    <div class="task_btns">
        <button class="btn_done" onclick="toggleTaskStatus(this)">Status</button>
        <button class="btn_delete" onclick="deleteTask(this)">Remove</button>
    </div>`
}
function deleteTask(button)
{
    const selectedTask=button.parentElement.parentNode;
    selectedTask.remove();
}
function toggleTaskStatus(button)
{
    const selectedTask=button.parentElement.parentNode;
    const donebtn=selectedTask.querySelector(".btn_done");
    donebtn.remove();
    donediv.appendChild(selectedTask);
}