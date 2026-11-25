import "./style.css";
import { sideBar, reloadSideBar } from "./sideBar.js";
import { createProject, getAllProjects } from "./core.js";
import { ProjectDisplay, updateScreen } from "./ProjectDisplay.js";

const bg = document.getElementById("bg");
bg.appendChild(sideBar);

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
