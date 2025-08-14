import { Injectable } from '@angular/core';
import { Libro } from '../../models/libro.model';


@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private libros: Libro[] = [
    { id: 1, titulo: '1984', autor: 'George Orwell', anio: 1949, precio: 15.99 },
    { id: 2, titulo: 'El Principito', autor: 'Antoine de Saint-Exupéry', anio: 1943, precio: 10.5 }
  ];

  getLibros(): Libro[] {
    return this.libros;
  }

  agregarLibro(libro: Omit<Libro, 'id'>) {
    const nuevoId = this.libros.length > 0 ? this.libros[this.libros.length - 1].id + 1 : 1;
    this.libros.push({ id: nuevoId, ...libro });
  }
}
