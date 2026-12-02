import { toggleToDo } from "./core.js";

const ProjectDisplay = document.createElement("div");
ProjectDisplay.className = "pDisplay";

function updateScreen(Project) {
	ProjectDisplay.innerHTML = "";
	const pTitle = document.createElement("h1");
	pTitle.textContent = Project.name;
	const pDesc = document.createElement("h2");
	pDesc.textContent = Project.desc;

	console.log(Project);

	const newToDoBtn = document.createElement("button");
	newToDoBtn.textContent = "New ToDo";
	newToDoBtn.onclick = () => {
		document.querySelector(".newToDoForm").showModal();
	};

	ProjectDisplay.appendChild(pTitle);
	ProjectDisplay.appendChild(pDesc);
	ProjectDisplay.appendChild(displayToDos(Project.todos));
	ProjectDisplay.appendChild(newToDoBtn);
}

function displayToDos(list) {
	const listToDos = document.createElement("div");
	listToDos.id = "Project";
	list.forEach((element) => {
		const ToDo = document.createElement("div");
		ToDo.id = "ToDoLine";
		const title = document.createElement("h1");
		const desc = document.createElement("p");
		const checkBox = document.createElement("INPUT");
		checkBox.setAttribute("type", "checkbox");
		title.textContent = element.title;
		desc.textContent = element.desc;
		checkBox.checked = false;
		checkBox.onchange = () => toggleToDo(element.id);

		ToDo.appendChild(checkBox);
		ToDo.appendChild(title);
		ToDo.appendChild(desc);

		listToDos.appendChild(ToDo);
	});
	return listToDos;
}

export { ProjectDisplay, updateScreen };
