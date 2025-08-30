const omar=document.querySelector('.om');
const registerLink=document.querySelector('.register-link');
const loginLink=document.querySelector('.login-link');

registerLink.onclick = () => {
    omar.classList.add('active');
}
loginLink.onclick = () => {
    omar.classList.remove('active');
}