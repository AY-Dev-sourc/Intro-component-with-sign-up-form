let signup = document.getElementById('signup');
let firstname = document.getElementById('firstname');
let lastname = document.getElementById('lastname');
let email = document.getElementById('email');
let password = document.getElementById('password');


signup.addEventListener('submit', (e)=>{
    e.preventDefault()

    validation();
});

function setError(input, message) {
    // change placehoder 
    input.classList.add('invalid');
    input.classList.remove('valid');

    // get parent of input
    const inputField = input.parentNode;
    const icon = inputField.querySelector('figure');

    // Return ErrorIcon
    icon.classList.add("show");
    const worning = inputField.querySelector('.worning');

    // Return message
    worning.innerHTML = message;
}

function setSuccess(input) {
    // change placehoder
    input.classList.add('valid');
    input.classList.remove('invalid');

    // get parent input --form--
    const inputField = input.parentElement;
    const icon = inputField.querySelector('figure');
    // clear ErrorIcon
    icon.classList.remove("show");

    const worning = inputField.querySelector('.worning');
    // clear message
    worning.innerHTML = '';
}

// emailvalidation
function isEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); 
}

function validation() {
    // firstname validation
    const firstnameValue = firstname.value.trim();
    if (firstnameValue === '') {
        
        setError(firstname, `First Name Can't Be Empty`);
    } else {
        setSuccess(firstname);
    }
    // lastname validation
    const lastnameValue = lastname.value.trim();
    if (lastnameValue === '') {
        setError(lastname, `Last Name Can't Be Empty`);
    } else {
        setSuccess(lastname);
    }
    // email validation
    const emailValue = email.value.trim();
    if (emailValue === '') {
        setError(email, `Email Can't Be Empty`);
    } else if (!isEmail(emailValue)) {
        setError(email, `Looks Like This Is Not An Email`);
    } else {
        setSuccess(email);
    }
    // passWord validation
    const passwordValue = password.value.trim();
    if (passwordValue === '') {
        setError(password, `Password Can't Be Empty`);
    } else if (passwordValue.length < 8) {
        setError(password, `Password Must Be At Least 8 Characters`);
    } else {
        setSuccess(password);
    }
}

// clear input's if not have value
function clear(input) {
    input.classList.remove("valid");
    input.classList.remove("invalid");
    const inputField = input.parentNode;
    // Get element
    const icon = inputField.querySelector('figure');
    const worning = inputField.querySelector('.worning');
    // remove them
    icon.classList.remove('show');
    worning.innerHTML = "";
}
// firstname.addEventListener('input',()=>{
//     clear(firstname)
// })
function checkInput(input) {
    input.addEventListener('input',()=>{
        if (input.value.trim() === '') {
            clear(input)
        }
    })
}
checkInput(firstname);
checkInput(lastname);
checkInput(email);
checkInput(password);