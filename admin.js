(() => {
  const ADMIN_USER = "gestor";
  const ADMIN_PASS = "Andre@2026!";
  const SESSION_KEY = "siteAdminSessionV1";
  const STORAGE_KEY = "siteScriptConfigV1";

  const loginCard = document.getElementById("login-card");
  const panelCard = document.getElementById("panel-card");
  const loginForm = document.getElementById("login-form");
  const scriptForm = document.getElementById("script-form");
  const loginError = document.getElementById("login-error");
  const statusMsg = document.getElementById("status-msg");
  const clearBtn = document.getElementById("clear-btn");
  const logoutBtn = document.getElementById("logout-btn");

  const fields = {
    metaPixel: document.getElementById("meta-pixel"),
    googleCodes: document.getElementById("google-codes"),
    headScripts: document.getElementById("head-scripts"),
    bodyScripts: document.getElementById("body-scripts"),
    footerScripts: document.getElementById("footer-scripts")
  };

  const isLogged = () => sessionStorage.getItem(SESSION_KEY) === "1";

  const showPanel = () => {
    loginCard.classList.add("hidden");
    panelCard.classList.remove("hidden");
  };

  const showLogin = () => {
    panelCard.classList.add("hidden");
    loginCard.classList.remove("hidden");
  };

  const loadConfig = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      Object.keys(fields).forEach((key) => {
        fields[key].value = data[key] || "";
      });
    } catch (error) {
      statusMsg.textContent = "Falha ao ler scripts salvos.";
    }
  };

  const saveConfig = () => {
    const payload = {};
    Object.keys(fields).forEach((key) => {
      payload[key] = fields[key].value.trim();
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  };

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "1");
      loginError.textContent = "";
      showPanel();
      loadConfig();
      return;
    }
    loginError.textContent = "Usuário ou senha inválidos.";
  });

  scriptForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveConfig();
    statusMsg.textContent = "Scripts salvos com sucesso.";
  });

  clearBtn.addEventListener("click", () => {
    Object.values(fields).forEach((field) => { field.value = ""; });
    localStorage.removeItem(STORAGE_KEY);
    statusMsg.textContent = "Todos os scripts foram removidos.";
  });

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
  });

  if (isLogged()) {
    showPanel();
    loadConfig();
  } else {
    showLogin();
  }
})();
