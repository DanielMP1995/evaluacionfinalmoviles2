import { Component, OnInit } from '@angular/core';
import { LibroService } from '../../services/libros.service';
import { Libro } from '../../models/libro.model';
import { LoginComponent } from "../../componentes/login/login.component";

@Component({
  selector: 'app-libros',
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.css'],
  imports: [LoginComponent]
})
export class LibrosComponent implements OnInit {
  libros: Libro[] = [];

  constructor(private libroService: LibroService) {}

  ngOnInit() {
    this.libros = this.libroService.getLibros();
  }
}
