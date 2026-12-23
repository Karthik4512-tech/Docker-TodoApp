function addTask() {
    const input = document.getElementById("taskInput");

    if (!input.value.trim()) return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");

    span.textContent = input.value;

    span.onclick = function() {
        span.classList.toggle("completed");
    };

    button.textContent = "Delete";
    button.style.marginLeft = "15px";
    button.onclick = function() {
        li.remove();
    };

    li.append(span, button);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
