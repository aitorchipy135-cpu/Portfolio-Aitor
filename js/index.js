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

