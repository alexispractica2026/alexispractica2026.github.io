// Datos detallados de Noticias y Actividades - Escuela García Hurtado de Mendoza
const newsData = {
  feria: {
    badge: "Medioambiente y Ciencias",
    date: "Actividad Escolar",
    title: "Forjadores Ambientales y Feria Científica Escolar",
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Nuestros estudiantes de <strong>Kínder a 8° Año Básico</strong> junto al Taller de Forjadores Ambientales presentaron proyectos orientados al cuidado y preservación del entorno natural y cultural de Rahue Alto y Osorno.</p>
      <p class="mb-4">La actividad reflejó nuestro sello institucional de responsabilidad y conciencia crítica frente al cuidado del medioambiente, integrando a estudiantes, docentes y apoderados.</p>
    `
  },
  folclor: {
    badge: "Cultura y Comunidad",
    date: "Vida Escolar",
    title: "Formación Ciudadana, Arte y Participación Comunitaria",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Con gran entusiasmo de toda la comunidad de la <strong>Escuela García Hurtado de Mendoza</strong> en Rahue Alto, realizamos muestras artísticas, culturales y de convivencia escolar.</p>
      <p class="text-slate-700">Promovemos espacios de respeto a la diversidad, interculturalidad, inclusión social y participación activa con nuestra comuna de Osorno.</p>
    `
  },
  deporte: {
    badge: "Deporte y Recreación",
    date: "Talleres Extraescolares",
    title: "Deporte Escolar: Gimnasia Rítmica, Futsal y Básquetbol",
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1000&q=80",
    content: `
      <p class="mb-4">Nuestros talleres extraprogramáticos de <strong>Gimnasia Rítmica, Futsal niños y niñas, y Básquetbol</strong> fortalecen la vida sana, el trabajo en equipo y el desarrollo integral en todas sus dimensiones: física, cognitiva, emocional y valórica.</p>
      <p class="text-slate-700">Invitamos a nuestras y nuestros estudiantes a sumarse con entusiasmo a cada disciplina durante el año escolar.</p>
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

  // Pestañas de Horarios Escolares (Lunes a Jueves / Viernes)
  const scheduleBtns = document.querySelectorAll(".schedule-tab-btn");
  const schedulePanels = document.querySelectorAll(".schedule-panel");

  scheduleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-schedule");

      scheduleBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      schedulePanels.forEach(panel => {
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
});

// Funciones Globales para Modal de Noticias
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

// Cerrar modal con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeNewsModal();
  }
});
