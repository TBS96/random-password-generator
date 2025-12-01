"use strict";
const inputPassLen = document.getElementById('inputPassLen');
const showPassword = document.getElementById('showPassword');
window.genPass = () => {
    const inputPassLenValue = Number(inputPassLen.value);
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789~`!@#$%^&*()_+=-[]{}:;'<>,./";
    let randPass = '';
    for (let i = 0; i < inputPassLenValue; i++) {
        const randIndex = Math.round(Math.random() * charset.length);
        const randChar = charset[randIndex];
        randPass += randChar;
    }
    showPassword.textContent = randPass;
};
