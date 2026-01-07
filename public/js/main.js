
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');
const authDialog = document.getElementById('authentication');
const registerDialog = document.getElementById('registration');
const closeDialogButtons = document.querySelectorAll('[data-close-dialog]');
const entrySubmitBtn = document.getElementById('entry-submit-btn');
const guestLoginBtn = document.getElementById('guest-login-btn');


const temporaryUserDatabase = [
    {
    usernname: "guest",
    password: null
    }
];
const entries = [];
let username = "guest";
let isLoggedIn = true;

guestLoginBtn.addEventListener('click', () => {
    username = 'Guest';
    isLoggedIn = true;
    console.log(`Logged in as ${username}`);
});



loginBtn.addEventListener('click', () => {
    authDialog.showModal();
});

