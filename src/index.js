import "./style.css";
import { sideBar, reloadSideBar } from "./sideBar.js";
import { createProject, getAllProjects } from "./core.js";
import { ProjectDisplay, updateScreen } from "./ProjectDisplay.js";

const bg = document.getElementById("bg");
bg.appendChild(sideBar);

window.newProject = function () {
	const name = document.getElementById("NewProjectName");
	const desc = document.getElementById("NewProjectDesc");
	createProject(name.value, desc.value);
	reloadSideBar();
};

let def = createProject("default", "Your default project");
def.createToDo("Todo 1", "aaa");

reloadSideBar();

// storeProject(def);

// updateScreen(getAllProjects());

// console.log(localStorage.length);
// console.log("Projects : " + getAllProjects().toString());

// displayProjects(getAllProjects());

// bg.appendChild(leftBar);

bg.appendChild(ProjectDisplay);
updateScreen(getAllProjects());
