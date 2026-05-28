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

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { MultimediaService } from '../../services/multimedia.service';

@Component({
  selector: 'app-multimedia-edit',
  templateUrl: './multimedia-edit.page.html',
  styleUrls: ['./multimedia-edit.page.scss'],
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

export class MultimediaEditPage implements OnInit {

  id!: number;

  mensaje = '';

  audioPreview: string | ArrayBuffer | null = null;

  item = {
    titulo: '',
    descripcion: '',
    video_url: '',
    audio_url: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private multimediaService: MultimediaService
  ) { }

  ngOnInit() {

    this.id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    this.cargarMultimedia();
  }

  async cargarMultimedia() {

    const { data, error } =
      await this.multimediaService
        .listarMultimedia();

    if (error) return;

    const multimedia =
      data?.find(
        (x: any) => x.id === this.id
      );

    if (!multimedia) return;

    this.item = multimedia;

    this.audioPreview =
      multimedia.audio_url;
  }

  seleccionarAudio(event: any) {

    const archivo =
      event.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = () => {

      this.audioPreview =
        reader.result;

      this.item.audio_url =
        reader.result as string;

    };

    reader.readAsDataURL(archivo);
  }

  async guardarCambios() {

    const { error } =
      await this.multimediaService
        .editarMultimedia(
          this.id,
          this.item
        );

    if (error) {

      this.mensaje =
        'Error al actualizar';

      return;
    }

    this.router.navigateByUrl(
      '/tabs/multimedia'
    );
  }

}