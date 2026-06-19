/*
  script.js — Kore Clases
  Por ahora este archivo está vacío, pero aquí vivirá:
  - El menú hamburguesa para móvil
  - El acordeón del FAQ
  - Animaciones de scroll (intersection observer)
*/

console.log("∅ Kore Clases — script cargado correctamente");

/* ================================================================
   LÓGICA DE PESTAÑAS — #topics
   Pega esto en tu script.js (reemplaza el console.log que tenías,
   o agrégalo debajo, ambas opciones funcionan).
================================================================ */

// PASO 1: Seleccionar todos los botones de pestaña.
// querySelectorAll devuelve una lista de TODOS los elementos que
// coincidan con la clase ".tab-btn" — en nuestro caso, los 4 botones.
const tabButtons = document.querySelectorAll(".tab-btn");

// PASO 2: Seleccionar todos los paneles de contenido (los 4 divs
// con clase ".tab-panel").
const tabPanels = document.querySelectorAll(".tab-panel");

// PASO 3: Recorrer CADA botón y añadirle un "escuchador de clics".
// forEach ejecuta la función una vez por cada botón en la lista.
tabButtons.forEach((button) => {

  button.addEventListener("click", () => {

    // PASO 4: Leer el data-level del botón que se acaba de clickear.
    // dataset.level lee automáticamente el atributo "data-level" del HTML.
    // Ej: si el botón tiene data-level="prepa", aquí obtenemos "prepa".
    const selectedLevel = button.dataset.level;

    // PASO 5: Quitar la clase activa de TODOS los botones primero.
    // Esto "resetea" el estado visual antes de activar el correcto.
    tabButtons.forEach((btn) => btn.classList.remove("tab-btn--active"));

    // PASO 6: Añadir la clase activa SOLO al botón que se clickeó.
    button.classList.add("tab-btn--active");

    // PASO 7: Recorrer todos los paneles y decidir cuál mostrar.
    tabPanels.forEach((panel) => {

      // Comparamos: ¿el data-level de este panel coincide con
      // el nivel que seleccionó el usuario?
      if (panel.dataset.level === selectedLevel) {
        panel.classList.add("tab-panel--active");   // Mostrar este panel
      } else {
        panel.classList.remove("tab-panel--active"); // Ocultar los demás
      }

    });

  });

});


/* ================================================================
   LÓGICA DE ACORDEÓN — #faq
   Pega esto en tu script.js, debajo del código de las pestañas.
================================================================ */

// PASO 1: Seleccionar TODOS los botones de pregunta (los 5 <button>)
const faqQuestions = document.querySelectorAll(".faq-question");

// PASO 2: Recorrer cada botón y añadirle su propio escuchador de clic
faqQuestions.forEach((question) => {

  question.addEventListener("click", () => {

    // PASO 3: Encontrar el contenedor padre (.faq-item) de ESTE botón.
    // closest() busca hacia "arriba" en el HTML hasta encontrar
    // el primer ancestro que tenga la clase que le pidamos.
    // Esto es clave: cada pregunta solo afecta a SU PROPIO contenedor,
    // no a los demás — por eso no usamos un querySelectorAll global aquí.
    const faqItem = question.closest(".faq-item");

    // PASO 4: Toggle = "si tiene la clase, quítala. Si no la tiene, pónsela".
    // classList.toggle() hace exactamente esto en una sola línea —
    // es la función perfecta para interruptores on/off como este.
    faqItem.classList.toggle("faq-item--active");

    // NOTA: A diferencia de las pestañas, aquí NO recorremos los
    // demás .faq-item para cerrarlos. Por eso cada pregunta puede
    // estar abierta o cerrada de forma 100% independiente.

  });

});


/* ================================================================
   AÑO DINÁMICO EN EL FOOTER
   Pega esto en tu script.js, debajo del código del FAQ.
   Esto rellena automáticamente el <span id="year"></span>
   con el año actual — así nunca tienes que entrar a cambiarlo
   a mano cuando llegue enero del próximo año.
================================================================ */

// PASO 1: Buscar el elemento con id="year" (hay un único id por página,
// por eso usamos getElementById en vez de querySelectorAll)
const yearSpan = document.getElementById("year");

// PASO 2: new Date() crea un objeto con la fecha/hora actual del
// dispositivo del usuario. getFullYear() extrae solo el año (ej: 2026).
const currentYear = new Date().getFullYear();

// PASO 3: textContent reemplaza el contenido de texto del elemento.
// Como el <span> estaba vacío en el HTML, ahora se llena con "2026".
yearSpan.textContent = currentYear;

