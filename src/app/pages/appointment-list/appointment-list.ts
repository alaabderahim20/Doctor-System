import { Component } from '@angular/core';
import { Master } from '../../service/master';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { Header } from '../header/header';
import { RouterLink } from '@angular/router';
import { DetailsPatient } from '../details-patient/details-patient';


@Component({
  selector: 'app-appointment-list',
  imports: [ CommonModule , Header , RouterLink],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {

  appointmentList: any [] = [];
  appointment: any;
  constructor( private master: Master ){

  }

  ngOnInit() : void {
    this.getAllAppointment();

  }

  getAllTodayAppointment() {
  this.master.getAllTodaysAppointment().subscribe(
    (res: any) => {
      this.appointmentList = res.data;

      // Vérifier si la liste est vide
      if (!this.appointmentList || this.appointmentList.length === 0) {
        Swal.fire({
          icon: "info",
          title: "no appointment",
          text: "There is no appointment for today.",
          confirmButtonText: "OK",
          confirmButtonColor: "#0d6efd", // Bleu
          background: "#1e1e1e", // Dark mode
          color: "#fff",
          iconColor: "#0dcaf0", // Bleu clair info
          showClass: {
            popup: "animate__animated animate__fadeInDown"
          },
          hideClass: {
            popup: "animate__animated animate__fadeOutUp"
          }
        });
      }
    },
    (error) => {
      Swal.fire({
        icon: "error",
        title: "Error ❌",
        text: "API request failed. Please try again.",
        confirmButtonText: "Retry",
        confirmButtonColor: "rgba(125, 24, 232, 1)", // Violet
        background: "#1e1e1e",
        color: "#fff",
        iconColor: "#dc3545", // Rouge vif
        showClass: {
          popup: "animate__animated animate__shakeX"
        },
        hideClass: {
          popup: "animate__animated animate__fadeOutUp"
        }
      });
    }
  );
}


  getAllAppointment(){

    this.master.getAllAppointment().subscribe(( res: any) => {
      this.appointmentList = res.data;
    },error=> {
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

  markDone(appointmentId: number) {
    this.master.markAppointmentDone(appointmentId).subscribe(( res: any) => {
      this.getAllAppointment();
    },error=> {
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

  deleteAppointment(appointmentId: number) {
  Swal.fire({
    title: "Are you sure?",
    text: "This appointment will be permanently deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true,
    background: "#1e1e1e",   // Dark mode
    color: "#fff",
    iconColor: "#ffc107",    // Jaune warning
    confirmButtonColor: "#28a745", // Vert bouton OK
    cancelButtonColor: "#dc3545",  // Rouge bouton Cancel
    showClass: {
      popup: "animate__animated animate__fadeInDown"
    },
    hideClass: {
      popup: "animate__animated animate__fadeOutUp"
    }
  }).then((result) => {
    if (result.isConfirmed) {
      // Appel API suppression
      this.master.deleteAppoitment(appointmentId).subscribe(
        (res: any) => {
          this.appointmentList = res.data;

          Swal.fire({
            icon: "success",
            title: "Deleted! ✅",
            text: "The appointment has been deleted.",
            background: "#1e1e1e",
            color: "#fff",
            iconColor: "#28a745", // Vert succès
            confirmButtonColor: "#28a745",
            showClass: {
              popup: "animate__animated animate__zoomIn"
            },
            hideClass: {
              popup: "animate__animated animate__fadeOutUp"
            }
          });
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Error ❌",
            text: "API request failed. Please try again.",
            confirmButtonText: "Retry",
            confirmButtonColor: "rgba(125, 24, 232, 1)", // Violet bouton retry
            background: "#1e1e1e", // Dark mode
            color: "#fff",         // Texte blanc
            iconColor: "#dc3545",  // Rouge vif
            showClass: {
              popup: "animate__animated animate__shakeX"
            },
            hideClass: {
              popup: "animate__animated animate__fadeOutUp"
            }
          });
        }
      );
    }
  });
}



}

