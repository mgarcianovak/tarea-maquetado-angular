import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'welcome',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then((c) => c.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then((c) => c.Register)
    },
    {
        path: 'welcome',
        loadComponent: () => import('./pages/welcome/welcome').then((c) => c.Welcome)
    },
    {
        path: 'about-me',
        loadComponent: () => import('./pages/about-me/about-me').then((c) => c.AboutMe)
    },
    {
        path: '**',
        loadComponent: () => import('./pages/error/error').then((c) => c.Error)
    }
];
