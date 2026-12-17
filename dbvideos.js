/* =====================================================================
   PLATINO · Base de datos de videos
   Para añadir un video, copia un bloque { ... } y cambia sus datos.

   megaLink : https://mega.nz/file/XXXXXXXX#CLAVE
   miniatura: enlace de MEGA a la imagen (mismo formato)
   categoria: Gaming, Música, Películas, Series, Educación, Deportes,
              Entretenimiento, Ciencia y Tecnología, Animales, Autos, Viajes
   duracion : "mm:ss" o "h:mm:ss"
   ===================================================================== */

const videos = [
    { id: "video001", titulo: "busty teen pocahontas jones fucks stepDaddy", categoria: "Familiar",
      megaLink: "https://mega.nz/file/WbomhAzR#TsdHL1O5elcbGM79fSX81i3nMc-7yuWvtYZ_HbtQs58", miniatura: "https://mega.nz/file/HLwS1ZCb#_7t5AWuT92qYccaK-WthEVYM3IiRC9SQmzu0RzQcYpg",
      likes: 1250, duracion: "14:32", descripcion: "Descubre el poder de los sueños." },
    { id: "video002", titulo: "Guarda de aeropuerto folla ", categoria: "Creampie",
      megaLink: "https://mega.nz/file/fL53HASD#WJ3k66QKW2bVGAKibziZxHdl3rRYGxkezK0X9c3C6n8", miniatura: "https://mega.nz/file/fLpE2bJb#XkZOMVud2ePYWQ2qoSGSSgczkGKSiiCAfHVV4tZlpUw",
      likes: 850, duracion: "15:20", descripcion: "Un recorrido por una ciudad futurista." },
    { id: "video003", titulo: "Peleo con mi hermano y terminamos follando", categoria: "Teen",
      megaLink: "https://mega.nz/file/SWYinDKa#3la6Dw3KwpPBkyfw2lBiI3Lg1WPMZLfy2XjlfhaEPg8", miniatura: "https://mega.nz/file/mfJUgBAT#_haWZkc_1Y76OID-_YsHNGJPlkD-Dd-mQhJ84xRvie8",
      likes: 2310, duracion: "22:05", descripcion: "Ejemplo de video de la categoría Gaming." },
    { id: "video004", titulo: "Luna Sophia masturbandose", categoria: "Teen",
      megaLink: "https://mega.nz/file/uSpUhC4T#VfztVPlmLQ4FSaBuefwSicSkHcjvVMhpFti80R3TKz4", miniatura: "https://mega.nz/file/TH4THBAD#5jyd4FpfYMH4ujED0T189hy48m6MK7ckKtBtRPg2aIk",
      likes: 1780, duracion: "04:12", descripcion: "Ejemplo de video de la categoría Música." },
    { id: "video005", titulo: "Milaya sotrudnica Guarda de Seguridad Follada", categoria: "Creampie",
      megaLink: "https://mega.nz/file/uSpUhC4T#VfztVPlmLQ4FSaBuefwSicSkHcjvVMhpFti80R3TKz4", miniatura: "https://mega.nz/file/WLoGEAJA#Kz_CerIktAtw72K8h20sL6goLOu3gn0dvC-3m1FiWmQ",
      likes: 940, duracion: "1:32:10", descripcion: "Ejemplo de video de la categoría Películas." },
    { id: "video006", titulo: "Padrastro folla a su hijastra asiatica", categoria: "Familiar",
      megaLink: "https://mega.nz/file/KGY0xbKA#CRHl2S31f6rfZKm-kt1MvKfrM7ZsxvS7IEHVO6gTJac", miniatura: "https://mega.nz/file/LXZhlS5R#U-1bOOWNQ8SH1orXdxTZf3jwGVRgWKp6BJ-ugbH3ouE",
      likes: 1105, duracion: "42:18", descripcion: "Ejemplo de video de la categoría Series." },
    { id: "video007", titulo: "tres estudiantes contra profesor", categoria: "Estudiante",
      megaLink: "https://mega.nz/file/jGYAWBQT#hGoNbH28glpyTKMru7P18EuEk0x0e6ksH7XuJveq7qA", miniatura: "https://mega.nz/file/jGYAWBQT#hGoNbH28glpyTKMru7P18EuEk0x0e6ksH7XuJveq7qA",
      likes: 620, duracion: "10:03", descripcion: "Ejemplo de video de la categoría Educación." },
    { id: "video008", titulo: "Los mejores goles de la temporada", categoria: "Teen",
      megaLink: "https://mega.nz/file/vOJWDTjZ#WznIBSX9TtYS0pO5avQPpkUCfFWlP3kj5RghjvPsHP8", miniatura: "https://mega.nz/file/WCpSWY4J#ujPROKjfdDgiPD-fIvK7yIPAQxl-l2VrPB5AWX7fKlQ",
      likes: 3050, duracion: "08:47", descripcion: "Ejemplo de video de la categoría Deportes." },
    { id: "video009", titulo: "Hermosa europea Follada", categoria: "Teen",
      megaLink: "https://mega.nz/file/7KgRmQiZ#ggFKKUqmh3li9PAMX7EWZAygS7d9JbaEI70jWlPtWXE", miniatura: "https://mega.nz/file/2Xx0jZaD#iZS4jN4u7SKd7xvfGDiNTDw9SMIfiuRcS5asOZ2n5cE",
      likes: 1490, duracion: "12:56", descripcion: "Ejemplo de video de la categoría Ciencia y Tecnología." },
    { id: "video010", titulo: " Me cogi a mi vecina por atras", categoria: "Creampie",
      megaLink: "https://mega.nz/file/aXZBHCTL#svzSqjhWDLcSI8s0-D5l-cv0UaOXIOtcmt51zoWSMAs", miniatura: "https://mega.nz/file/DTBAnTgZ#h0dZZQBO_k_1dbY7hF3M8PUtzU5qgSaqNeYiiSLM9fk",
      likes: 4200, duracion: "03:25", descripcion: "Ejemplo de video de la categoría Animales." },
    { id: "video011", titulo: "Clásicos sobre ruedas", categoria: "Caseros",
      megaLink: "https://mega.nz/file/CHJz2CwL#zbseuZmCzB1x6wkquiCEzkJ-V1JwAcuCYXwUp6FCayY", miniatura: "https://mega.nz/file/nexDSZzS#Ro9IrnNMV2Op0tcI6TU_xgpjc9cGgf2j171W8tTbR5A",
      likes: 730, duracion: "18:40", descripcion: "Ejemplo de video de la categoría Autos." },
    { id: "video012", titulo: "Morena de tetas pequeñas tiene un desao sexual", categoria: "Caseros",
      megaLink: "https://mega.nz/file/ufwGkTTb#y2C0k9M36Ylskxefh6YxLW8_pIPoJM6pWPrzpHlhWEo", miniatura: "https://mega.nz/file/yDhTBRzC#xgBWiwaXt_ttVXLIJxoHtY1J7M8N0JnKNnvsgghykvg",
      likes: 1320, duracion: "16:09", descripcion: "Ejemplo de video de la categoría Viajes." }
];


/* =====================================================================
   Funciones compartidas por Index.html y Reproductor.html
   (no necesitas tocarlas para añadir videos)
   ===================================================================== */

const Platino = (() => {
    const MEGAJS = "https://cdn.jsdelivr.net/npm/megajs@1.3.10/dist/main.browser-es.mjs";

    // Mezcla Fisher-Yates: devuelve una copia en orden aleatorio.
    function mezclar(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    // Reconoce enlaces de archivo de MEGA (formato actual y antiguo).
    function leerEnlaceMega(url) {
        const m = String(url || "").trim().match(
            /^https:\/\/mega(?:\.co)?\.nz\/(?:(?:file|embed)\/([\w-]+)#|(?:embed)?#!([\w-]+)!)([\w-]+)$/);
        return m ? { id: m[1] || m[2], clave: m[3] } : null;
    }

    function crear(etiqueta, clase, texto) {
        const el = document.createElement(etiqueta);
        if (clase) el.className = clase;
        if (texto !== undefined) el.textContent = texto;
        return el;
    }

    /* ---------- Miniaturas ----------
       Un enlace de MEGA no sirve como src de <img>: el archivo está cifrado.
       Se descarga y descifra con la librería megajs. */
    const cache = new Map();
    let libreria, activas = 0;
    const cola = [];

    function turno(tarea) {           // máximo 3 descargas a la vez
        return new Promise((ok, mal) => {
            cola.push(() => tarea().then(ok, mal).finally(() => { activas--; avanzar(); }));
            avanzar();
        });
    }
    function avanzar() {
        while (activas < 3 && cola.length) { activas++; cola.shift()(); }
    }

    async function descargarImagen(url) {
        libreria = libreria || import(MEGAJS).catch(e => { libreria = null; throw e; });
        const { File: ArchivoMega } = await libreria;
        const archivo = ArchivoMega.fromURL(url);
        await archivo.loadAttributes();
        const datos = await archivo.downloadBuffer();
        const tipo = /\.png$/i.test(archivo.name) ? "image/png"
                   : /\.webp$/i.test(archivo.name) ? "image/webp"
                   : /\.gif$/i.test(archivo.name) ? "image/gif" : "image/jpeg";
        return URL.createObjectURL(new Blob([datos], { type: tipo }));
    }

    function obtenerImagen(url) {
        if (!leerEnlaceMega(url)) return Promise.resolve(url);  // imagen normal
        if (!cache.has(url)) {
            const promesa = turno(() => descargarImagen(url));
            promesa.catch(() => cache.delete(url));
            cache.set(url, promesa);
        }
        return cache.get(url);
    }

    const observador = "IntersectionObserver" in window
        ? new IntersectionObserver(entradas => entradas.forEach(e => {
              if (e.isIntersecting) { observador.unobserve(e.target); e.target.cargar(); }
          }), { rootMargin: "200px" })
        : null;

    // Portada con degradado; la imagen la cubre cuando termina de cargar.
    function miniatura(video, conDuracion) {
        const caja = crear("div", "miniatura");
        caja.append(crear("span", "miniatura-texto", video.categoria));

        const url = video.miniatura;
        if (url && url !== "ENLACE_MINIATURA_MEGA") {
            caja.cargar = async () => {
                try {
                    const img = new Image();
                    img.alt = "";
                    img.onload = () => caja.classList.add("cargada");
                    img.onerror = () => img.remove();
                    img.src = await obtenerImagen(url);
                    caja.prepend(img);
                } catch (error) {
                    console.warn("No se pudo cargar la miniatura de " + video.id, error);
                }
            };
            observador ? observador.observe(caja) : caja.cargar();
        }
        if (conDuracion) caja.append(crear("span", "duracion", video.duracion));
        return caja;
    }

    function enlaceVideo(video) {
        return "Reproductor.html?id=" + encodeURIComponent(video.id);
    }

    return { mezclar, leerEnlaceMega, crear, miniatura, enlaceVideo };
})();
