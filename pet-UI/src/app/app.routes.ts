import { Routes } from '@angular/router';

import { LoginComponent } from './common/components/login/login.component';
import { RegisterComponent } from './common/components/register/register.component'
import { AuthGuard } from './guards/auth.guard';
import { PetListComponent } from './components/pet-list/pet-list.component';
import { PetFormComponent } from './components/pet-form/pet-form.component';

export const routes: Routes = [
{ path: '', component: PetListComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [AuthGuard],
    data: { role: 'admin' }
  },
  {
    path: 'add',
    component: PetFormComponent,
    canActivate: [AuthGuard],
    data: { role: 'admin' }
  },
  {
    path: 'edit/:id',
    component: PetFormComponent,
    canActivate: [AuthGuard],
    data: { role: 'admin' }
  },
  { path: '**', redirectTo: '' }
];
