$(function () {
    const $listContainer = $("#ft_list");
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
        return $listContainer
            .children("div")
            .map(function () {
                return $(this).text();
            })
            .get();
    }

    function createTodoElement(text) {
        const $item = $("<div></div>").text(text);

        $item.on("click", function () {
            const shouldRemove = confirm("Do you want to remove this to-do item?");
            if (shouldRemove) {
                $(this).remove();
                saveTodosToCookie(getCurrentTodos());
            }
        });

        return $item;
    }

    function addTodoToTop(text) {
        $listContainer.prepend(createTodoElement(text));
    }

    $("#new-btn").on("click", function () {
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

    const savedTodos = getTodosFromCookie();
    for (let i = savedTodos.length - 1; i >= 0; i -= 1) {
        addTodoToTop(savedTodos[i]);
    }
});
