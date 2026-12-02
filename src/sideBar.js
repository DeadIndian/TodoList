import titleImg from "../assets/title.png";
import brush from "../assets/brush.png";
import addBtn from "../assets/addBtn.png";
import { getAllProjects } from "./core.js";

const sideBar = document.getElementById("sideBar");
let curProject;

const listProjects = document.createElement("div");
listProjects.id = "listProjects";
reloadSideBar();
sideBar.appendChild(listProjects);

const addProject = document.createElement("button");
addProject.className = "addProjectButton";
addProject.textContent = "Add Project";
addProject.onclick = () => {
	document.querySelector(".newProjectForm").showModal();
};
addProject.style.backgroundImage = `url("${addBtn}")`;

function highLight(a) {
	document.querySelectorAll(".projectButton").forEach((element) => {
		element.style.backgroundImage = "";
	});
	a.style.backgroundImage = `url("${brush}")`;
}

sideBar.appendChild(addProject);

function reloadSideBar() {
	listProjects.innerHTML = "";
	let i = 0;
	getAllProjects().forEach((element) => {
		const project = document.createElement("button");
		project.textContent = element.name;
		project.className = "projectButton";
		project.onclick = () => highLight(project);
		if (i === 0) {
			curProject = element;
			highLight(project);
			i++;
		}
		listProjects.appendChild(project);
	});
}

function getCurrentProject() {
	return curProject;
}

export { sideBar, reloadSideBar, getCurrentProject };
