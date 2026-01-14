// Proyectos
const projects = [
    {
        title: "Happy Feet Veterinaria",
        description: "Aplicación java en consola para gestión de veterinaria con menú para diferentes opciones de usuarios y panel administrativo.",
        image: "./recursos/veterinaria.png",
        url: "https://github.com/WbeimarV/HappyFeet_Veterinaria",
        tags: ["Java", "MySQL"]
    },
    {
        title: "Logitrack",
        description: "Aplicación desarrollada en Spring Boot que permite gestionar inventarios, productos, bodegas y movimientos de mercancía de forma eficiente.",
        image: "./recursos/inventario.png",
        url: "https://github.com/WbeimarV/logitrack",
        tags: ["Spring Boot", "Spring Security", "MySQL", "Swagger"]
    },
    {
        title: "Acme Bank",
        description: "Simulación de plataforma bancaria que permite registrarse y gestionar diversas operaciones financieras como consignaciones, retiros, pagos.",
        image: "./recursos/banco.png",
        url: "https://github.com/jesusolarte12/ProyectoAcmeback_Javascript_OlarteJesusVegaWbeimar",
        tags: ["HTML", "CSS", "JavaScript", "Firebase"]
    }
];

let currentProject = 0;
let autoSlideInterval;

// Función para mostrar proyecto
function showProject(index) {
    if (index < 0) {
        currentProject = projects.length - 1;
    } else if (index >= projects.length) {
        currentProject = 0;
    } else {
        currentProject = index;
    }

    const project = projects[currentProject];
    const projectCard = document.querySelector('.project-card');

    projectCard.style.animation = 'none';
    setTimeout(() => {
        projectCard.innerHTML = `
    <a href="${project.url}" target="_blank" rel="noopener noreferrer">
        <img src="${project.image}" alt="${project.title}" class="project-image">
    </a>
    <div class="project-info">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
    </div>
`;

        projectCard.style.animation = 'fadeIn 0.5s ease';
    }, 50);
}

// Función para iniciar auto-slide
function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
        showProject(currentProject + 1);
    }, 15000);
}

// Función para detener auto-slide
function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
}

// Event listeners para botones de navegación
document.querySelector('.slider-btn.prev').addEventListener('click', () => {
    showProject(currentProject - 1);
    startAutoSlide();
});

document.querySelector('.slider-btn.next').addEventListener('click', () => {
    showProject(currentProject + 1);
    startAutoSlide();
});

// Iniciar auto-slide al cargar la página
window.addEventListener('load', () => {
    showProject(0);
    startAutoSlide();
});

// Toggle de tema
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Manejo del formulario de contacto
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Construir el mailto
    const mailtoLink = `mailto:wbeimarvegagmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
    )}`;

    // Abrir cliente de correo
    window.location.href = mailtoLink;

    // Opcional: Mostrar mensaje de confirmación
    alert('Se abrirá tu cliente de correo para enviar el mensaje.');

    // Limpiar formulario
    contactForm.reset();
});

// Añadir clase active al menú según scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Animación de entrada para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar secciones
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});