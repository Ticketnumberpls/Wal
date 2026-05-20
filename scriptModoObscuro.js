// Seleccionamos el botón y el elemento raíz (html)
const toggleBtn = document.getElementById('theme-toggle');
const rootElement = document.documentElement;

// 1. Al cargar la página, verificamos si ya existe un tema guardado
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  rootElement.setAttribute('data-theme', savedTheme);
} else {
  // Opcional: Detectar si el usuario ya prefiere modo oscuro en su sistema operativo
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  rootElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
}

// 2. Función para alternar el tema
toggleBtn.addEventListener('click', () => {
  const currentTheme = rootElement.getAttribute('data-theme');
  let newTheme = 'light';

  if (currentTheme === 'light') {
    newTheme = 'dark';
  }

  // Aplicamos el nuevo tema en el HTML
  rootElement.setAttribute('data-theme', newTheme);
  
  // Guardamos la elección en el almacenamiento local del navegador
  localStorage.setItem('theme', newTheme);
});