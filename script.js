const input=document.getElementById("input");
const AddBtn=document.getElementById("AddBtn");
const task_container=document.getElementById("task_container");

AddBtn.addEventListener("click",()=>{
    const toDoWrapper=document.createElement("div");
    const deleteButton=document.createElement("button");
    const task=document.createElement("p");

    toDoWrapper.classList.add("toDoContainer");
    deleteButton.classList.add("deleteButton");
    deleteButton.textContent="Delete";
    task.classList.add("task");
    task.textContent=input.value;
    toDoWrapper.append(task);
    toDoWrapper.append(deleteButton);
    task_container.prepend(toDoWrapper);
    input.value="";

    deleteButton.addEventListener("click",()=>{
        toDoWrapper.remove();
    })
});

