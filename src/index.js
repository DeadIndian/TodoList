import "./style.css";
import { sideBar, reloadSideBar, getCurrentProject } from "./sideBar.js";
import { createProject, getAllProjects } from "./core.js";
import { ProjectDisplay, updateScreen } from "./ProjectDisplay.js";

const bg = document.getElementById("bg");

let def = createProject("default", "Your default project");
def.createToDo("Todo 1", "aaa");

bg.appendChild(sideBar);

window.newProject = function () {
	const name = document.getElementById("NewProjectName");
	const desc = document.getElementById("NewProjectDesc");
	createProject(name.value, desc.value);
	reloadSideBar();
};

window.newToDo = function () {
	const ToDoName = document.getElementById("NewToDoName");
	const ToDoDesc = document.getElementById("NewToDoDesc");
	const ToDoCompleted = document.getElementById("NewToDoIsComplete");
	const proj = getCurrentProject();
	console.log(proj);
	proj.createToDo(ToDoName.value, ToDoDesc.value, ToDoCompleted.value);
	updateScreen(proj);
};

reloadSideBar();

// storeProject(def);

// updateScreen(getAllProjects());

// console.log(localStorage.length);
// console.log("Projects : " + getAllProjects().toString());

// displayProjects(getAllProjects());

// bg.appendChild(leftBar);

bg.appendChild(ProjectDisplay);
updateScreen(getCurrentProject());
