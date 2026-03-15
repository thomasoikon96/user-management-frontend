import { Routes } from '@angular/router'; // The TypeScript 'type' we use to make sure our list of pages follows Angular's rules.
import { HomeComponent } from './home/home'; // The Landing Page
import { UserListComponent } from './user-list/user-list'; // The 'Display Users' Page
import { UserRegisterComponent } from './user-register/user-register'; // The 'Registration' Page

export const routes: Routes = [
    // If the URL is empty (localhost:4200), show the Home screen.
    { path: '', component: HomeComponent },

    // If the URL is /display, show the list of users.
    { path: 'display', component: UserListComponent },

    // If the URL is /register, show the sign-up form.
    { path: 'register', component: UserRegisterComponent },

    // Wildcard '**' means anything else.
    // If the user types something that isn't found, redirect them to home path.
    { path: '**', redirectTo: '' }
];
