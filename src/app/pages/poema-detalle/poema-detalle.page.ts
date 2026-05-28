import { Component, OnInit } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { createOutline } from 'ionicons/icons';
import { PoemaService } from '../../services/poema.service';

@Component({
  selector: 'app-poema-detalle',
  templateUrl: './poema-detalle.page.html',
  styleUrls: ['./poema-detalle.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon
  ]
})
export class PoemaDetallePage implements OnInit {

  poema: any = null;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private poemaService: PoemaService
  ) {
    addIcons({
      createOutline
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarPoema();
  }

  async cargarPoema() {
    const { data, error } = await this.poemaService.obtenerPoema(this.id);

    if (error) {
      console.error(error);
      return;
    }

    this.poema = data;
  }

  editarPoema() {
    this.router.navigate(['/poema-form', this.id]);
  }
}