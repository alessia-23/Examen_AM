import { Component } from '@angular/core';

import {
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { addIcons } from 'ionicons';

import {
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';

import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonCard,
    IonCardContent,
    IonIcon
  ]
})

export class LoginPage {

  email = '';
  password = '';

  mensaje = '';
  esExito = false;

  mostrarPassword = false;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {

    addIcons({
      eyeOutline,
      eyeOffOutline
    });

  }

  validarEmail(email: string): boolean {

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);

  }

  validarCampos(): boolean {

    this.esExito = false;
    this.mensaje = '';

    if (!this.email.trim() || !this.password.trim()) {

      this.mensaje =
        'Todos los campos son obligatorios';

      return false;

    }

    if (!this.validarEmail(this.email)) {

      this.mensaje =
        'Ingrese un correo válido';

      return false;

    }

    return true;

  }

  async login() {

    if (!this.validarCampos()) return;

    const { error } =
      await this.supabaseService.login(
        this.email,
        this.password
      );

    if (error) {

      this.esExito = false;

      this.mensaje =
        'Correo o contraseña incorrectos';

      return;

    }

    this.router.navigateByUrl('/tabs');

  }

  async register() {

    if (!this.validarCampos()) return;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,12}$/;

    if (!passwordRegex.test(this.password)) {

      this.esExito = false;

      this.mensaje =
        'La contraseña debe tener entre 6 y 12 caracteres, mayúsculas, minúsculas, números y símbolo';

      return;

    }

    const { data, error } =
      await this.supabaseService.register(
        this.email,
        this.password
      );

    if (error) {

      this.esExito = false;

      this.mensaje = error.message;

      return;

    }

    if (
      data.user &&
      data.user.identities?.length === 0
    ) {

      this.esExito = false;

      this.mensaje =
        'Ya existe una cuenta con este correo';

      return;

    }

    this.esExito = true;

    this.mensaje =
      'Usuario registrado correctamente';

  }

}