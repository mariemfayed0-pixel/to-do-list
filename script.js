 function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value;
  if (text === "") return;

  let li = document.createElement("li");
  li.innerHTML = `<span onclick="this.parentElement.classList.toggle('done')">${text}</span> <span onclick="this.parentElement.remove()">❌</span>`;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}