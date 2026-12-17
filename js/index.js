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
     updateTime()
     setInterval(updateTime, 1000);
