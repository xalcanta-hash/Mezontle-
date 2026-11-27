
// ========================================
// MEZONTLE - FUNCIONES DE LA APLICACIÓN
// ========================================


// 1. EVENTOS DE DEMOSTRACIÓN

const events = [
    {
        id: 1,
        title: "Purple Night Experience",
        category: "Fiestas",
        date: "12 DIC 2026",
        place: "Ciudad de México",
        price: "$350 MXN",
        description: "Una noche de música, luces y una atmósfera especial para disfrutar con amigos.",
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900"
    },
    {
        id: 2,
        title: "Electric Music Festival",
        category: "Festivales",
        date: "19 DIC 2026",
        place: "Toluca, Estado de México",
        price: "$500 MXN",
        description: "Un festival lleno de música electrónica, energía y experiencias visuales.",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900"
    },
    {
        id: 3,
        title: "Urban Beats",
        category: "Música",
        date: "26 DIC 2026",
        place: "Ciudad de México",
        price: "$280 MXN",
        description: "Una experiencia musical inspirada en los sonidos urbanos y el reguetón.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900"
    },
    {
        id: 4,
        title: "Midnight Sessions",
        category: "Fiestas",
        date: "09 ENE 2027",
        place: "Puebla, México",
        price: "$300 MXN",
        description: "Disfruta una noche especial con música y una atmósfera única.",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900"
    },
    {
        id: 5,
        title: "Sound & Lights",
        category: "Experiencias",
        date: "16 ENE 2027",
        place: "Querétaro, México",
        price: "$420 MXN",
        description: "Una experiencia inmersiva que combina música, iluminación y arte visual.",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900"
    },
    {
        id: 6,
        title: "Neon Festival",
        category: "Festivales",
        date: "23 ENE 2027",
        place: "Guadalajara, México",
        price: "$450 MXN",
        description: "Un encuentro musical con ambiente neón y diferentes propuestas musicales.",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
    }
];


// 2. ELEMENTOS HTML

const homeEvents = document.getElementById("home-events");
const allEvents = document.getElementById("all-events");
const favoriteEvents = document.getElementById("favorite-events");
const emptyFavorites = document.getElementById("empty-favorites");

const modal = document.getElementById("event-modal");
const audio = new Audio();

let currentEvent = null;
let currentTrack = -1;
let toastTimer;


// 3. FAVORITOS

function loadFavorites() {
    try {
        const data = JSON.parse(
            localStorage.getItem("mezontleFavorites")
        );

        if (!Array.isArray(data)) return [];

        return data.filter(id =>
            events.some(event => event.id === id)
        );

    } catch (error) {
        return [];
    }
}

let favorites = loadFavorites();


function saveFavorites() {
    try {
        localStorage.setItem(
            "mezontleFavorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        showToast("No fue posible guardar tus favoritos.");
    }
}


function toggleFavorite(id) {

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Eliminado de favoritos");
    } else {
        favorites.push(id);
        showToast("Agregado a tus favoritos ♡");
    }

    saveFavorites();

    renderHomeEvents();
    renderAllEvents();
    renderFavorites();

    if (currentEvent === id && modal.classList.contains("show")) {
        updateFavoriteModal();
    }
}


// 4. CREAR TARJETAS

function createEventCard(event) {

    const isFavorite = favorites.includes(event.id);

    return `
        <article class="event-card">

            <div class="event-image">

                <img
                    src="${event.image}"
                    alt="${event.title}"
                    loading="lazy"
                >

                <span class="event-tag">
                    ${event.category}
                </span>

                <button
                    class="favorite-button ${isFavorite ? "saved" : ""}"
                    data-favorite="${event.id}"
                    aria-label="Guardar en favoritos"
                    aria-pressed="${isFavorite}"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div class="event-info">

                <h3>${event.title}</h3>

                <div class="event-meta">
                    <span>◷ ${event.date}</span>
                    <span>⌖ ${event.place}</span>
                </div>

                <div class="event-bottom">
                    <span class="event-price">${event.price}</span>

                    <button
                        class="details-button"
                        data-details="${event.id}"
                    >
                        Ver detalles →
                    </button>
                </div>

            </div>

        </article>
    `;
}


// 5. MOSTRAR EVENTOS

function renderHomeEvents() {

    if (!homeEvents) return;

    homeEvents.innerHTML = events
        .slice(0, 3)
        .map(createEventCard)
        .join("");
}


function renderAllEvents() {

    if (!allEvents) return;

    const search = document
        .getElementById("event-search")
        .value.toLowerCase()
        .trim();

    const category = document
        .getElementById("event-filter")
        .value;

    const filtered = events.filter(event => {

        const matchesSearch =
            event.title.toLowerCase().includes(search) ||
            event.place.toLowerCase().includes(search) ||
            event.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "Todos" ||
            event.category === category;

        return matchesSearch && matchesCategory;
    });

    allEvents.innerHTML = filtered.length
        ? filtered.map(createEventCard).join("")
        : `
            <div class="empty-state show">
                <div>⌕</div>
                <h2>No encontramos resultados</h2>
                <p>Prueba con otra búsqueda.</p>
            </div>
        `;

    document.getElementById("results").textContent =
        `${filtered.length} eventos encontrados`;
}


function renderFavorites() {

    if (!favoriteEvents) return;

    const savedEvents = events.filter(event =>
        favorites.includes(event.id)
    );

    favoriteEvents.innerHTML = savedEvents
        .map(createEventCard)
        .join("");

    emptyFavorites.classList.toggle(
        "show",
        savedEvents.length === 0
    );
}


// 6. CAMBIAR ENTRE SECCIONES

const pageNames = {
    inicio: "Inicio",
    explorar: "Explorar eventos",
    musica: "Música",
    favoritos: "Favoritos",
    campana: "Luisito x Mezontle"
};


function navigateTo(pageName) {

    const page = document.getElementById(pageName);

    if (!page) return;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    page.classList.add("active");

    document.querySelectorAll("[data-page]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    document.getElementById("current-page").textContent =
        pageNames[pageName] || "Mezontle";

    if (pageName === "explorar") {
        renderAllEvents();
    }

    if (pageName === "favoritos") {
        renderFavorites();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// 7. ABRIR EVENTOS

function openEvent(id) {

    const event = events.find(item => item.id === id);

    if (!event) return;

    currentEvent = id;

    document.getElementById("modal-image").src = event.image;
    document.getElementById("modal-image").alt = event.title;

    document.getElementById("modal-category").textContent =
        event.category.toUpperCase();

    document.getElementById("modal-title").textContent =
        event.title;

    document.getElementById("modal-description").textContent =
        event.description;

    document.getElementById("modal-date").textContent =
        "◷ " + event.date;

    document.getElementById("modal-place").textContent =
        "⌖ " + event.place;

    document.getElementById("modal-price").textContent =
        event.price;

    updateFavoriteModal();

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}


function updateFavoriteModal() {

    const button = document.getElementById("modal-favorite");

    const saved = favorites.includes(currentEvent);

    button.textContent = saved
        ? "♥ Quitar de favoritos"
        : "♡ Guardar favorito";
}


function closeModal() {

    modal.classList.remove("show");
    document.body.style.overflow = "";
}


// 8. MENSAJES

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// 9. NAVEGACIÓN Y BOTONES GENERALES

document.addEventListener("click", function(event) {

    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        event.preventDefault();
        navigateTo(pageButton.dataset.page);
        return;
    }

    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {

        document.getElementById("event-filter").value =
            categoryButton.dataset.category;

        document.getElementById("event-search").value = "";

        navigateTo("explorar");
        renderAllEvents();

        return;
    }

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.favorite));
        return;
    }

    const detailsButton = event.target.closest("[data-details]");

    if (detailsButton) {
        openEvent(Number(detailsButton.dataset.details));
        return;
    }

    const playButton = event.target.closest("[data-play]");

    if (playButton) {
        playTrack(Number(playButton.dataset.play));
    }
});


// 10. BUSCADOR PRINCIPAL

document.getElementById("home-search-button")
    .addEventListener("click", function() {

        const value = document.getElementById("home-search").value;

        document.getElementById("event-search").value = value;

        navigateTo("explorar");
        renderAllEvents();
    });


document.getElementById("home-search")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            document.getElementById("home-search-button").click();
        }
    });


// 11. FILTROS DE EVENTOS

document.getElementById("event-search")
    .addEventListener("input", renderAllEvents);

document.getElementById("event-filter")
    .addEventListener("change", renderAllEvents);


// 12. VENTANA EMERGENTE

document.getElementById("modal-close")
    .addEventListener("click", closeModal);


modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }
});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }
});


document.getElementById("modal-favorite")
    .addEventListener("click", function() {

        if (currentEvent !== null) {
            toggleFavorite(currentEvent);
        }
    });


// 13. REPRODUCTOR MUSICAL

const tracks = [
    {
        title: "Urban Nights",
        artist: "Mezontle Mix",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Electric Dreams",
        artist: "Mezontle Mix",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Good Energy",
        artist: "Mezontle Mix",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];


const playToggle = document.getElementById("play-toggle");
const progressBar = document.getElementById("song-progress");


function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return minutes + ":" + String(remaining).padStart(2, "0");
}


async function playTrack(index) {

    if (index < 0 || index >= tracks.length) return;

    if (currentTrack !== index) {

        currentTrack = index;

        audio.pause();
        audio.src = tracks[index].url;
        audio.load();

        document.getElementById("song-title").textContent =
            tracks[index].title;

        document.getElementById("song-artist").textContent =
            tracks[index].artist;

        progressBar.value = 0;
    }

    try {

        await audio.play();

        playToggle.textContent = "Ⅱ";

        showToast("Reproduciendo: " + tracks[index].title);

    } catch (error) {

        playToggle.textContent = "▶";

        showToast("No se pudo reproducir el audio. Revisa tu conexión.");
    }
}


function togglePlayback() {

    if (currentTrack === -1) {
        playTrack(0);
        return;
    }

    if (audio.paused) {

        audio.play()
            .then(() => {
                playToggle.textContent = "Ⅱ";
            })
            .catch(() => {
                showToast("No se pudo iniciar la reproducción.");
            });

    } else {

        audio.pause();
        playToggle.textContent = "▶";
    }
}


playToggle.addEventListener("click", togglePlayback);


audio.addEventListener("play", function() {
    playToggle.textContent = "Ⅱ";
});


audio.addEventListener("pause", function() {
    playToggle.textContent = "▶";
});


audio.addEventListener("timeupdate", function() {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        progressBar.value =
            (audio.currentTime / audio.duration) * 100;

        document.getElementById("time-current").textContent =
            formatTime(audio.currentTime);

        document.getElementById("time-total").textContent =
            formatTime(audio.duration);
    }
});


audio.addEventListener("loadedmetadata", function() {

    document.getElementById("time-total").textContent =
        formatTime(audio.duration);
});


audio.addEventListener("ended", function() {

    const next = (currentTrack + 1) % tracks.length;

    playTrack(next);
});


audio.addEventListener("error", function() {

    playToggle.textContent = "▶";

    showToast("No se pudo cargar la canción.");
});


progressBar.addEventListener("input", function() {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (Number(progressBar.value) / 100) * audio.duration;
    }
});


// 14. INICIAR LA APLICACIÓN

audio.volume = 0.7;

renderHomeEvents();
renderAllEvents();
renderFavorites();

navigateTo("inicio");

console.log("MEZONTLE: Aplicación cargada correctamente.");
