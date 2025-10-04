import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';
import { Master } from '../../service/master';

@Component({
  selector: 'app-details-patient',
  standalone: true,
  imports: [Header, CommonModule],
  templateUrl: './details-patient.html',
  styleUrls: ['./details-patient.css']
})
export class DetailsPatient {
  appointmentId!: number;
  appointment: any;

  constructor(private route: ActivatedRoute, private master: Master) {}

  ngOnInit(): void {
    // Récupérer l'id de l'URL
    this.appointmentId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.appointmentId) {
      this.getAppointmentByAppointmentId(this.appointmentId);
    }
  }

  getAppointmentByAppointmentId(appointmentId: number) {
    this.master.getAppointmentById(appointmentId).subscribe({
      next: (res) => {
        if (res && res.result && res.data) {
          this.appointment = res.data;
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du rendez-vous', err);
      }
    });
  }
}
