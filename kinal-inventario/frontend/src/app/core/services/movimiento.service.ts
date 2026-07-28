import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";

export interface Movimiento {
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

@Injectable({
  providedIn: "root",
})
export class MovimientoService {
  private readonly baseUrl = `${environment.apiUrl}/movimientos`;

  constructor(private http: HttpClient) {}

  listar(): Observable<{ ok: boolean; data: Movimiento[] }> {
    return this.http.get<{ ok: boolean; data: Movimiento[] }>(this.baseUrl);
  }

  crear(datos: { tipo: string; cantidad: number; motivo?: string; productoId: number }): Observable<any> {
    return this.http.post(this.baseUrl, datos);
  }
}