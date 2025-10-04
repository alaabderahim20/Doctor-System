import { Component } from '@angular/core';
import { Master } from '../../service/master';
import Swal from 'sweetalert2';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste-patient',
  imports: [ Header , CommonModule ],
  templateUrl: './liste-patient.html',
  styleUrl: './liste-patient.css'
})
export class ListePatient {

  patientList: any[] = [];

  constructor(private master: Master) {}

  ngOnInit(): void {
    this.getAllPatient();
  }

  getAllPatient() {
    this.master.getAllPatient().subscribe(
      (res: any) => {
        this.patientList = res.data ?? [];

        // 🔹 Tri par ID croissant
        this.patientList.sort((a, b) => a.patientId - b.patientId);

        // 👉 si tu préfères trier par nom :
        // this.patientList.sort((a, b) => a.name.localeCompare(b.name));
      },
      (error) => {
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
    );
  }
}
