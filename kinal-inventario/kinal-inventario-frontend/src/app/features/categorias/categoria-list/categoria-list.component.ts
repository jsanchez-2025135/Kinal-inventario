import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef } from "@angular/core"; // <--- 1. Importar ChangeDetectorRef
import { RouterLink } from "@angular/router";
import { Categoria } from "../../../core/models/categoria.model";
import { AuthService } from "../../../core/services/auth.service";
import { CategoriaService } from "../../../core/services/categoria.service";

@Component({
  selector: "app-categoria-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./categoria-list.component.html",
  styleUrl: "./categoria-list.component.css",
})
export class CategoriaListComponent implements OnInit {
  categorias: Categoria[] = [];
  cargando = true;
  errorMensaje = "";

  constructor(
    private categoriaService: CategoriaService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef // <--- 2. Inyectarlo aquí
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.categoriaService.listar().subscribe({
      next: (res) => {
        // Asignamos los datos asegurando que sea un arreglo
        this.categorias = Array.isArray(res) ? res : (res.data ?? []);
        this.cargando = false;
        this.cdr.detectChanges(); // <--- 3. Forzar a Angular a pintar la pantalla ya
      },
      error: () => {
        this.errorMensaje = "No se pudieron cargar las categorías";
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  eliminar(categoria: Categoria): void {
    const confirmado = confirm(`¿Eliminar la categoría "${categoria.nombre}"?`);
    if (!confirmado) return;

    this.categoriaService.eliminar(categoria.id).subscribe({
      next: () => this.cargar(),
      error: (err) => alert(err.error?.mensaje || "No se pudo eliminar"),
    });
  }
}