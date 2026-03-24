import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MonedaService } from '../../../core/services/moneda.service';
import { AuthService } from '../../../core/services/auth.service';
import { MonedaColeccion } from '../../../shared/models/models';

@Component({
  selector: 'app-moneda-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista.component.html',
})
export class MonedaListaComponent implements OnInit {
  monedas: MonedaColeccion[] = [];
  loading = true;
  error   = '';

  constructor(private monedaSvc: MonedaService, public auth: AuthService) {}

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.loading = true;
    this.monedaSvc.getAll().subscribe({
      next:  (data) => { this.monedas = data; this.loading = false; },
      error: (err)  => { this.error = err.message; this.loading = false; },
    });
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar esta moneda?')) return;
    this.monedaSvc.delete(id).subscribe({
      next:  () => this.cargar(),
      error: (err) => alert(err.message),
    });
  }

  logout(): void { this.auth.logout(); }
}
