export function formularioLogin() {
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
    const validarFormulario = () => {
        buttonSubmit.disabled = !inputEmail.value || !inputPassword.value;
    };

    inputEmail.addEventListener("input", validarFormulario);
    inputPassword.addEventListener("input", validarFormulario);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
    });

    form.append(inputEmail, inputPassword, buttonSubmit);

    return form;
}