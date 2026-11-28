import { toggleToDo } from "./core.js";

const ProjectDisplay = document.createElement("div");
ProjectDisplay.className = "pDisplay";

function updateScreen(Projects) {
	Projects.forEach((element) => {
		const pTitle = document.createElement("h1");
		pTitle.textContent = element.name;
		const pDesc = document.createElement("h2");
		pDesc.textContent = element.desc;
		ProjectDisplay.appendChild(pTitle);
		ProjectDisplay.appendChild(pDesc);
		ProjectDisplay.appendChild(displayToDos(element.ToDos));

		const newToDo = document.createElement("button");
		newToDo.onclick = () => {
			document.querySelector(".newToDoForm").showModal();
		};
		ProjectDisplay.appendChild(newToDo);
	});
}

function displayToDos(list) {
	const listToDos = document.createElement("div");
	listToDos.id = "Project";
	list.forEach((element) => {
		const ToDo = document.createElement("div");
		const title = document.createElement("h1");
		const desc = document.createElement("p");
		const checkBox = document.createElement("INPUT");
		checkBox.setAttribute("type", "checkbox");
		title.textContent = element.title;
		desc.textContent = element.desc;
		checkBox.checked = false;
		checkBox.onchange = () => toggleToDo(element.id);
		ToDo.appendChild(title);
		ToDo.appendChild(desc);
		ToDo.appendChild(checkBox);
		listToDos.appendChild(ToDo);
	});
	return listToDos;
}

export { ProjectDisplay, updateScreen };
