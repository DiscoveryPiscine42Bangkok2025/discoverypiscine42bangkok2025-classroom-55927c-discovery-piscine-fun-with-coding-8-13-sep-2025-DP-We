const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");
const COOKIE_NAME = "todo_list";

function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days*24*60*60*1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split('; ').map(c => c.split('='));
  for (const [cookieName, cookieValue] of cookies) {
    if (cookieName === name) return decodeURIComponent(cookieValue);
  }
  return null;
}

function saveList() {
  const tasks = Array.from(ftList.children).map(div => div.textContent);
  setCookie(COOKIE_NAME, JSON.stringify(tasks));
}

function loadList() {
  const saved = getCookie(COOKIE_NAME);
  if (saved) {
    try {
      const tasks = JSON.parse(saved);
      tasks.forEach(task => addTask(task, false));
    } catch(e) {
      console.error("Error loading tasks:", e);
    }
  }
}

function addTask(text, save = true) {
  const taskDiv = document.createElement("div");
  taskDiv.textContent = text;

  taskDiv.addEventListener("click", () => {
    const confirmDelete = confirm(`Delete task: "${text}"?`);
    if (confirmDelete) {
      ftList.removeChild(taskDiv);
      saveList();
    }
  });

  if (ftList.firstChild) {
    ftList.insertBefore(taskDiv, ftList.firstChild);
  } else {
    ftList.appendChild(taskDiv);
  }

  if (save) saveList();
}

newBtn.addEventListener("click", () => {
  const newTask = prompt("Enter new task:");
  if (newTask && newTask.trim() !== "") {
    addTask(newTask.trim());
  }
});

window.addEventListener("load", () => {
  loadList();
});