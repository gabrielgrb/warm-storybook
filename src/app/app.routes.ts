import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/cover/cover.component').then(m => m.CoverComponent) },
    { path: 'chronicle', loadComponent: () => import('./pages/chronicle/chronicle.component').then(m => m.ChronicleComponent) },
    { path: 'new-memory', loadComponent: () => import('./pages/new-memory/new-memory.component').then(m => m.NewMemoryComponent) },
    { path: 'growth', loadComponent: () => import('./pages/growth/growth.component').then(m => m.GrowthComponent) },
    { path: 'milestones', loadComponent: () => import('./pages/milestones/milestones.component').then(m => m.MilestonesComponent) },
    { path: '**', redirectTo: '' }
];
