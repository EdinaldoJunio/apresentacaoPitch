const buttonWpp = document.getElementById("botao-wpp");
const buttonEmail = document.getElementById("botao-email");

async function copyText() {
    try {
        await navigator.clipboard.writeText("juniosouzags@gmail.com");
        alert("E-mail copiado com sucesso!");
    } catch(error) {
        console.error("Falha ao copiar; ", error);
    }
}

buttonWpp.addEventListener("click", () => {
    window.open(
        "https://api.whatsapp.com/send?phone=55999140615&text=Ol%C3%A1%2C%20Edinaldo%20Junior!%20Vi%20seu%20portif%C3%B3lio%20e%20gostaria%20de%20entrar%20em%20contato%20com%20voc%C3%AA.",
        "_blank"
    );
});

buttonEmail.addEventListener("click", () => {
    copyText();
});