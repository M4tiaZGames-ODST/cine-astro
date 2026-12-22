export interface Funcion {
    hora: string;
    formato: "2D Doblada" | "2D Subtitulada" | "3D Doblada" | "IMAX Subtitulada";
    sala: string;
    precioCLP: number;
}

export interface Pelicula {
    slug: string;
    titulo: string;
    genero: string[];
    duracionMin: number;
    clasificacion: "TE" | "TE+7" | "+14" | "+18";
    director: string;
    sinopsis: string;
    poster: string;
    destacada?: boolean;
    funciones: Funcion[];
}

export function formatearCLP(valor: number): string{
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(valor);
}

export function formatearDuracion(minutos: number): string {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return `${horas}h ${mins}m`;
}

export const PELICULAS: Pelicula[] = [
    {
        slug: "horizonte-estelar",
        titulo: "Horizonte Estelar",
        genero: ["Ciencia Ficción", "Aventura"],
        duracionMin: 148,
        clasificacion: "+14",
        director: "Elena Vance",
        sinopsis: "Una tripulación internacional cruza el límite del sistema solar tras captar una señal que desafía las leyes conocidas de la física.",
        poster: "/posters/horizonte-estelar.jpg",
        destacada: true,
        funciones: [
            { hora: "16:30", formato: "2D Doblada", sala: "Sala 1", precioCLP: 5500 },
            { hora: "19:45", formato: "IMAX Subtitulada", sala: "Sala IMAX", precioCLP: 8900 },
            { hora: "22:30", formato: "2D Subtitulada", sala: "Sala 2", precioCLP: 6200 },
        ],
    },
    {
        slug: "el-ultimo-acorde",
        titulo: "El Último Acorde",
        genero: ["Drama", "Música"],
        duracionMin: 122,
        clasificacion: "TE+7",
        director: "Mateo Valdés",
        sinopsis: "Un veterano luthier y una joven pianista preparan un concierto irrepetible en un antiguo teatro costero antes de su cierre definitivo.",
        poster: "/posters/el-ultimo-acorde.jpg",
        destacada: false,
        funciones: [
            { hora: "15:15", formato: "2D Subtitulada", sala: "Sala 3", precioCLP: 5500 },
            { hora: "18:20", formato: "2D Subtitulada", sala: "Sala 3", precioCLP: 6200 },
        ],
    },
    {
        slug: "guardianes-del-bosque-sur",
        titulo: "Guardianes del Bosque Sur",
        genero: ["Animación", "Familiar"],
        duracionMin: 104,
        clasificacion: "TE",
        director: "Camila Rojas",
        sinopsis: "Dos pequeños zorros chilotes emprenden un viaje entre alerces milenarios para restaurar el equilibrio del agua en su valle.",
        poster: "/posters/guardianes-bosque.jpg",
        destacada: false,
        funciones: [
            { hora: "14:00", formato: "2D Doblada", sala: "Sala 1", precioCLP: 4900 },
            { hora: "16:45", formato: "3D Doblada", sala: "Sala 4", precioCLP: 6900 },
        ],
    },
];