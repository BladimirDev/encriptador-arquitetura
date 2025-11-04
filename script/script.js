// Desvio das letras
const shift = 4;

function encrypt() {
    const text = document.getElementById("inputText").value;
    let result = "";

    for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/)) {
        result += String.fromCharCode((char.charCodeAt(0) - 97 + shift) % 26 + 97);
    } else if (char.match(/[A-Z]/)) {
        result += String.fromCharCode((char.charCodeAt(0) - 65 + shift) % 26 + 65);
    } else {
        result += char; // Não muda espaços e nem sombolos
    }
    }

    document.getElementById("outputText").innerText = "🔐 Texto cifrado:\n" + result;
}

function decrypt() {
    const text = document.getElementById("inputText").value;
    let result = "";

    for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/)) {
        result += String.fromCharCode((char.charCodeAt(0) - 97 - shift + 26) % 26 + 97);
    } else if (char.match(/[A-Z]/)) {
        result += String.fromCharCode((char.charCodeAt(0) - 65 - shift + 26) % 26 + 65);
    } else {
        result += char;
    }
    }

    document.getElementById("outputText").innerText = "🔓 Texto descifrado:\n" + result;
}