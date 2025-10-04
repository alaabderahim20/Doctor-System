import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-login',
  imports: [ FormsModule ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginObj: any = {

    userName: '',
    password: ''
  };

  router = inject(Router);

  onLogin() {

    if(this.loginObj.userName == 'admin' && this.loginObj.password == '112233')
    {

      this.router.navigateByUrl("/Dashboard")
    }
    else {
      Swal.fire({
          icon: 'error',
          title: 'ERROR !!',
          text: 'Incorrect username or password ❌',
          confirmButtonColor: 'rgba(8, 138, 189, 1)'
        });   
     }
  }
}
