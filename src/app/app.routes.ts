import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { UserListComponent } from './user-list/user-list';
import { UserRegisterComponent } from './user-register/user-register';

export const routes: Routes = [
    // 1. The Default Path (What shows up at http://localhost:4200/)
    { path: '', component: HomeComponent },

    // 2. The Display Path (http://localhost:4200/display)
    { path: 'display', component: UserListComponent },

    // 3. The Register Path (http://localhost:4200/register)
    { path: 'register', component: UserRegisterComponent },

    // 4. Wildcard (Catch-all): If the user types a wrong URL, send them Home
    { path: '**', redirectTo: '' }
];
