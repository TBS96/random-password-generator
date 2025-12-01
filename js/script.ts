const inputPassLen = document.getElementById('inputPassLen') as HTMLInputElement;
const showPassword = document.getElementById('showPassword') as HTMLElement;

(window as any).genPass = (): void => {
    const inputPassLenValue = Number(inputPassLen.value);

    const charset: string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789~`!@#$%^&*()_+=-[]{}:;'<>,./";

    let randPass: string = '';

    for (let i: number = 0; i < inputPassLenValue; i++) {
        const randIndex: number = Math.round(Math.random() * charset.length);
        const randChar: string = charset[randIndex];
        randPass += randChar;
    }

    showPassword.textContent = randPass;
};