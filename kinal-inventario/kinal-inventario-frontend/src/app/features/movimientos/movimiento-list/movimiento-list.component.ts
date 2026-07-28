import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import { RouterLink } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../../environments/environment";
import { AuthService } from "../../../core/services/auth.service";

// Definimos la interfaz aquí mismo para evitar errores de ruta o exportación
export interface MovimientoLocal {
  id: number;
  tipo: "ENTRADA" | "SALIDA";
  cantidad: number;
  motivo?: string;
  fecha: string;
  productoId: number;
  producto?: {
    nombre: string;
  };
}

// Servicio embebido o inyectado directamente
@Injectable({
  providedIn: "root",
})
export class MovimientoTemporalService {
  private readonly baseUrl = `${environment.apiUrl}/movimientos`;

  constructor(private http: HttpClient) {}

  listar(): Observable<{ ok: boolean; data: MovimientoLocal[] }> {
    return this.http.get<{ ok: boolean; data: MovimientoLocal[] }>(this.baseUrl);
  }
}

@Component({
  selector: "app-movimiento-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./movimiento-list.component.html",
  styleUrl: "./movimiento-list.component.css",
})
export class MovimientoListComponent implements OnInit {
  movimientos: MovimientoLocal[] = [];
  cargando = true;
  errorMensaje = "";

  constructor(
    private movimientoService: MovimientoTemporalService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.movimientoService.listar().subscribe({
      next: (res) => {
        this.movimientos = res.data ?? [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMensaje = "No se pudieron cargar los movimientos";
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }
}