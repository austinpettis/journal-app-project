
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
const switchToRegisterPrompt = document.getElementById('not-registered-yet-prompt');
const switchToLoginPrompt = document.getElementById('already-registered-prompt');



const temporaryUserDatabase = [
    {
    usernname: "guest",
    password: null
    }
];
const entries = [];
let username = "guest";
let isLoggedIn = false;


authDialog.showModal();


switchToRegisterPrompt.addEventListener('click', () => {
    authDialog.close();
    registerDialog.showModal();
});


switchToLoginPrompt.addEventListener('click', () => {
    registerDialog.close();
    authDialog.showModal();
});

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
    const entryItem = document.createElement('li');
    entryItem.classList.add('entry-card');

    const  entryActions = document.createElement('div');
    entryActions.classList.add('entry-actions');

    const editBtn = document.createElement('button');
    editBtn.classList.add('btn', 'small');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn', 'small', 'danger');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';


    const entryBody = document.createElement('p');
    entryBody.classList.add('entry-body');
    entryBody.textContent = entry.content;

    const entryTimestamp = document.createElement('p');
    entryTimestamp.classList.add('entry-timestamp');
    const date = new Date(entry.timestamp);
    entryTimestamp.textContent = `Posted on ${date.toLocaleDateString()} at ${date.toLocaleTimeString()}`;

    entryActions.appendChild(deleteBtn);
    entryActions.appendChild(editBtn);
    entryItem.appendChild(entryActions);
    entryItem.appendChild(entryBody);
    entryItem.appendChild(entryTimestamp);
    entriesList.prepend(entryItem);
    
};

entriesList.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.btn.danger');

    if(!deleteBtn) return;

    const entryItem = e.target.closest('.entry-card');

    if(!entryItem) return;

    if(deleteBtn) {
        handleDeleteEntry(entryItem);
    }
});

function handleDeleteEntry(entryItem) {
    entryItem.remove();
}





