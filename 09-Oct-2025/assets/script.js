
const todoForm = document.getElementById("todo-form");
const shadow = document.querySelector(".shadow");
const noButtonOfModal = document.querySelector(".btn-no");

const todos = [];

let indexOfSelectedTodo = -1;

function renderTodos(){
    const todoList = document.querySelector("#todo-list");
    let tbodyInnerHTML = "";
    todos.forEach((todo, index)=>{
        tbodyInnerHTML += `
            <tr>
                <td>${todo.title}</td>
                <td>${todo.category}</td>
                <td>${todo.expiredAt}</td>
                <td>
                    <button for="${index}" class="edit-button" onclick='updateTodoClick(${index})'>Edit</button>
                    <button onclick="onDeleteButtonClick(${index})" for="${index}" class="delete-button">Delete</button>
                </td>
            </tr>
        `;
    });
    todoList.innerHTML = tbodyInnerHTML;
}


const toggleDeleteDialogeModal = ()=>{
    const deleteDialogueModal = document.querySelector(".confirmation-dialogue");
    if(deleteDialogueModal.classList.contains("none")){
        deleteDialogueModal.classList.remove("none");
    }else{
        deleteDialogueModal.classList.add("none");
    }
}


const addTodo = (title, category, expiredAt)=>{  
    todos.push({
        title: title,
        category: category,
        expiredAt: expiredAt
    })
}

const onDeleteButtonClick = (index)=>{
    indexOfSelectedTodo = index;
    toggleDeleteDialogeModal();
}

const updateTodo = (index, title, category, expiredAt)=>{
    todos[index].title = title;
    todos[index].category = category;
    todos[index].expiredAt = expiredAt;
}

const deleteTodo = ()=>{
    todos.splice(indexOfSelectedTodo, 1);
    toggleDeleteDialogeModal();
    renderTodos();
    indexOfSelectedTodo = -1;
}

const resetForm = ()=>{
    todoForm.reset();
    const submitButton = document.querySelector('button[type="submit"]');
    submitButton.textContent = "Submit";
}


shadow.addEventListener("click", ()=>{
    toggleDeleteDialogeModal();
})

noButtonOfModal.addEventListener("click", ()=>{
    toggleDeleteDialogeModal();
})

todoForm.addEventListener("submit",function(event) {
    event.preventDefault();

    const title = document.getElementById("todo-input").value;
    const category = document.getElementById("category").value;
    const expiredAt = document.getElementById("expired_at").value;   
     
    if(indexOfSelectedTodo>=0){
        updateTodo(indexOfSelectedTodo, title, category, expiredAt);
        indexOfSelectedTodo = -1;  

    }else{
        addTodo(title, category, expiredAt);
    }
    renderTodos();
    resetForm();

});
  const updateTodoClick = (index)=>{
   const todo = todos[index];
document.getElementById('todo-input').value=todo.title
document.getElementById('category').value=todo.category
document.getElementById('expired_at').value=todo.expiredAt

renderTodos();
indexOfSelectedTodo=index;
 
const submitBtn =document.querySelector("button [type ='submit']");
  
    const submitButton = document.querySelector('button[type="submit"]');
submitButton.textContent='Update';

  }




