
const todoForm = document.getElementById("todo-form");

const todos = [];

let isUpdating  = false;
let indexOfUpdatingTodo = -1;

const renderTodos = ()=>{
    const todoList = document.getElementById("todo-list");
    let tbodyInnerHTML = "";
    todos.forEach((todo, index)=>{
        tbodyInnerHTML += `
            <tr>
                <td>${todo.title}</td>
                <td>${todo.category}</td>
                <td>${todo.expiredAt}</td>
                <td>
                    <button for="${index}" class="edit-button">Edit</button>
                    <button for="${index}" class="delete-button">Delete</button>
                </td>
            </tr>
        `;
    });
    todoList.innerHTML = tbodyInnerHTML;
}


todoForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const title = document.getElementById("todo-input").value;
    const category = document.getElementById("category").value;
    const expiredAt = document.getElementById("expired_at").value;
    

    if(isUpdating){
        todos[indexOfUpdatingTodo].title = title;
        todos[indexOfUpdatingTodo].category = category;
        todos[indexOfUpdatingTodo].expiredAt = expiredAt;
        
        isUpdating = false;
        indexOfUpdatingTodo = -1;
        todoForm.querySelector("#add-button").textContent = "Add Todo";
    } else {
        todos.push({ title, category, expiredAt });
    }
    renderTodos();
    todoForm.reset();

    const deleteButtons = document.getElementsByClassName("delete-button");
    Array.from(deleteButtons).forEach((button)=>{
        button.addEventListener("click", function(){
            const indexOfRow = parseInt(button.getAttribute("for"));
            todos.splice(indexOfRow, 1);
            renderTodos();
        });
    });

    const editButtons = document.getElementsByClassName("edit-button");
    Array.from(editButtons).forEach((button)=>{
        button.addEventListener("click", function(){

            const indexOfRow = parseInt(button.getAttribute("for"));
            const todo = todos[indexOfRow];

            document.getElementById("todo-input").value = todo.title;
            document.getElementById("category").value = todo.category;
            document.getElementById("expired_at").value = todo.expiredAt;
            isUpdating = true;
            indexOfUpdatingTodo = indexOfRow;
            todoForm.querySelector("#add-button").textContent = "Update Todo";
            // renderTodos();

        });
    });
});


