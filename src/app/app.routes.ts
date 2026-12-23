import { Routes } from '@angular/router';
import { authGuard } from './guards/guards/auth.guard';
import { loginGuard } from './guards/loginGuard/login.guard';
import { roleGuard } from './guards/roleGuard/role.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '',
        pathMatch: 'full',
    },
    {
        path: '',
        loadComponent: () =>
            import('./pages/home/home.component').then((m) => m.HomeComponent),
    },
    {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent)
    },

    {
        path: 'add-bus',
        loadComponent: () =>
            import('./pages/corporator/add-bus/add-bus.component').then(
                (m) => m.AddBusComponent,
            ),
        canActivate: [roleGuard],
        data: { roles: ['corporator'] }
    },
    {
        path: 'passenger-details',
        loadComponent: () =>
            import('./pages/traveler/pasanger-details/pasanger-details.component').then(
                (m) => m.PasangerDetailsComponent,
            ),
    },
    {
        path: 'booking-summary',
        loadComponent: () =>
            import('./pages/traveler/booking-summary/booking-summary.component').then(
                (m) => m.BookingSummaryComponent,
            ),
    },
    {
        path: 'seat-selection',
        loadComponent: () =>
            import('./pages/traveler/seat-selection/seat-selection.component').then(
                (m) => m.SeatSelectionComponent,
            ),
        canActivate: [roleGuard],
        data: { roles: ['traveler'] }
    },
    {
        path: 'my-bookings',
        loadComponent: () =>
            import('./pages/traveler/my-bookings/my-bookings.component').then(
                (m) => m.MyBookingsComponent,
            ),
        canActivate: [roleGuard],
        data: { roles: ['traveler'] }
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./pages/login/login.component').then((m) => m.LoginComponent),
        canActivate: [loginGuard],
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./pages/register/register.component').then(
                (m) => m.RegisterComponent,
            ),
        canActivate: [loginGuard],
    },
    {
        path: 'dashboard',
        loadComponent: () =>
            import('./pages/corporator/dashboard/dashboard.component').then(
                (m) => m.DashboardComponent,
            ),
        canActivate: [authGuard],
    },
    {
        path: 'edit-bus/:id',
        loadComponent: () => import('./pages/corporator/edit-bus/edit-bus.component').then(m => m.EditBusComponent)
    },
    {
        path: 'help',
        loadComponent: () => import('./pages/help-page/help-page.component').then(m => m.HelpPageComponent)
    },
    {
        path: 'admin',
        loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
    },
    {
        path: 'bus-details',
        loadComponent: () => import('./components/bus-details/bus-details.component')
            .then(m => m.BusDetailsComponent)
    },
    { path: '**', redirectTo: '' },
];
