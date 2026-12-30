/*
  Base de datos de películas de Sirma TV.
  Para añadir una película, copia un bloque { ... }, pégalo dentro de la lista
  y cambia sus datos. El "id" no se puede repetir.

  "link" admite:
    MEGA:    https://mega.nz/file/ID#CLAVE
    YouTube: https://www.youtube.com/watch?v=ID

  Los registros de prueba son cortos libres de Blender Foundation (Creative Commons).
*/
const peliculas = [
  {
    id: 1,
    nombre: "Avengers: Doomsday",
    link: "https://mega.nz/file/XCBECbAL#EQa_sf99tUrpApCMFM7zRxBcPXiJCu3fU7L6ZFbWVLE",
    miniatura: "https://mega.nz/embed/3eQ0EBpS#jpf33ibvDK1PSKiYB8_Q7c6UAh-e-sEGLwg0-qiO3pY",
    resumen: "Un conejo enorme y pacífico decide dar una lección a tres roedores que lo molestan.",
    estrellas: 5,
    duracion: "120 min",
    anio: 2008,
    genero: "super héroes"
  },
  {
    id: 2,
    nombre: "Sintel",
    link: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
    miniatura: "https://mega.nz/embed/3eQ0EBpS#jpf33ibvDK1PSKiYB8_Q7c6UAh-e-sEGLwg0-qiO3pY",
    resumen: "Una joven emprende un largo viaje en busca del pequeño dragón que perdió.",
    estrellas: 5,
    duracion: "15 min",
    anio: 2010,
    genero: "Animación / Fantasía"
  },
  {
    id: 3,
    nombre: "Tears of Steel",
    link: "https://www.youtube.com/watch?v=R6MlUcmOul8",
    miniatura: "https://img.youtube.com/vi/R6MlUcmOul8/hqdefault.jpg",
    resumen: "Un grupo de guerreros y científicos intenta salvar el mundo de unos robots.",
    estrellas: 3,
    duracion: "12 min",
    anio: 2012,
    genero: "Ciencia ficción"
  },
  {
    id: 4,
    nombre: "El guerrero de las tinieblas",
    link: "https://youtu.be/JNwcFxdNncM?si=tZyQ89YyFRYBnuiq",
    miniatura: "https://i.ytimg.com/vi/RgTXuXs0WOU/sddefault.jpg?v=68b08f42",
    resumen: "una película de fantasía oscura, acción y ciencia ficción dirigida por Graham Baker y protagonizada por Christopher Lambert y Rhona Mitra. ",
    estrellas: 5,
    duracion: "12 min",
    anio: 2012,
    genero: "Ciencia ficción"
},
{
    id: 5,
    nombre: "Son Como niños",
    link: "https://youtu.be/IQ-9GPJZM7Q?si=hNcVYgi0BG_hNo7u",
    miniatura: "https://i.ytimg.com/vi/UUcNUfKtfDY/sddefault.jpg",
    resumen: "una película de fantasía oscura, acción y ciencia ficción dirigida por Graham Baker y protagonizada por Christopher Lambert y Rhona Mitra. ",
    estrellas: 4,
    duracion: "104 min",
    anio: 2012,
    genero: "Comedia"
},
  {
    id: 6,
    nombre: "Big Buck Bunny",
    link: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    miniatura: "https://img.youtube.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
    resumen: "Un conejo enorme y pacífico decide dar una lección a tres roedores que lo molestan.",
    estrellas: 5,
    duracion: "10 min",
    anio: 2008,
    genero: "Animación / Comedia"
  },
  {
    id: 7,
    nombre: "Sintel",
    link: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
    miniatura: "https://img.youtube.com/vi/eRsGyueVLvQ/hqdefault.jpg",
    resumen: "Una joven emprende un largo viaje en busca del pequeño dragón que perdió.",
    estrellas: 5,
    duracion: "15 min",
    anio: 2010,
    genero: "Animación / Fantasía"
  },
  {
    id: 8,
    nombre: "Tears of Steel",
    link: "https://www.youtube.com/watch?v=R6MlUcmOul8",
    miniatura: "https://img.youtube.com/vi/R6MlUcmOul8/hqdefault.jpg",
    resumen: "Un grupo de guerreros y científicos intenta salvar el mundo de unos robots.",
    estrellas: 3,
    duracion: "12 min",
    anio: 2012,
    genero: "Ciencia ficción"
  },
  {
    id: 9,
    nombre: "El guerrero de las tinieblas",
    link: "https://youtu.be/JNwcFxdNncM?si=tZyQ89YyFRYBnuiq",
    miniatura: "https://i.ytimg.com/vi/RgTXuXs0WOU/sddefault.jpg?v=68b08f42",
    resumen: "una película de fantasía oscura, acción y ciencia ficción dirigida por Graham Baker y protagonizada por Christopher Lambert y Rhona Mitra. ",
    estrellas: 5,
    duracion: "12 min",
    anio: 2012,
    genero: "Ciencia ficción"
},
{
    id: 10,
    nombre: "Son Como niños",
    link: "https://youtu.be/IQ-9GPJZM7Q?si=hNcVYgi0BG_hNo7u",
    miniatura: "https://i.ytimg.com/vi/UUcNUfKtfDY/sddefault.jpg",
    resumen: "una película de fantasía oscura, acción y ciencia ficción dirigida por Graham Baker y protagonizada por Christopher Lambert y Rhona Mitra. ",
    estrellas: 4,
    duracion: "104 min",
    anio: 2012,
    genero: "Comedia"
}  
];
