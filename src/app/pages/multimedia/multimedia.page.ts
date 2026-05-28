import { Component, OnInit } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonText,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { addIcons } from 'ionicons';
import {
  saveOutline,
  createOutline,
  trashOutline
} from 'ionicons/icons';

import { MultimediaService } from '../../services/multimedia.service';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-multimedia',
  templateUrl: './multimedia.page.html',
  styleUrls: ['./multimedia.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonText,
    IonCard,
    IonCardContent,
    IonIcon
  ]
})
export class MultimediaPage implements OnInit {

  multimedia: any[] = [];
  mensaje = '';

  audioPreview: string | ArrayBuffer | null = null;
  audioArchivo: File | null = null;

  item = {
    titulo: '',
    descripcion: '',
    video_url: '',
    audio_url: ''
  };

  constructor(
    private multimediaService: MultimediaService,
    private supabaseService: SupabaseService,
    private sanitizer: DomSanitizer,
    private router: Router
  ) {
    addIcons({
      saveOutline,
      createOutline,
      trashOutline
    });
  }

  ngOnInit() {
    this.cargarMultimedia();
  }

  async cargarMultimedia() {
    const { data, error } = await this.multimediaService.listarMultimedia();

    if (error) {
      console.error(error);
      return;
    }

    this.multimedia = data || [];
  }

  seleccionarAudio(event: any) {
    const archivo = event.target.files[0];

    if (!archivo) return;

    this.audioArchivo = archivo;

    const reader = new FileReader();

    reader.onload = () => {
      this.audioPreview = reader.result;
    };

    reader.readAsDataURL(archivo);
  }

  obtenerVideoSeguro(url: string): SafeResourceUrl {
    let videoId = '';

    if (url.includes('watch?v=')) {
      videoId = url.split('watch?v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('embed/')) {
      videoId = url.split('embed/')[1].split('?')[0];
    }

    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  validarFormulario(): boolean {
    this.mensaje = '';

    if (!this.item.titulo.trim() || !this.item.video_url.trim()) {
      this.mensaje = 'El título y el link de YouTube son obligatorios';
      return false;
    }

    if (
      !this.item.video_url.includes('youtube.com') &&
      !this.item.video_url.includes('youtu.be')
    ) {
      this.mensaje = 'Ingrese un link válido de YouTube';
      return false;
    }

    return true;
  }

  async guardarMultimedia() {
    if (!this.validarFormulario()) return;

    if (this.audioArchivo) {
      const { url, error } = await this.supabaseService.subirArchivo(
        'multimedia-audios',
        'audios',
        this.audioArchivo
      );

      if (error) {
        this.mensaje = 'Error al subir el audio';
        return;
      }

      this.item.audio_url = url || '';
    }

    const { error } = await this.multimediaService.crearMultimedia(this.item);

    if (error) {
      this.mensaje = 'Error al crear multimedia';
      return;
    }

    this.limpiarFormulario();
    this.cargarMultimedia();
  }

  irEditar(id: number) {
    this.router.navigate(['/multimedia-edit', id]);
  }

  async eliminar(id: number) {
    const confirmar = confirm('¿Seguro que deseas eliminar este recurso multimedia?');

    if (!confirmar) return;

    const { error } = await this.multimediaService.eliminarMultimedia(id);

    if (error) {
      console.error(error);
      return;
    }

    this.cargarMultimedia();
  }

  limpiarFormulario() {
    this.mensaje = '';
    this.audioPreview = null;
    this.audioArchivo = null;

    this.item = {
      titulo: '',
      descripcion: '',
      video_url: '',
      audio_url: ''
    };
  }
}