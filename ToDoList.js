const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.querySelector(".task-list");

addBtn.addEventListener("click",() =>{
    let textVal = taskInput.value.trim();

    if(textVal === ""){
        alert("Please add some task ");
        return;
    }

    const list = document.createElement("li");
    list.textContent = textVal;

    taskList.appendChild(list);

    const divContainer = document.createElement("div");
    divContainer.classList.add("btn-container");

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-btn");
    removeBtn.textContent = "❌";

    const saveBtn = document.createElement("button");
    saveBtn.classList.add("save-btn");
    saveBtn.textContent ="✅️";

    divContainer.appendChild(removeBtn);
    divContainer.appendChild(saveBtn);

    taskInput.value ="";
});