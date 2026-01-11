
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
const registerForm = document.getElementById('register-form');
const authForm = document.getElementById('auth-form');



const temporaryUserDatabase = [
    {
    usernname: "guest",
    password: null
    }
];
const entries = [];
let username = null;
let isLoggedIn = false;
let currentUser = null;


authDialog.showModal();


switchToRegisterPrompt.addEventListener('click', () => {
    authDialog.close();
    registerDialog.showModal();
});


switchToLoginPrompt.addEventListener('click', () => {
    registerDialog.close();
    authDialog.showModal();
});
// Handle Registration
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const regUsername = document.getElementById('register-username').value;
    const regPassword = document.getElementById('register-password').value;

    if (regUsername.trim() === "" || regPassword.trim() === "") {
        alert("Username and password cannot be empty.");
        return;
    }
    if (temporaryUserDatabase.some(user => user.usernname === regUsername)) {
        alert("Username already exists. Please choose a different one.");
        return;
    }
    temporaryUserDatabase.push({
        usernname: regUsername,
        password: regPassword
    });
    console.log(temporaryUserDatabase);
    let currentUser = regUsername;
    isLoggedIn = true;
    username = currentUser;
    registerDialog.close();
    alert(`Registration successful! Logged in as ${username}.`);    
});
// Handle Authentication
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const authUsername = document.getElementById('auth-username').value;
    const authPassword = document.getElementById('auth-password').value;

    const user = temporaryUserDatabase.find(user => user.usernname === authUsername && user.password === authPassword);
    if (!user) {
        alert("Invalid username or password.");
        return;
    }
    isLoggedIn = true;
    username = authUsername;
    authDialog.close();
    alert(`Login successful! Logged in as ${username}.`);
});

//Hanle Logout
logoutBtn.addEventListener('click', () => {
    isLoggedIn = false;
    username = null;
    alert("You have been logged out.");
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





