const newBtn = document.getElementById("new-btn");
const listContainer = document.getElementById("ft_list");
const COOKIE_NAME = "ft_todo_list";

function getTodosFromCookie() {
    const cookies = document.cookie.split("; ");
    const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
    if (!target) {
        return [];
    }

    try {
        const rawValue = decodeURIComponent(target.substring(COOKIE_NAME.length + 1));
        const parsed = JSON.parse(rawValue);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
}

function getCurrentTodos() {
    return Array.from(listContainer.children).map((el) => el.textContent);
}

function createTodoElement(text) {
    const item = document.createElement("div");
    item.textContent = text;

    item.addEventListener("click", () => {
        const shouldRemove = confirm("Do you want to remove this to-do item?");
        if (shouldRemove) {
            item.remove();
            saveTodosToCookie(getCurrentTodos());
        }
    });

    return item;
}

function addTodoToTop(text) {
    const todoEl = createTodoElement(text);
    listContainer.prepend(todoEl);
}

newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input === null) {
        return;
    }

    const trimmed = input.trim();
    if (trimmed === "") {
        return;
    }

    addTodoToTop(trimmed);
    saveTodosToCookie(getCurrentTodos());
});

window.addEventListener("DOMContentLoaded", () => {
    const savedTodos = getTodosFromCookie();
    for (let i = savedTodos.length - 1; i >= 0; i -= 1) {
        addTodoToTop(savedTodos[i]);
    }
});
