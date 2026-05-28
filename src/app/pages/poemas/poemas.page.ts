import { Component, OnInit } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonSearchbar,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { addIcons } from 'ionicons';
import {
  addOutline,
  trashOutline,
  createOutline,
  bookOutline
} from 'ionicons/icons';

import { PoemaService } from '../../services/poema.service';

@Component({
  selector: 'app-poemas',
  templateUrl: './poemas.page.html',
  styleUrls: ['./poemas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonSearchbar,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonFab,
    IonFabButton
  ]
})
export class PoemasPage implements OnInit {

  poemas: any[] = [];
  poemasFiltrados: any[] = [];
  busqueda = '';

  constructor(
    private poemaService: PoemaService,
    private router: Router
  ) {
    addIcons({
      addOutline,
      trashOutline,
      createOutline,
      bookOutline
    });
  }

  ngOnInit() {
    this.cargarPoemas();
  }

  ionViewWillEnter() {
    this.cargarPoemas();
  }

  async cargarPoemas() {
    const { data, error } = await this.poemaService.listarPoemas();

    if (error) {
      console.error(error);
      return;
    }

    this.poemas = data || [];
    this.poemasFiltrados = this.poemas;
  }

  buscarPoema() {
    const texto = this.busqueda.toLowerCase();

    this.poemasFiltrados = this.poemas.filter(poema =>
      poema.nombre_poema.toLowerCase().includes(texto) ||
      poema.autor.toLowerCase().includes(texto) ||
      poema.categoria.toLowerCase().includes(texto)
    );
  }

  crearPoema() {
    this.router.navigateByUrl('/poema-form');
  }

  editarPoema(id: number) {
    this.router.navigate(['/poema-form', id]);
  }

  verDetalle(id: number) {
    this.router.navigate(['/poema-detalle', id]);
  }

  async eliminarPoema(id: number) {
    const confirmar = confirm('¿Seguro que deseas eliminar este poema?');

    if (!confirmar) return;

    const { error } = await this.poemaService.eliminarPoema(id);

    if (error) {
      console.error(error);
      return;
    }

    this.cargarPoemas();
  }
}