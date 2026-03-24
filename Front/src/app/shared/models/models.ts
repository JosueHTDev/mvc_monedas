export interface Pais          { id: number; nombre: string; }
export interface SerieNumismatica { id: number; pais_id: number; nombre: string; }
export interface EstadoMoneda  { id: number; nombre: string; }
export interface EdicionEspecial{ id: number; nombre: string; }
export interface MaterialMoneda{ id: number; nombre: string; }

export interface MonedaColeccion {
  id?:         number;
  nombre:      string;
  pais_id:     number;
  serie_id:    number;
  estado_id:   number;
  edicion_id:  number;
  material_id: number;
  pais?:       Pais;
  serie?:      SerieNumismatica;
  estado?:     EstadoMoneda;
  edicion?:    EdicionEspecial;
  material?:   MaterialMoneda;
  date_created?: string;
}

export interface LoginRequest  { username: string; password: string; }
export interface LoginResponse { token: string; usuario: { id: number; username: string; email: string; }; }
