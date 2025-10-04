import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Master } from '../../service/master';

@Component({
  selector: 'app-dashboard',
  imports: [ Header ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  todaysTotalAppointments: number = 3 ;
  constructor( private master: Master ) {}

  ngOnInit() : void {


    this.loadTodayAppointment();
  }

  loadTodayAppointment() {
    this.master.getDataDashboard().subscribe((res:any) => {
      this.loadTodayAppointment = res.data.todaysTotalAppointments;
    }, error => {
      this.todaysTotalAppointments = 0 ;
    })
  }

}
