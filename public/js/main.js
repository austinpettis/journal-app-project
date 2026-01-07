
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');
const authDialog = document.getElementById('authentication');
const registerDialog = document.getElementById('registration');
const closeDialogButtons = document.querySelectorAll('[data-close-dialog]');
const entrySubmitBtn = document.getElementById('entry-submit-btn');
const guestLoginBtn = document.getElementById('guest-login-btn');
const entryText = document.getElementById('entry-text');
const entriesList = document.getElementById('entries-list');
const entryForm = document.getElementById('entry-form');
const temporaryUserDatabase = [
    {
    usernname: "guest",
    password: null
    }
];
const entries = [];
let username = "guest";
let isLoggedIn = true;

entryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (entryText.value.trim() === "") {
        alert("Entry content cannot be empty.");
        return;
    }
    const entry = {
        username: username,
        content: entryText.value,
        timestamp: new Date().toISOString()
    };
    entries.push(entry);
    entryText.value = "";
    document.getElementById("empty-state").hidden = true;

    showEntry(entry);
});

const showEntry = (entry) => {
  entriesList.insertAdjacentHTML(
    "beforeend",
    `<li class="entry-card">
      <div class="entry-actions">
        <button type="button" class="btn small">Edit</button>
        <button type="button" class="btn small danger">Delete</button>
      </div>
      <p class="entry-body">${entry.content}</p>
      <p class="entry-meta">${new Date(entry.timestamp).toLocaleString()}</p>
    </li>`
  );
};






