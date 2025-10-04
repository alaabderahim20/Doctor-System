import { Component } from '@angular/core';
import { Dashboard } from '../dashboard/dashboard';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Master } from '../../service/master';
import Swal from 'sweetalert2';
import { Header } from '../header/header';


@Component({
  selector: 'app-new-appointment',
  imports: [ Header , CommonModule , FormsModule],
  templateUrl: './new-appointment.html',
  styleUrl: './new-appointment.css'
})
export class NewAppointment {

  appointmentObj: any =
  {
    
  "name": "",
  "mobileNo": "",
  "city": "",
  "age": "",
  "gender": "",
  "appointmentDate": "",
  "appointmentTime": "",
  "isFirstVisit": false,
  "naration": ""

  };

  constructor( private master: Master ) {}

  onSaveAppointment(){
    this.master.createNew(this.appointmentObj).subscribe((res: any) => {
      if(res.result) {
        Swal.fire({
            icon: 'success',
            title: 'Success 🎉',
            text: 'Appointment created successfully!',
            confirmButtonText: 'OK',
            confirmButtonColor: 'rgba(125, 24, 232, 1)', // ton violet
            background: '#1e1e1e',  // fond sombre (optionnel si tu veux dark theme)
            color: '#fff',          // texte blanc
            iconColor: '#28a745',   // vert pour l’icône succès
            showClass: {
              popup: 'animate__animated animate__fadeInDown'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp'
            }
          });

      }
    }, error => {
      Swal.fire({
          icon: 'error',
          title: 'Error ❌',
          text: 'API request failed. Please try again.',
          confirmButtonText: 'Retry',
          confirmButtonColor: 'rgba(125, 24, 232, 1)', // ton violet
          background: '#1e1e1e',   // thème sombre
          color: '#fff',           // texte blanc
          iconColor: '#dc3545',    // rouge vif pour l’erreur
          showClass: {
            popup: 'animate__animated animate__shakeX'
          },
          hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
          }
        });

    }
  )
  }
}
