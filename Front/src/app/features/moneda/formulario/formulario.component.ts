import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MonedaService } from '../../../core/services/moneda.service';
import {
  MonedaColeccion, Pais, SerieNumismatica,
  EstadoMoneda, EdicionEspecial, MaterialMoneda,
} from '../../../shared/models/models';

@Component({
  selector: 'app-moneda-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './formulario.component.html',
})
export class MonedaFormularioComponent implements OnInit {
  esEdicion = false;
  id: number | null = null;
  loading  = false;
  error    = '';
  success  = '';

  form: MonedaColeccion = {
    nombre: '', pais_id: 0, serie_id: 0,
    estado_id: 0, edicion_id: 0, material_id: 0,
  };

  paises:    Pais[]              = [];
  series:    SerieNumismatica[]  = [];
  estados:   EstadoMoneda[]      = [];
  ediciones: EdicionEspecial[]   = [];
  materiales:MaterialMoneda[]    = [];

  constructor(
    private monedaSvc: MonedaService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.cargarAuxiliares();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.esEdicion = true;
      this.id = +id;
      this.monedaSvc.getById(this.id).subscribe({
        next: (m) => {
          this.form = { ...m };
          if (m.pais_id) this.onPaisChange(m.pais_id);
        },
        error: (err) => this.error = err.message,
      });
    }
  }

  cargarAuxiliares(): void {
    this.monedaSvc.getPaises().subscribe(d    => this.paises     = d);
    this.monedaSvc.getEstados().subscribe(d   => this.estados    = d);
    this.monedaSvc.getEdiciones().subscribe(d => this.ediciones  = d);
    this.monedaSvc.getMateriales().subscribe(d=> this.materiales = d);
  }

  onPaisChange(paisId: number): void {
    this.form.serie_id = 0;
    this.monedaSvc.getSeriesByPais(paisId).subscribe(d => this.series = d);
  }

  guardar(): void {
    this.error = ''; this.success = '';
    if (!this.form.nombre || !this.form.pais_id || !this.form.serie_id) {
      this.error = 'Completa todos los campos obligatorios'; return;
    }
    this.loading = true;
    const obs = this.esEdicion
      ? this.monedaSvc.update(this.id!, this.form)
      : this.monedaSvc.create(this.form);

    obs.subscribe({
      next: () => { this.loading = false; this.router.navigate(['/moneda']); },
      error: (err) => { this.error = err.message; this.loading = false; },
    });
  }
}
