import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class MultimediaService {

  constructor(private supabaseService: SupabaseService) { }

  listarMultimedia() {
    return this.supabaseService
      .getClient()
      .from('multimedia')
      .select('*')
      .order('id', { ascending: false });
  }

  crearMultimedia(item: any) {
    return this.supabaseService
      .getClient()
      .from('multimedia')
      .insert([item]);
  }

  editarMultimedia(id: number, item: any) {
    return this.supabaseService
      .getClient()
      .from('multimedia')
      .update(item)
      .eq('id', id);
  }

  eliminarMultimedia(id: number) {
    return this.supabaseService
      .getClient()
      .from('multimedia')
      .delete()
      .eq('id', id);
  }
}