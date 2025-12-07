// Variável para tamanho da senha
let passwordLength = 8;

// Login
function login() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;
    const error = document.getElementById("loginError");

    if(username === "leticiaalves" && password === "marcusmandaemmim") {
        document.getElementById("loginContainer").style.display = "none";
        document.getElementById("mainContainer").style.display = "block";
        error.textContent = "";
    } else {
        error.textContent = "Usuário ou senha incorretos!";
    }
}

// Setar tamanho da senha e atualizar botão ativo
function setLength(len) {
    passwordLength = len;
    const buttons = document.querySelectorAll(".options button");
    buttons.forEach(btn => btn.classList.remove("active"));
    buttons.forEach(btn => {
        if(parseInt(btn.textContent) === len) btn.classList.add("active");
    });
}

// Gerador de senha
function generatePassword() {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+[]{}|;:,.<>?/";

    const allChars = lower + upper + numbers + symbols;
    let password = "";

    // Garantir pelo menos um de cada tipo
    password += lower[Math.floor(Math.random() * lower.length)];
    password += upper[Math.floor(Math.random() * upper.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    for(let i = password.length; i < passwordLength; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Embaralhar senha
    password = password.split('').sort(() => 0.5 - Math.random()).join('');

    document.getElementById("passwordDisplay").textContent = password;
}

// Copiar senha
function copyPassword() {
    const password = document.getElementById("passwordDisplay").textContent;
    if(password) {
        navigator.clipboard.writeText(password);
        alert("Senha copiada!");
    } else {
        alert("Nenhuma senha para copiar!");
    }
}
