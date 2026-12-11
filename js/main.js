// Datos detallados de Noticias y Actividades - Escuela García Hurtado de Mendoza
const newsData = {
  feria: {
    badge: "Académico y Ciencias",
    date: "14 de Octubre",
    title: "Feria Científica y Tecnológica Escolar 2026",
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Nuestros estudiantes de <strong>1° a 8° Año Básico</strong> presentaron más de 30 proyectos experimentales orientados al cuidado del entorno natural de la Provincia de Osorno, energías limpias y robótica educativa.</p>
      <p class="mb-4">La muestra contó con la participación activa de apoderados, docentes del Departamento de Ciencias y representantes de establecimientos municipales de la comuna.</p>
      <ul class="list-disc pl-5 space-y-1 text-slate-700">
        <li><strong>Primer Ciclo:</strong> Huertos escolares sustentables y reciclaje creativo.</li>
        <li><strong>Segundo Ciclo:</strong> Calidad del agua del río Rahue y prototipos de automatización.</li>
      </ul>
    `
  },
  folclor: {
    badge: "Cultura y Tradiciones",
    date: "12 de Septiembre",
    title: "Muestra Folclórica y Celebración de Fiestas Patrias",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Con gran entusiasmo y orgullo por nuestras raíces, toda la comunidad de la <strong>Escuela García Hurtado de Mendoza</strong> participó en la tradicional Muestra Folclórica en el gimnasio del establecimiento.</p>
      <p class="mb-4">Desde Educación Parvularia (NT1-NT2) hasta 8° Básico presentaron cuadros de danzas tradicionales de la zona norte, centro, sur e insular de Chile.</p>
      <p class="text-slate-700">Agradecemos el compromiso de las familias, el Centro General de Padres y Apoderados y nuestros talleres artísticos por hacer de esta jornada una fiesta inolvidable.</p>
    `
  },
  deporte: {
    badge: "Deporte y Vida Sana",
    date: "28 de Agosto",
    title: "Campeonato Interescolar de Futsal y Atletismo en Osorno",
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Nuestras selecciones deportivas de futsal y atletismo representaron con excelencia los colores azul marino, amarillo y rojo en los Juegos Deportivos Escolares de Osorno.</p>
      <p class="mb-4">Destacamos el compañerismo, el juego limpio y el esfuerzo constante de nuestros estudiantes junto a sus profesores de Educación Física y Salud.</p>
      <p class="text-slate-700">Los talleres deportivos continúan funcionando de lunes a viernes en horario de extensión JEC.</p>
    `
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // Pestañas de Niveles Educativos
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab");

      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      tabPanels.forEach(panel => {
        if (panel.id === targetId) {
          panel.classList.add("active");
        } else {
          panel.classList.remove("active");
        }
      });
    });
  });

  // Formulario de Contacto Principal
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactFeedback.classList.remove("hidden");
      contactForm.reset();
      setTimeout(() => {
        contactFeedback.classList.add("hidden");
      }, 6000);
    });
  }

  // Formulario de Admisión Modal
  const admissionForm = document.getElementById("admission-form");
  const admissionFeedback = document.getElementById("admission-feedback");

  if (admissionForm) {
    admissionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      admissionFeedback.classList.remove("hidden");
      admissionForm.reset();
    });
  }

  // Formulario Boletín
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletterFeedback.classList.remove("hidden");
      newsletterForm.reset();
      setTimeout(() => {
        newsletterFeedback.classList.add("hidden");
      }, 5000);
    });
  }
});

// Funciones Globales para Modales
function openAdmissionModal(preselectedLevel = "") {
  const modal = document.getElementById("admission-modal");
  const feedback = document.getElementById("admission-feedback");
  const select = document.getElementById("admission-level");

  if (feedback) feedback.classList.add("hidden");
  if (select && preselectedLevel) {
    select.value = preselectedLevel;
  }
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
}

function closeAdmissionModal() {
  const modal = document.getElementById("admission-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
}

function openNewsModal(newsKey) {
  const data = newsData[newsKey];
  if (!data) return;

  document.getElementById("news-modal-badge").textContent = data.badge;
  document.getElementById("news-modal-date").textContent = data.date;
  document.getElementById("news-modal-title").textContent = data.title;
  document.getElementById("news-modal-img").src = data.image;
  document.getElementById("news-modal-content").innerHTML = data.content;

  const modal = document.getElementById("news-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeNewsModal() {
  const modal = document.getElementById("news-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
}

// Cerrar modales con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAdmissionModal();
    closeNewsModal();
  }
});
