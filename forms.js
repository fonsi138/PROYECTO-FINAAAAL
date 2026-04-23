(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const strongPassRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  const SESSION_KEY = 'tlalliSessionUser';
  const USERS_KEY = 'tlalliUsers';
  const PENDING_WISHLIST_KEY = 'tlalliPendingWishlist';
  const WISHLIST_KEY = 'tlalliWishlist';

  function getRedirectPath() {
    const redirect = new URLSearchParams(window.location.search).get('redirect');
    if (!redirect) return null;
    try {
      const url = new URL(redirect, window.location.origin);
      if (url.origin !== window.location.origin) return null;
      return `${url.pathname}${url.search}${url.hash}`;
    } catch (error) {
      return null;
    }
  }

  function readUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setSessionUser(user) {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        name: user.name || '',
        email: user.email,
        loggedAt: new Date().toISOString()
      })
    );
  }

  function applyPendingWishlist() {
    const raw = localStorage.getItem(PENDING_WISHLIST_KEY);
    if (!raw) return;
    const pending = JSON.parse(raw);
    if (!pending || !pending.state || !pending.town) return;

    const currentUser = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (!currentUser || !currentUser.email) return;

    const wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    const exists = wishlist.some(
      (item) =>
        item.state === pending.state &&
        item.town === pending.town &&
        item.userEmail === currentUser.email
    );
    if (!exists) {
      wishlist.push({
        state: pending.state,
        town: pending.town,
        userEmail: currentUser.email
      });
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    }
    localStorage.removeItem(PENDING_WISHLIST_KEY);
  }

  function finishAuth(feedback, successMessage) {
    setFeedback(feedback, successMessage, true);
    applyPendingWishlist();

    const redirectPath = getRedirectPath();
    if (redirectPath) {
      setTimeout(() => {
        window.location.href = redirectPath;
      }, 1200);
    }
  }

  function setFeedback(el, message, ok) {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('ok', Boolean(ok));
    el.classList.toggle('error', !ok);
  }

  function bindLoginForm() {
    const form = document.getElementById('login-form');
    const feedback = document.getElementById('login-feedback');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;

      if (!emailRegex.test(email)) {
        setFeedback(feedback, 'Escribe un correo valido.', false);
        return;
      }

      const users = readUsers();
      const foundUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
      if (!foundUser) {
        setFeedback(feedback, 'No encontramos esa cuenta. Crea una en Sign up.', false);
        return;
      }

      if (!foundUser.password && strongPassRegex.test(password)) {
        foundUser.password = password;
        writeUsers(users);
      }

      if (foundUser.password !== password) {
        setFeedback(feedback, 'Contrasena incorrecta.', false);
        return;
      }

      setSessionUser(foundUser);
      const loginName = foundUser.name ? `, ${foundUser.name}` : '';
      finishAuth(feedback, `Bienvenida${loginName} a Tlalli. Sesion iniciada con exito.`);
    });
  }

  function bindSignupForm() {
    const form = document.getElementById('signup-form');
    const feedback = document.getElementById('signup-feedback');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;

      if (name.length < 2) {
        setFeedback(feedback, 'El nombre debe tener al menos 2 caracteres.', false);
        return;
      }
      if (!emailRegex.test(email)) {
        setFeedback(feedback, 'Escribe un correo valido.', false);
        return;
      }
      if (!strongPassRegex.test(password)) {
        setFeedback(feedback, 'La contrasena debe tener 8 caracteres, una mayuscula y un numero.', false);
        return;
      }

      const users = readUsers();
      const alreadyExists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
      if (alreadyExists) {
        setFeedback(feedback, 'Ese correo ya tiene cuenta. Inicia sesion.', false);
        return;
      }

      const newUser = { name, email, password, createdAt: new Date().toISOString() };
      users.push(newUser);
      writeUsers(users);
      setSessionUser(newUser);
      finishAuth(feedback, `Cuenta creada con exito. Bienvenida, ${name}.`);
      form.reset();
    });
  }

  function bindContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (name.length < 2) {
        setFeedback(feedback, 'Agrega tu nombre completo.', false);
        return;
      }
      if (!emailRegex.test(email)) {
        setFeedback(feedback, 'Escribe un correo valido.', false);
        return;
      }
      if (message.length < 10) {
        setFeedback(feedback, 'El mensaje debe tener al menos 10 caracteres.', false);
        return;
      }

      const inbox = JSON.parse(localStorage.getItem('tlalliContactInbox') || '[]');
      inbox.push({ name, email, message, createdAt: new Date().toISOString() });
      localStorage.setItem('tlalliContactInbox', JSON.stringify(inbox));
      setFeedback(feedback, 'Mensaje validado y enviado.', true);
      form.reset();
    });
  }

  function bindRecoverForm() {
    const form = document.getElementById('recover-form');
    const feedback = document.getElementById('recover-feedback');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      const confirmPassword = form.elements.confirmPassword.value;

      if (!emailRegex.test(email)) {
        setFeedback(feedback, 'Escribe un correo valido.', false);
        return;
      }
      if (!strongPassRegex.test(password)) {
        setFeedback(feedback, 'La contrasena debe tener 8 caracteres, una mayuscula y un numero.', false);
        return;
      }
      if (password !== confirmPassword) {
        setFeedback(feedback, 'Las contrasenas no coinciden.', false);
        return;
      }

      const users = readUsers();
      const userIndex = users.findIndex((user) => user.email.toLowerCase() === email.toLowerCase());
      if (userIndex < 0) {
        setFeedback(feedback, 'No encontramos una cuenta con ese correo.', false);
        return;
      }

      users[userIndex].password = password;
      users[userIndex].updatedAt = new Date().toISOString();
      writeUsers(users);

      setFeedback(feedback, 'Contrasena actualizada. Ya puedes iniciar sesion.', true);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1200);
    });
  }

  bindLoginForm();
  bindSignupForm();
  bindContactForm();
  bindRecoverForm();
})();
