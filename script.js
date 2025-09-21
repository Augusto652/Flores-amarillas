// Script para la página sorpresa de primavera

// Variable para controlar si ya se mostró la sorpresa
let surpriseShown = false;

// Función principal para mostrar la sorpresa
function showSurprise() {
    if (!surpriseShown) {
        // Ocultar el contenido inicial
        const content = document.querySelector('.content');
        content.style.transform = 'scale(0)';
        content.style.opacity = '0';
        
        // Mostrar la sorpresa después de un pequeño delay
        setTimeout(() => {
            const surpriseContent = document.getElementById('surpriseContent');
            surpriseContent.classList.add('show');
            
            // Crear partículas de celebración
            createParticles();
            
            // Crear efectos especiales de primavera
            createSpringEffects();
            
            surpriseShown = true;
        }, 500);
    }
}

// Función para crear partículas flotantes
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#FFD700', '#FFA500', '#FF69B4', '#98FB98', '#87CEEB'];
    
    // Crear 60 partículas
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posición aleatoria
            particle.style.left = Math.random() * 100 + '%';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            // Tamaño aleatorio
            const size = Math.random() * 12 + 8;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Duración de animación aleatoria
            particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            particlesContainer.appendChild(particle);
            
            // Remover partícula después de la animación
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 7000);
        }, i * 80);
    }
}

// Función para efectos especiales de primavera
function createSpringEffects() {
    // Crear flores flotantes
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFloatingFlower();
        }, i * 200);
    }

    // Crear mariposas volando
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFlyingButterfly();
        }, i * 2000);
    }
}

// Función para crear flores flotantes
function createFloatingFlower() {
    const flower = document.createElement('div');
    
    const flowers = ['🌻', '🌼', '🌺', '🌷', '🌹', '🌸', '💐'];
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
    
    flower.className = 'floating-element';
    flower.style.left = Math.random() * 100 + '%';
    flower.style.top = '100%';
    flower.style.fontSize = (Math.random() * 1.5 + 2) + 'rem';
    
    document.body.appendChild(flower);
    
    // Remover después de la animación
    setTimeout(() => {
        if (flower.parentNode) {
            flower.parentNode.removeChild(flower);
        }
    }, 6000);
}

// Crear flores de fondo al cargar
function createBackgroundFlowers() {
    const container = document.getElementById('backgroundFlowers');
    const flowers = ['🌻', '🌼', '🌺', '🌷', '🌸'];
    
    for (let i = 0; i < 15; i++) {
        const flower = document.createElement('div');
        flower.className = 'bg-flower';
        flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.top = Math.random() * 100 + '%';
        flower.style.animationDelay = Math.random() * 8 + 's';
        flower.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        container.appendChild(flower);
    }
}

// Añadir efectos al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de entrada suave
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 1s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 300);
    
    // Crear flores de fondo
    createBackgroundFlowers();
    
    // Crear partículas de fondo sutiles
    createBackgroundParticles();
});

// Función para partículas de fondo sutiles
function createBackgroundParticles() {
    const particlesContainer = document.getElementById('particles');
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = 'rgba(255, 215, 0, 0.2)';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.animationDuration = '10s';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 10000);
    }, 4000);
}

// Añadir efecto hover al botón
document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.surprise-button');
    
    button.addEventListener('mouseenter', function() {
        if (!surpriseShown) {
            // Pequeña animación de anticipación
            this.style.animation = 'bounce 0.6s ease-in-out';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.animation = '';
    });
});

// Función para resetear la sorpresa (opcional, para testing)
function resetSurprise() {
    surpriseShown = false;
    const content = document.querySelector('.content');
    const surpriseContent = document.getElementById('surpriseContent');
    
    content.style.transform = 'scale(1)';
    content.style.opacity = '1';
    surpriseContent.classList.remove('show');
}