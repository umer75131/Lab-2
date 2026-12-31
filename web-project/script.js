// React is loaded from a CDN in index.html, so no build step is needed.
const { useState, createElement: h } = React;

// Component 1: one task. It receives its data through props.
function TaskItem({ task, onToggle, onDelete }) {
    return h("li", null,
        h("label", { className: task.done ? "done" : "" },
            h("input", { type: "checkbox", checked: task.done, onChange: onToggle }),
            " ", task.title
        ),
        h("button", { onClick: onDelete }, "Delete")
    );
}

// Component 2: the application. It keeps the list and the input in state.
function App() {
    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([
        { id: 1, title: "Install VS Code, Node.js and Git", done: true },
        { id: 2, title: "Learn React components", done: false }
    ]);

    function addTask(event) {
        event.preventDefault();
        if (!title.trim()) return;               // ignore empty input
        setTasks([...tasks, { id: Date.now(), title: title.trim(), done: false }]);
        setTitle("");
    }

    const toggleTask = (id) =>
        setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
    const doneCount = tasks.filter((t) => t.done).length;

    return h("div", null,
        h("h1", null, "Study Task List"),
        h("form", { onSubmit: addTask },
            h("input", {
                value: title,
                placeholder: "New task",
                "aria-label": "New task",
                onChange: (event) => setTitle(event.target.value)
            }),
            h("button", { type: "submit" }, "Add")
        ),
        h("ul", null, tasks.map((task) => h(TaskItem, {
            key: task.id,
            task: task,
            onToggle: () => toggleTask(task.id),
            onDelete: () => deleteTask(task.id)
        }))),
        h("p", null, `Completed: ${doneCount} of ${tasks.length}`)
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
