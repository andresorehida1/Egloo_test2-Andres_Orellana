const getRandomImg = () => {
    const w = Math.floor(Math.random() * 800) + 400
    const h = Math.floor(Math.random() * 600) + 300
   
    return `https://picsum.photos/${w}/${h}?random=${Math.floor(Math.random() * 1000)}`
}

document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('img').forEach(img => img.src = getRandomImg()))