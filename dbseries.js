/*
  Base de datos de series de Sirma TV: serie > temporadas > capítulos.
  El "id" de cada serie no se puede repetir, y el "id" de cada capítulo
  no se puede repetir dentro de su serie.
  "link" admite enlaces de MEGA (https://mega.nz/file/ID#CLAVE) y de YouTube.

  La serie incluida es de prueba: reúne cortos libres de Blender Foundation.
*/
const series = [
  {
    id: 1,
    nombre: "Padre de Familia",
    miniatura: "https://img.youtube.com/vi/eRsGyueVLvQ/hqdefault.jpg",
    resumen: "Serie de demostración para probar temporadas y capítulos.",
    estrellas: 5,
    temporadas: [
      {
        numero: 1,
        capitulos: [
          {
            id: 1, numero: 1, nombre: "El desempleado",
            link: "https://mega.nz/file/o5Jy1bBT#azv2saRAFNB6wtPViz7DSMnFQkR6__mAMHuyGyquqko",
            miniatura: "https://seriesynovelas.org/padre-de-familia-capitulos-completos/",
            duracion: "10 min"
          },
          {
            id: 2, numero: 2, nombre: "El Tele-Adicto",
            link: "https://mega.nz/file/xg5lzYzI#fUCUh5IMDxA4VsM15x3FbgFCQmXY9Ol3nMSZor7vu60",
            miniatura: "https://img.youtube.com/vi/eRsGyueVLvQ/mqdefault.jpg",
            duracion: "15 min"
          }
        ]
      },
      {
        numero: 2,
        capitulos: [
          {
            id: 3, numero: 1, nombre: "Tears of Steel",
            link: "https://www.youtube.com/watch?v=R6MlUcmOul8",
            miniatura: "https://img.youtube.com/vi/R6MlUcmOul8/mqdefault.jpg",
            duracion: "12 min"
          }
        ]
      }
    ]
  }
];
