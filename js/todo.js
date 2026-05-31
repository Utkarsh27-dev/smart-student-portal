const taskInput =
document.getElementById("taskInput");

const taskList =
document.getElementById("taskList");

const taskCount =
document.getElementById("taskCount");

const completedCount =
document.getElementById("completedCount");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

/* LOAD TASKS */

function loadTasks(){

  taskList.innerHTML = "";

  let completed = 0;

  tasks.forEach((task,index)=>{

    const li =
    document.createElement("li");

    li.classList.add("task-item");

    if(task.completed){

      completed++;

      li.classList.add("completed");

    }

    li.innerHTML = `

    <div class="task-left">

      <div class="priority ${task.priority}">
      </div>

      <span>${task.text}</span>

    </div>

    <div class="task-actions">

      <button onclick="completeTask(${index})">

        <i class="fa-solid fa-check"></i>

      </button>

      <button onclick="deleteTask(${index})">

        <i class="fa-solid fa-trash"></i>

      </button>

    </div>

    `;

    taskList.appendChild(li);

  });

  taskCount.innerText =
  tasks.length;

  completedCount.innerText =
  completed;

  updateStats();

}

/* ADD TASK */

function addTask(){

  if(taskInput.value === "") return;

  const priority =
  document.getElementById("priority").value;

  tasks.push({

    text:taskInput.value,

    priority:priority.toLowerCase(),

    completed:false

  });

  saveTasks();

  loadTasks();

  taskInput.value = "";

}

/* COMPLETE TASK */

function completeTask(index){

  tasks[index].completed =
  !tasks[index].completed;

  saveTasks();

  loadTasks();

}

/* DELETE TASK */

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  loadTasks();

}

/* SAVE TASKS */

function saveTasks(){

  localStorage.setItem(

    "tasks",

    JSON.stringify(tasks)

  );

}

/* UPDATE STATS */

function updateStats(){

  const totalTasks =
  tasks.length;

  const completedTasks =
  tasks.filter(task => task.completed)
  .length;

  let productivity = 0;

  if(totalTasks > 0){

    productivity = Math.round(

      (completedTasks / totalTasks) * 100

    );

  }

  document.getElementById("productivityScore")
  .innerText = productivity + "%";

  document.getElementById("progressText")
  .innerText = productivity + "%";

}

/* INITIAL LOAD */

loadTasks();