document.addEventListener("DOMContentLoaded", () => {
  // Estados da aplicação (equivalente ao useState)
  const state = {
    role: "mentorado", // "mentorado" | "mentor"
    mode: "login", // "login" | "signup"
    showPassword: false,
  };

  // Referências dos elementos no DOM
  const loginTitle = document.getElementById("login-title");
  const btnRoleMentorado = document.getElementById("btn-role-mentorado");
  const btnRoleMentor = document.getElementById("btn-role-mentor");
  const loginForm = document.getElementById("login-form");
  const inputEmail = document.getElementById("input-email");
  const inputPassword = document.getElementById("input-password");
  const btnTogglePassword = document.getElementById("btn-toggle-password");
  const btnForgotPassword = document.getElementById("btn-forgot-password");
  const btnSubmit = document.getElementById("btn-submit");
  const btnSwitchMode = document.getElementById("btn-switch-mode");
  const feedbackEl = document.getElementById("feedback-message");
  const socialButtons = document.querySelectorAll(".social-btn");

  // Classes do Tailwind para alternar estado ativo/inativo dos botões de perfil
  const activeRoleClasses = ["fundo-degrade", "text-white", "shadow-sm"];
  const inactiveRoleClasses = ["text-slate-600", "hover:text-slate-900"];

  // Atualiza o texto de feedback
  function setFeedback(message) {
    feedbackEl.textContent = message;
  }

  // Alterna entre Mentorado e Mentor
  function selectRole(nextRole) {
    state.role = nextRole;
    setFeedback("");

    const isMentorado = nextRole === "mentorado";

    dataprovider("link", link(index.html));

    btnRoleMentorado.setAttribute("aria-pressed", String(isMentorado));
    btnRoleMentor.setAttribute("aria-pressed", String(!isMentorado));

    if (isMentorado) {
      btnRoleMentorado.classList.add(...activeRoleClasses);
      btnRoleMentorado.classList.remove(...inactiveRoleClasses);
      btnRoleMentor.classList.remove(...activeRoleClasses);
      btnRoleMentor.classList.add(...inactiveRoleClasses);
    } else {
      btnRoleMentor.classList.add(...activeRoleClasses);
      btnRoleMentor.classList.remove(...inactiveRoleClasses);
      btnRoleMentorado.classList.remove(...activeRoleClasses);
      btnRoleMentorado.classList.add(...inactiveRoleClasses);
    }
  }

  // Alterna entre Login e Cadastro (Signup)
  function switchMode() {
    state.mode = state.mode === "login" ? "signup" : "login";
    setFeedback("");

    const isLogin = state.mode === "login";

    loginTitle.textContent = isLogin
      ? "Entrar na Conecta Mentor"
      : "Criar conta";
    inputPassword.setAttribute(
      "autocomplete",
      isLogin ? "current-password" : "new-password",
    );
    btnSubmit.textContent = isLogin ? "Entrar" : "Cadastrar";
    btnSwitchMode.textContent = isLogin ? "Criar conta" : "Já tenho conta";

    // Exibe ou oculta o botão "Esqueceu sua senha?"
    btnForgotPassword.classList.toggle("hidden", !isLogin);
  }

  // Alterna visibilidade da senha
  function togglePasswordVisibility() {
    state.showPassword = !state.showPassword;

    inputPassword.type = state.showPassword ? "text" : "password";
    btnTogglePassword.setAttribute(
      "aria-label",
      state.showPassword ? "Ocultar senha" : "Mostrar senha",
    );
    btnTogglePassword.setAttribute("aria-pressed", String(state.showPassword));

    // Destaque visual no ícone quando a senha estiver visível
    btnTogglePassword.classList.toggle("assets/visibility_24dp_9F2CDC_FILL0_wght400_GRAD0_opsz24.svg", state.showPassword);
    btnTogglePassword.classList.toggle("assets/visibility_off_24dp_9F2CDC_FILL0_wght400_GRAD0_opsz24.svg", !state.showPassword);
  }

  // Envio do formulário
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = inputEmail.value.trim();
    const password = inputPassword.value.trim();

    if (!email || !password) {
      setFeedback("Preencha seu e-mail e sua senha.");
      return;
    }

    setFeedback(
      state.mode === "login"
        ? `Bem-vindo, ${state.role}!`
        : `Conta de ${state.role} pronta para ser criada.`,
    );
  });

  // Event Listeners
  btnRoleMentorado.addEventListener("click", () => selectRole("mentorado"));
  btnRoleMentor.addEventListener("click", () => selectRole("mentor"));
  btnSwitchMode.addEventListener("click", switchMode);
  btnTogglePassword.addEventListener("click", togglePasswordVisibility);

  btnForgotPassword.addEventListener("click", () => {
    setFeedback("Enviaremos as instruções para o seu e-mail.");
  });

  socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const provider = button.getAttribute("href");
      setFeedback(`Continuar com ${provider}.`);
    });
  });
});
