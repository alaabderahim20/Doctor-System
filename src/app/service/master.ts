import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Master {

  apiEndPint: string = "https://freeapi.miniprojectideas.com/api/HospitalAppointment/"

  constructor( private _http: HttpClient){

  }
  

  createNew(obj: any): Observable<any> {
    return this._http.post(this.apiEndPint + "AddNewAppointment" , obj)
  }

  getAllAppointment(): Observable<any>{
    return this._http.get < Observable<any> >(this.apiEndPint + "GetAllAppointments")
  }

  getAllTodaysAppointment(): Observable<any>{
    return this._http.get < Observable<any> >(this.apiEndPint + "GetTodaysAppointments")
  }

  markAppointmentDone(appointmentId: number): Observable<any>{
    return this._http.get < Observable<any> >(this.apiEndPint + "MarkAppointmentDone?appointmentId=" + appointmentId)
  }

  deleteAppoitment(appointmentId: number): Observable<any>{
    return this._http.delete < Observable<any> >(this.apiEndPint + "DeleteAppointmentByAppointment?appointmentId=" + appointmentId)
  }

  getDataDashboard() {
    return this._http.get < Observable<any> > (this.apiEndPint + "GetDashboardData")
  }

  getAppointmentById(appointmentId: number): Observable<any> {
    return this._http.get < Observable<any> >(this.apiEndPint + "GetAppointmentByAppointmentId?appointmentId=" + appointmentId)

  }

  getAllPatient() : Observable<any> {
    return this._http.get < Observable<any> > (this.apiEndPint + "GetAllPatients")
  }
}
