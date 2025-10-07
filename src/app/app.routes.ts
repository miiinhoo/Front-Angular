import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { App } from './app';
import { About } from './pages/about/about';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path:"", redirectTo: "login", pathMatch: "full"
    },
    {
        path:"login", component:Login
    },
    {
        path:"about",component:About
    },
    {
        path: "dashboard", component: Dashboard
    }
];
