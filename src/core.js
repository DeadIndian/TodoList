class ToDo {
	static counter = 0;
	static listToDos = [];
	constructor(title, desc) {
		this.id = ++ToDo.counter;
		this.title = title;
		this.desc = desc;
		this.isComplete = false;
		ToDo.listToDos.push(this);
	}
}

class Project {
	static list = [];
	constructor(name, desc) {
		this.name = name;
		this.desc = desc;
		this.todos = [];
		Project.list.push(this);
	}

	createToDo(title, desc, dueDate) {
		const newToDo = new ToDo(title, desc, dueDate);
		this.todos.push(newToDo);
		return newToDo.id;
	}

	removeToDo(id) {
		this.todos.forEach((element) => {
			if (element.id === id) {
				this.todos.splice(this.todos.indexOf(element), 1);
			}
		});
	}

	getToDos() {
		return this.todos;
	}
}

// Projects

function createProject(name, desc) {
	const newProject = new Project(name, desc);
	return newProject;
}

function getAllProjects() {
	let a = [];
	Project.list.forEach((element) => {
		let el = {
			name: element.name,
			desc: element.desc,
			ToDos: element.todos,
		};
		a.push(el);
	});
	return a;
}

function toggleToDo(id) {
	ToDo.listToDos.forEach((todo) => {
		if (todo.id == id) {
			todo.isComplete = !todo.isComplete;
		}
	});
}

export { getAllProjects, createProject, toggleToDo };

// todo
// flipStatus() {
// 	this.isComplete = !this.isComplete;
// }

// changeTitle(title) {
// 	this.title = title;
// }

// changeDesc(desc) {
// 	this.desc = desc;
// }

// setDueDate(dueDate) {
// 	this.dueDate = dueDate;
// }

// project

// storage
// function storeProject(project) {
// 	if (!localStorage.getItem("Projects")) {
// 		localStorage.setItem("Projects", JSON.stringify(Project.list));
// 	} else {
// 		let p = JSON.parse(localStorage.getItem("Projects"));
// 		let a = -1;
// 		p.forEach((element) => {
// 			if (element.id === project.id) {
// 				a = element;
// 			}
// 		});
// 		if (a === -1) {
// 			p.push(project);
// 		} else {
// 			p[p.indexOf(a)] = project;
// 			localStorage.setItem("Projects", JSON.stringify(Project.list));
// 		}
// 	}
// }
