import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseKey,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false
        }
      }
    );
  }

  getClient() {
    return this.supabase;
  }

  async subirArchivo(bucket: string, carpeta: string, archivo: File) {
    const nombreArchivo = `${carpeta}/${Date.now()}-${archivo.name}`;

    const { data, error } = await this.supabase.storage
      .from(bucket)
      .upload(nombreArchivo, archivo);

    if (error) {
      return {
        url: null,
        error
      };
    }

    const { data: publicUrlData } = this.supabase.storage
      .from(bucket)
      .getPublicUrl(data.path);

    return {
      url: publicUrlData.publicUrl,
      error: null
    };
  }

  login(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({
      email,
      password
    });
  }

  register(email: string, password: string) {
    return this.supabase.auth.signUp({
      email,
      password
    });
  }

  logout() {
    return this.supabase.auth.signOut();
  }
}