import { Component, OnInit } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonText
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PoemaService } from '../../services/poema.service';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-poema-form',
  templateUrl: './poema-form.page.html',
  styleUrls: ['./poema-form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonText
  ]
})
export class PoemaFormPage implements OnInit {

  id: number | null = null;
  modoEditar = false;
  mensaje = '';

  imagenPreview: string | ArrayBuffer | null = null;
  imagenArchivo: File | null = null;

  poema = {
    nombre_poema: '',
    autor: '',
    categoria: '',
    anio: new Date().getFullYear(),
    poema: '',
    imagen_url: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private poemaService: PoemaService,
    private supabaseService: SupabaseService
  ) { }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.modoEditar = true;
      this.cargarPoema();
    }
  }

  async cargarPoema() {
    if (!this.id) return;

    const { data, error } = await this.poemaService.obtenerPoema(this.id);

    if (error) {
      this.mensaje = 'No se pudo cargar el poema';
      return;
    }

    this.poema = data;

    if (this.poema.imagen_url) {
      this.imagenPreview = this.poema.imagen_url;
    }
  }

  seleccionarImagen(event: any) {
    const archivo = event.target.files[0];

    if (!archivo) return;

    this.imagenArchivo = archivo;

    const reader = new FileReader();

    reader.onload = () => {
      this.imagenPreview = reader.result;
    };

    reader.readAsDataURL(archivo);
  }

  validarFormulario(): boolean {
    this.mensaje = '';

    if (
      !this.poema.nombre_poema.trim() ||
      !this.poema.autor.trim() ||
      !this.poema.categoria.trim() ||
      !this.poema.poema.trim()
    ) {
      this.mensaje = 'Complete todos los campos obligatorios';
      return false;
    }

    if (!this.poema.anio || this.poema.anio < 1000) {
      this.mensaje = 'Ingrese un año válido';
      return false;
    }

    return true;
  }

  async guardarPoema() {
    if (!this.validarFormulario()) return;

    if (this.imagenArchivo) {
      const { url, error } = await this.supabaseService.subirArchivo(
        'poema-imagenes',
        'imagenes',
        this.imagenArchivo
      );

      if (error) {
        this.mensaje = 'Error al subir la imagen';
        return;
      }

      this.poema.imagen_url = url || '';
    }

    if (this.modoEditar && this.id) {
      const { error } = await this.poemaService.editarPoema(this.id, this.poema);

      if (error) {
        this.mensaje = 'Error al editar el poema';
        return;
      }
    } else {
      const { error } = await this.poemaService.crearPoema(this.poema);

      if (error) {
        this.mensaje = 'Error al crear el poema';
        return;
      }
    }

    this.router.navigateByUrl('/tabs/multimedia', { skipLocationChange: true }).then(() => {
      this.router.navigateByUrl('/tabs/poemas');
    });
  }
}