import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibroService } from '../../services/libros.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nuevo-libro',
  templateUrl: './nuevo-libro.component.html',
  styleUrls: ['./nuevo-libro.component.css']
})
export class NuevoLibroComponent {
  libroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private libroService: LibroService,
    private router: Router
  ) {
    this.libroForm = this.fb.group({
      titulo: ['', Validators.required],
      autor: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1500), Validators.max(new Date().getFullYear())]],
      precio: ['', [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    if (this.libroForm.valid) {
      this.libroService.agregarLibro(this.libroForm.value);
      this.router.navigate(['/libros']);
    }
  }
}
