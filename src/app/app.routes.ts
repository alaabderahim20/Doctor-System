import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewAppointment } from './pages/new-appointment/new-appointment';
import { AppointmentList } from './pages/appointment-list/appointment-list';
import { DetailsPatient } from './pages/details-patient/details-patient';
import { ListePatient } from './pages/liste-patient/liste-patient';

export const routes: Routes = [

     { path: '' , redirectTo: 'login' ,  pathMatch: 'full'},
     { path: 'login' , component: Login},
     { path: 'Dashboard' , component: Dashboard},
     { path: 'new' , component: NewAppointment },
     { path: 'appointment' , component: AppointmentList },
     { path: 'details/:id' , component: DetailsPatient },
     { path: 'patient' , component: ListePatient }

     

];
