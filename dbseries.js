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
    miniatura: "https://imgs.search.brave.com/6mUzCTj_0Wx9026BuZEqLHaBooRucZEoYbP4i2cnOTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vo/LWpPbG5rU29KZmlh/QlNTVTVBbUdIeEZz/Nzg3ay1lZF9jYzRy/N011TlItOFp0RGlr/dEtDdEpaTHNGZVlG/NGp1blF3WGpqaFBy/U3YyRTF2V2M1Rkg0/dEhTelctMWJHUjRE/aFdzZkNEVUdXZEJL/VmJTMHhNM3ZMX2xY/aURVU21zZ3BWZ3Mx/UXVMWERtZDhEL3M2/NDAvRmFtaWx5LUd1/eS1TZWFzb24tMTQt/RXBpc29kZS02LVBl/dGVyLXMtU2lzdGVy/LmpwZw",
    resumen: "Serie de demostración para probar temporadas y capítulos.",
    estrellas: 5,
    temporadas: [
      {
        numero: 1,
        capitulos: [
          {
            id: 1, numero: 1, nombre: "El desempleado",
            link: "https://mega.nz/file/o5Jy1bBT#azv2saRAFNB6wtPViz7DSMnFQkR6__mAMHuyGyquqko",
            miniatura: "https://imgs.search.brave.com/6mUzCTj_0Wx9026BuZEqLHaBooRucZEoYbP4i2cnOTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vo/LWpPbG5rU29KZmlh/QlNTVTVBbUdIeEZz/Nzg3ay1lZF9jYzRy/N011TlItOFp0RGlr/dEtDdEpaTHNGZVlG/NGp1blF3WGpqaFBy/U3YyRTF2V2M1Rkg0/dEhTelctMWJHUjRE/aFdzZkNEVUdXZEJL/VmJTMHhNM3ZMX2xY/aURVU21zZ3BWZ3Mx/UXVMWERtZDhEL3M2/NDAvRmFtaWx5LUd1/eS1TZWFzb24tMTQt/RXBpc29kZS02LVBl/dGVyLXMtU2lzdGVy/LmpwZw",
            duracion: "22 min"
          },
          {
            id: 2, numero: 2, nombre: "El Tele-Adicto",
            link: "https://mega.nz/file/xg5lzYzI#fUCUh5IMDxA4VsM15x3FbgFCQmXY9Ol3nMSZor7vu60",
            miniatura: "https://imgs.search.brave.com/6mUzCTj_0Wx9026BuZEqLHaBooRucZEoYbP4i2cnOTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vo/LWpPbG5rU29KZmlh/QlNTVTVBbUdIeEZz/Nzg3ay1lZF9jYzRy/N011TlItOFp0RGlr/dEtDdEpaTHNGZVlG/NGp1blF3WGpqaFBy/U3YyRTF2V2M1Rkg0/dEhTelctMWJHUjRE/aFdzZkNEVUdXZEJL/VmJTMHhNM3ZMX2xY/aURVU21zZ3BWZ3Mx/UXVMWERtZDhEL3M2/NDAvRmFtaWx5LUd1/eS1TZWFzb24tMTQt/RXBpc29kZS02LVBl/dGVyLXMtU2lzdGVy/LmpwZw",
            duracion: "22 min"
          },
          {
            id: 3, numero: 3, nombre: "El Tele-Adicto",
            link: "https://mega.nz/file/N4pH2CxZ#fNSsLAncGouWH2NJQl4o-4i9FdDEAsxfE_IrCv-9kSg",
            miniatura: "https://imgs.search.brave.com/6mUzCTj_0Wx9026BuZEqLHaBooRucZEoYbP4i2cnOTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vo/LWpPbG5rU29KZmlh/QlNTVTVBbUdIeEZz/Nzg3ay1lZF9jYzRy/N011TlItOFp0RGlr/dEtDdEpaTHNGZVlG/NGp1blF3WGpqaFBy/U3YyRTF2V2M1Rkg0/dEhTelctMWJHUjRE/aFdzZkNEVUdXZEJL/VmJTMHhNM3ZMX2xY/aURVU21zZ3BWZ3Mx/UXVMWERtZDhEL3M2/NDAvRmFtaWx5LUd1/eS1TZWFzb24tMTQt/RXBpc29kZS02LVBl/dGVyLXMtU2lzdGVy/LmpwZw",
            duracion: "22 min"
          }
        ]
      },
      {
        numero: 2,
        capitulos: [
          {
            id: 4, numero: 1, nombre: "Tears of Steel",
            link: "https://www.youtube.com/watch?v=R6MlUcmOul8",
            miniatura: "https://imgs.search.brave.com/6mUzCTj_0Wx9026BuZEqLHaBooRucZEoYbP4i2cnOTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vo/LWpPbG5rU29KZmlh/QlNTVTVBbUdIeEZz/Nzg3ay1lZF9jYzRy/N011TlItOFp0RGlr/dEtDdEpaTHNGZVlG/NGp1blF3WGpqaFBy/U3YyRTF2V2M1Rkg0/dEhTelctMWJHUjRE/aFdzZkNEVUdXZEJL/VmJTMHhNM3ZMX2xY/aURVU21zZ3BWZ3Mx/UXVMWERtZDhEL3M2/NDAvRmFtaWx5LUd1/eS1TZWFzb24tMTQt/RXBpc29kZS02LVBl/dGVyLXMtU2lzdGVy/LmpwZw",
            duracion: "12 min"
          }
        ]
      }
    ]
  }
];
