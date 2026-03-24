import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  MonedaColeccion, Pais, SerieNumismatica,
  EstadoMoneda, EdicionEspecial, MaterialMoneda,
} from '../../shared/models/models';

@Injectable({ providedIn: 'root' })
export class MonedaService {
  private url = `${environment.apiUrl}/moneda`;

  constructor(private http: HttpClient) {}

  // ── CRUD ──────────────────────────────────────────────────
  getAll(): Observable<MonedaColeccion[]>          { return this.http.get<MonedaColeccion[]>(this.url); }
  getById(id: number): Observable<MonedaColeccion> { return this.http.get<MonedaColeccion>(`${this.url}/${id}`); }
  create(data: MonedaColeccion): Observable<MonedaColeccion> { return this.http.post<MonedaColeccion>(this.url, data); }
  update(id: number, data: MonedaColeccion): Observable<MonedaColeccion> { return this.http.put<MonedaColeccion>(`${this.url}/${id}`, data); }
  delete(id: number): Observable<void>             { return this.http.delete<void>(`${this.url}/${id}`); }

  // ── AUXILIARES ────────────────────────────────────────────
  getPaises(): Observable<Pais[]>                  { return this.http.get<Pais[]>(`${this.url}/aux/paises`); }
  getSeries(): Observable<SerieNumismatica[]>      { return this.http.get<SerieNumismatica[]>(`${this.url}/aux/series`); }
  getSeriesByPais(paisId: number): Observable<SerieNumismatica[]> { return this.http.get<SerieNumismatica[]>(`${this.url}/aux/series/${paisId}`); }
  getEstados(): Observable<EstadoMoneda[]>         { return this.http.get<EstadoMoneda[]>(`${this.url}/aux/estados`); }
  getEdiciones(): Observable<EdicionEspecial[]>    { return this.http.get<EdicionEspecial[]>(`${this.url}/aux/ediciones`); }
  getMateriales(): Observable<MaterialMoneda[]>    { return this.http.get<MaterialMoneda[]>(`${this.url}/aux/materiales`); }
}
