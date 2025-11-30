const box = document.querySelector(".box");
const input = document.querySelector(".input");
const task = document.querySelector("#task");
const btn = document.querySelector("#btn");
const res = document.querySelector(".res");

btn.addEventListener("click", addrow);

function addrow() {
    if (task.value === "") return; // avoid empty tasks

    const div = document.createElement("div");
    div.className = "item"; // for styling

    const text = document.createElement("span");
    text.innerText = task.value;

    const del = document.createElement("button");
    del.innerText = "-";

    del.addEventListener("click", () => {
        div.remove();
    });

    div.appendChild(text);
    div.appendChild(del);

    res.appendChild(div);

    task.value = ""; 
}
