function addTask() {

let input =
document.getElementById("taskInput");

let date =
document.getElementById("taskDate");

let list =
document.getElementById("taskList");

if (input.value === "") {

alert("Enter a task ✨");

return;

}

let li =
document.createElement("li");

li.innerHTML = `

<span class="task-content">

${input.value}

<br>

<small>

${date.value || "No date selected"}

</small>

</span>

<div class="task-buttons">

<button onclick="completeTask(this)">
✔
</button>

<button onclick="editTask(this)">
Edit
</button>

<button onclick="deleteTask(this)">
Delete
</button>

</div>

`;

list.appendChild(li);

/* auto open list */

list.classList.add("show");

document.getElementById(
"viewBtn"
).innerHTML =
"Hide Tasks ❌";

input.value = "";

date.value = "";

}



function completeTask(btn) {

btn
.parentElement
.parentElement
.classList
.toggle(
"completed"
);

}



function deleteTask(btn) {

btn
.parentElement
.parentElement
.remove();

let list =
document.getElementById(
"taskList"
);

if (
list.children.length === 0
) {

list.classList.remove(
"show"
);

document.getElementById(
"viewBtn"
).innerHTML =
"View Tasks 🧐";

}

}



function editTask(btn) {

let task =

btn
.parentElement
.previousElementSibling;

let currentTask =

task.childNodes[0]
.textContent
.trim();

let newTask =

prompt(
"Edit your task ✏",
currentTask
);

if (
newTask !== null &&
newTask !== ""
) {

task.childNodes[0]
.textContent =
newTask;

}

}



function toggleList() {

let list =

document.getElementById(
"taskList"
);

let btn =

document.getElementById(
"viewBtn"
);

list.classList.toggle(
"show"
);

if (

list.classList.contains(
"show"
)

) {

btn.innerHTML =
"Hide Tasks ❌";

}

else {

btn.innerHTML =
"View Tasks 🧐";

}

}