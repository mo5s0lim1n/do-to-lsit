const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");


// Add Task
function addTask(){

  const taskText = taskInput.value.trim();

if(taskText === ""){

  // Add error effect
  taskInput.classList.add("error");

  // Remove effect after 500ms
  setTimeout(() => {

    taskInput.classList.remove("error");

  }, 500);

  return;
}

  const li = document.createElement("li");

  li.innerHTML = `
  
    <span>${taskText}</span>

    <div class="actions">

      <button class="edit-btn">
        Edit
      </button>

      <button class="complete-btn">
        Done
      </button>

      <button class="delete-btn">
        Delete
      </button>

    </div>
  `;

  
  // Buttons
  const editBtn = li.querySelector(".edit-btn");

  const completeBtn = li.querySelector(".complete-btn");

  const deleteBtn = li.querySelector(".delete-btn");

  const taskSpan = li.querySelector("span");


// Edit Task
editBtn.addEventListener("click", () => {

  // Create input
  const editInput = document.createElement("input");

  editInput.type = "text";

  editInput.value = taskSpan.textContent;

  editInput.classList.add("edit-input");


  // Replace span with input
  li.replaceChild(editInput, taskSpan);

  editInput.focus();


  // Save when press Enter
  editInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

      const newSpan = document.createElement("span");

      if(editInput.value.trim() === ""){

        newSpan.textContent = "Empty Task";

      }
      else{

        newSpan.textContent = editInput.value;

      }

      li.replaceChild(newSpan, editInput);

    }

  });

});

  // Complete Task
  completeBtn.addEventListener("click", () => {

    li.classList.toggle("completed");

  });


  // Delete Task
  deleteBtn.addEventListener("click", () => {

    li.remove();

    checkEmpty();

  });


  // Add task to list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";

  checkEmpty();
}


// Check if list is empty
function checkEmpty(){

  if(taskList.children.length === 0){

    emptyMessage.style.display = "block";

  }
  else{

    emptyMessage.style.display = "none";

  }

}


// Add by button
addBtn.addEventListener("click", addTask);


// Add by Enter
taskInput.addEventListener("keypress", function(e){

  if(e.key === "Enter"){

    addTask();

  }

});