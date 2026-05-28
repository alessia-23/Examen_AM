import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
    {
        path: '',
        component: TabsPage,
        children: [
            {
                path: 'poemas',
                loadComponent: () =>
                    import('../poemas/poemas.page').then(m => m.PoemasPage)
            },
            {
                path: 'multimedia',
                loadComponent: () =>
                    import('../multimedia/multimedia.page').then(m => m.MultimediaPage)
            },
            {
                path: '',
                redirectTo: 'poemas',
                pathMatch: 'full'
            }
        ]
    }
];