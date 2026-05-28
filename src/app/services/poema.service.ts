import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
    providedIn: 'root'
})
export class PoemaService {

    constructor(private supabaseService: SupabaseService) { }

    listarPoemas() {
        return this.supabaseService
            .getClient()
            .from('poemas')
            .select('*')
            .order('id', { ascending: false });
    }

    obtenerPoema(id: number) {
        return this.supabaseService
            .getClient()
            .from('poemas')
            .select('*')
            .eq('id', id)
            .single();
    }

    crearPoema(poema: any) {
        return this.supabaseService
            .getClient()
            .from('poemas')
            .insert([poema]);
    }

    editarPoema(id: number, poema: any) {
        return this.supabaseService
            .getClient()
            .from('poemas')
            .update(poema)
            .eq('id', id);
    }

    eliminarPoema(id: number) {
        return this.supabaseService
            .getClient()
            .from('poemas')
            .delete()
            .eq('id', id);
    }
}