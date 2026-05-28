import { Component } from '@angular/core';

import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';

import { addIcons } from 'ionicons';

import {
  bookOutline,
  musicalNotesOutline,
  logOutOutline
} from 'ionicons/icons';

import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel
  ]
})

export class TabsPage {

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {

    addIcons({
      bookOutline,
      musicalNotesOutline,
      logOutOutline
    });

  }

  async logout() {

    await this.supabaseService.logout();

    this.router.navigateByUrl('/login');

  }

}