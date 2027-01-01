/* JAVASCRIPT DEL PORTFOLIO

   - Hora, proyectos vistos, menú móvil y filtro por año: los escribí yo en la PEC 05
     con pautas de la IA. Para la entrega final la IA los revisó: funciones con nombre,
     filtro en el contenedor y arreglo de los datos viejos de localStorage.
   - Acordeón del ticket, franjas leídas y etiqueta del código 08: [IA] los escribió la IA.
*/


// HORA ACTUAL

const heroTime = document.getElementById('hero-time');

function updateTime() {
    const now = new Date();

    const time = now.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Europe/Madrid'
    });

    heroTime.textContent = time; // textContent: solo metemos texto, no HTML
}

// La hora solo está en la portada: en las otras páginas heroTime es null
if (heroTime) {
    updateTime();
    setInterval(updateTime, 1000);
}


// PROYECTOS VISTOS

let seen = [];

if (localStorage.getItem('seenProjects')) {
    seen = JSON.parse(localStorage.getItem('seenProjects'));
}

const projectPage = document.getElementById('project-page');

// En la página de un proyecto guardo su nombre ("sima", "chocolate"...)
if (projectPage) {
    const name = projectPage.dataset.project;

    if (!seen.includes(name)) { // ! = "si NO está ya en la lista"
        seen.push(name);
        localStorage.setItem('seenProjects', JSON.stringify(seen));
    }
}

const seenCount = document.getElementById('seen-count');

function resetSeen() {
    localStorage.removeItem('seenProjects');
    location.reload();
}

// En la portada pinto el contador, la barra y las filas vistas
if (seenCount) {
    // Quien visitó la web antes del cambio de clases tiene guardados números ("01"...).
    // Me quedo solo con los nombres que existen en la lista, para que no falle
    seen = seen.filter(function (name) {
        return document.querySelector('.project--' + name);
    });

    seenCount.textContent = seen.length;
    document.getElementById('seen-number').textContent = '0' + seen.length;
    document.getElementById('seen-fill').style.width = seen.length / 7 * 100 + '%';

    seen.forEach(function (name) {
        document.querySelector('.project--' + name).classList.add('project--seen');
        document.querySelector('.projects__seen-bar--' + name).classList.add('projects__seen-bar--seen');
    });

    document.getElementById('seen-reset').addEventListener('click', resetSeen);
}


// MENU MOVIL

const popupMenu = document.getElementById('popup-menu');
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const menuLinks = document.querySelectorAll('.popup-menu__nav a');

function openMenu() {
    popupMenu.classList.add('popup-menu--open');
}

function closeMenu() {
    popupMenu.classList.remove('popup-menu--open');
}

menuOpen.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);

// Al pulsar un enlace del menú también se cierra
menuLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
});


// FILTRO POR AÑO (el dato va en el CONTENEDOR, no en cada fila)

const yearFilters = document.querySelectorAll('.projects__filter');
const projectList = document.querySelector('.projects__list');

function filterYear() {
    const year = this.textContent; // this = el botón que se ha pulsado

    yearFilters.forEach(function (button) {
        button.classList.remove('btn--selected');
    });
    this.classList.add('btn--selected');

    if (year === 'Todos') {
        delete projectList.dataset.year; // sin data-year se ven todas las filas
    } else {
        projectList.dataset.year = year; // el CSS esconde las filas de otros años
    }
}

yearFilters.forEach(function (filter) {
    filter.addEventListener('click', filterYear);
});


// [IA] ACORDEÓN DEL TICKET

const ticketRows = document.querySelectorAll('.ticket__line .ticket__row');

function openLine() {
    this.parentElement.classList.toggle('ticket__line--open'); // el padre es el <li>
}

ticketRows.forEach(function (row) {
    row.addEventListener('click', openLine);
});


// [IA] FRANJAS LEÍDAS: la franja de la foto y su sección del ticket se quedan marcadas

const readParts = document.querySelectorAll('[data-section]'); // las 3 franjas y las 3 secciones
let read = [];

function markRead() {
    const section = this.dataset.section; // "quien", "como" o "busco"

    if (read.includes(section)) {
        return; // ya estaba leída: no hago nada
    }
    read.push(section);

    // Marco la franja y la sección que tienen el mismo data-section
    document.querySelector('.about__zone[data-section="' + section + '"]').classList.add('about__zone--read');
    const ticketSection = document.querySelector('.ticket__section[data-section="' + section + '"]');
    ticketSection.classList.add('ticket__section--read');
    ticketSection.querySelector('.ticket__state').textContent = 'Leído';

    document.getElementById('read-photo').textContent = 'Leído ' + read.length + ' / 3';
    document.getElementById('read-ticket').textContent = read.length + ' / 3 secciones';
}

// mouseenter para el ratón y click para el móvil (donde no hay hover)
readParts.forEach(function (part) {
    part.addEventListener('mouseenter', markRead);
    part.addEventListener('click', markRead);
});


// [IA] ETIQUETA DEL CÓDIGO 08: se rellena mientras se escribe en el formulario

const contactForm = document.getElementById('contact-form');
const codeTag = document.querySelector('.code-tag');
const tagBars = document.querySelectorAll('.code-tag__bar');

// Escribe un valor en la etiqueta; si está vacío pone una raya
function showValue(id, value) {
    document.getElementById(id).textContent = value || '—';
}

function updateTag() {
    const name = contactForm.querySelector('[name="name"]').value.trim();
    const email = contactForm.querySelector('[name="email"]').value.trim();
    const message = contactForm.querySelector('[name="message"]').value.trim();
    const color = contactForm.querySelector('[name="color"]:checked'); // null si no hay ninguno

    const types = [];
    contactForm.querySelectorAll('[name="type"]:checked').forEach(function (check) {
        types.push(check.value);
    });

    showValue('tag-name', name);
    showValue('tag-email', email);
    showValue('tag-type', types.join(', '));
    showValue('tag-message', message);

    if (color) {
        showValue('tag-color', color.getAttribute('aria-label'));
        codeTag.style.setProperty('--tag-color', color.value); // cambia la variable del CSS
        codeTag.classList.add('code-tag--colored');
    } else {
        showValue('tag-color', '');
    }

    // Cuento los campos rellenos (5 en total)
    let filled = 0;
    if (name) { filled++; }
    if (email) { filled++; }
    if (types.length > 0) { filled++; }
    if (color) { filled++; }
    if (message) { filled++; }

    // Cuantos más campos, más barras se pintan
    const barsOn = Math.round(filled / 5 * tagBars.length);

    tagBars.forEach(function (bar, index) {
        if (index < barsOn) {
            bar.classList.add('code-tag__bar--on');
        } else {
            bar.classList.remove('code-tag__bar--on');
        }
    });

    document.getElementById('tag-count').textContent = barsOn + ' barras';

    if (filled === 0) {
        showValue('tag-status', 'Vacío');
    } else if (filled === 5) {
        showValue('tag-status', 'Listo');
    } else {
        showValue('tag-status', 'Rellenando');
    }
}

// El formulario solo está en contacto
if (contactForm) {
    contactForm.addEventListener('input', updateTag); // salta con cada tecla o cada clic en una opción
}
