import { CursoModel } from "../models/curso.model";

export const CURSOS: CursoModel[]=[
    {
        idCurso: 1,
        nombre: 'HTML 5',
        descripcion: 'Estructuración semántica con etiquetas',
        horas: 30,
        modalidad: "Virtual",
        idInstructor: 1,
        imagen: "img/html5.png",
        destacado: false
    },
        {
        idCurso: 2,
        nombre: 'CCS3 ',
        descripcion: 'Aplicación de hojas de estilo en cascada',
        horas: 40,
        modalidad: "Virtual",
        idInstructor: 1,
        imagen: "img/css3.jpeg",
        destacado: true
    },
    {
        idCurso: 3,
        nombre: 'JavaScript ',
        descripcion: 'Programación básica',
        horas: 60,
        modalidad: "Virtual",
        idInstructor: 1,
        imagen: "img/js.png",
        destacado: false

    },
    {
        idCurso: 4,
        nombre: 'MySQL ',
        descripcion: 'Diseño de base de datos',
        horas: 80,
        modalidad: "Virtual",
        idInstructor: 3,
        imagen: "img/mysql.jpeg",
        destacado: true

    }
    ,
    {
        idCurso: 5,
        nombre: 'Oracle ',
        descripcion: 'Diseño de base de datos Oracle',
        horas: 80,
        modalidad: "Virtual",
        idInstructor: 3,
        imagen: "img/oracle.png",
        destacado: false

    }
]


