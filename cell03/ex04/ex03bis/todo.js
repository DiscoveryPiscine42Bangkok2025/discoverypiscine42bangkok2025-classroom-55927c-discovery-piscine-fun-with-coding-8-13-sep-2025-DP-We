$(document).ready(function () {
  const COOKIE_NAME = "todo_list";
  const $ftList = $('#ft_list');
  const $newBtn = $('#newBtn');

  function setCookie(name, value, days = 365) {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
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
    const tasks = $ftList.children().map(function () {
      return $(this).text();
    }).get();
    setCookie(COOKIE_NAME, JSON.stringify(tasks));
  }

  function loadList() {
    const saved = getCookie(COOKIE_NAME);
    if (saved) {
      try {
        const tasks = JSON.parse(saved);
        tasks.forEach(task => addTask(task, false));
      } catch (e) {
        console.error("Error loading tasks:", e);
      }
    }
  }

  function addTask(text, save = true) {
    const $taskDiv = $('<div>').text(text);

    $taskDiv.on('click', function () {
      const confirmDelete = confirm(`Delete task: "${text}"?`);
      if (confirmDelete) {
        $(this).remove();
        saveList();
      }
    });

    $ftList.prepend($taskDiv);

    if (save) saveList();
  }

  $newBtn.on('click', function () {
    const newTask = prompt("Enter new task:");
    if (newTask && newTask.trim() !== "") {
      addTask(newTask.trim());
    }
  });

  loadList();
});
