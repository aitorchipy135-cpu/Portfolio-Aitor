//HORA ACTUAL 

const heroTime = document.getElementById('hero-time');

function updateTime() {
    const now = new Date()

     const time = now.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Europe/Madrid'
    })

     heroTime.innerHTML = time
}
    if (heroTime) { //Me dijo la IA que tenia que ponerlo
    updateTime();
    setInterval(updateTime, 1000);
}

//REINICIO Y COLOR EN LOS PROYECTOS

let seen = []

if (localStorage.getItem('seenProjects')) {
    seen = JSON.parse(localStorage.getItem('seenProjects'))
}

const projectPage = document.getElementById('project-page')

if (projectPage) {
    const number = projectPage.dataset.project;

    if (!seen.includes(number)) { //la exclamación me dijo la IA que tenia que ponerla
        seen.push(number)
        localStorage.setItem('seenProjects', JSON.stringify(seen))
    }
}

const seenCount = document.getElementById('seen-count');

if (seenCount) {
    seenCount.textContent = seen.length;
    document.getElementById('seen-number').textContent = '0' + seen.length;
    document.getElementById('seen-fill').style.width = seen.length / 7 * 100 + '%' //Ayuda de la IA 
    
    seen.forEach(function (number) {
        document.querySelector('.project--' + number).classList.add('project--seen')
        document.querySelector('.projects__seen-bar--' + number).classList.add('projects__seen-bar--seen')
    })

    document.getElementById('seen-reset').addEventListener('click', function () {
        localStorage.removeItem('seenProjects')
        location.reload()
    })
}

//MENU MOVIL

const popupMenu = document.getElementById('popup-menu')
const menuOpen = document.getElementById('menu-open')
const menuClose = document.getElementById('menu-close')
const menuLinks = document.querySelectorAll('.popup-menu__nav a')

menuOpen.addEventListener('click', function () {
    popupMenu.classList.add('popup-menu--open')
})

menuClose.addEventListener('click', function () {
    popupMenu.classList.remove('popup-menu--open')
})

menuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        popupMenu.classList.remove('popup-menu--open')
    })
})


// FILTRO AÑOS

const yearFilters = document.querySelectorAll('.projects__filter')
const projectRows = document.querySelectorAll('.project')

yearFilters.forEach(function (filter) {
    filter.addEventListener('click', function () {
        const year = filter.textContent

        yearFilters.forEach(function (button) {
            button.classList.remove('btn--selected')
        });
        filter.classList.add('btn--selected')

        projectRows.forEach(function (row) {
            if (year === 'Todos' || row.dataset.year === year) { //Ayuda de la IA
                row.classList.remove('project--hidden')
            } else {
                row.classList.add('project--hidden')
            }
        })
    })
})