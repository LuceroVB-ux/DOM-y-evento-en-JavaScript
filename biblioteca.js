class Libro {
    constructor(titulo, autor, genero, anio) {
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.anio = anio;
    }

    mostrarLibro() {
        console.log("Título:", this.titulo);
        console.log("Autor:", this.autor);
        console.log("Género:", this.genero);
        console.log("Año:", this.anio);
    }
}

class Usuario {
    constructor(nombre, documento, telefono) {
        this.nombre = nombre;
        this.documento = documento;
        this.telefono = telefono;
    }

    mostrarUsuario() {
        console.log("Nombre:", this.nombre);
        console.log("Documento:", this.documento);
        console.log("Teléfono:", this.telefono);
    }
}

class Prestamo {
    constructor(usuario, libro, fechaPrestamo, fechaDevolucion) {
        this.usuario = usuario;
        this.libro = libro;
        this.fechaPrestamo = fechaPrestamo;
        this.fechaDevolucion = fechaDevolucion;
    }

    mostrarPrestamo() {
        console.log("Usuario:", this.usuario.nombre);
        console.log("Libro:", this.libro.titulo);
        console.log("Fecha del préstamo:", this.fechaPrestamo);
        console.log("Fecha de devolución:", this.fechaDevolucion);
    }
}


const libro1 = new Libro(
    "El Principito",
    "Antoine de Saint-Exupéry",
    "Ficción",
    1943
);

const libro2 = new Libro(
    "Cien años de soledad",
    "Gabriel García Márquez",
    "Novela",
    1967
);


const usuario1 = new Usuario(
    "María López",
    "12345",
    "3001234567"
);

const usuario2 = new Usuario(
    "Carlos Pérez",
    "67890",
    "3109876543"
);


const prestamo1 = new Prestamo(
    usuario1,
    libro1,
    "18/12/2026",
    "25/12/2026"
);

const prestamo2 = new Prestamo(
    usuario2,
    libro2,
    "18/12/2026",
    "30/12/2026"
);


console.log("===== LIBROS =====");
libro1.mostrarLibro();
libro2.mostrarLibro();

console.log("===== USUARIOS =====");
usuario1.mostrarUsuario();
usuario2.mostrarUsuario();

console.log("===== PRÉSTAMOS =====");
prestamo1.mostrarPrestamo();
prestamo2.mostrarPrestamo(); 