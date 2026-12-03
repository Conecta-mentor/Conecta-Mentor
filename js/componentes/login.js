function formularioLogin() {
    //formulario
    const form = document.createElement("form");
    
    const inputEmail = document.createElement("input");
    inputEmail.type = "email";
    inputEmail.placeholder = "Email";

    const inputPassword = document.createElement("input");
    inputPassword.type = "password";
    inputPassword.placeholder = "Senha";

    const buttonSubmit = document.createElement("button");
    buttonSubmit.type = "submit";

    //validaçao
    if (!inputEmail.value || !inputPassword.value) {
        buttonSubmit.disabled = true;
    } else {
        buttonSubmit.disabled = false;
    }

    form.addEventListener('submit', (e) => { e.preventDefault();
console.log('Login realizado com sucesso!'); }); 
};