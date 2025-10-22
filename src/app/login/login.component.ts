import { Component, OnInit } from '@angular/core';
import { LoginServices } from '../login.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  constructor(private loginservices:LoginServices, private router:Router){}

  Logins:any = [];
  ngOnInit(): void {
    this.Logins=this.loginservices.getlogins();
  }
evntNaigation(loginId:any){
  // based on handal  with params (button)--------------------
  this.router.navigate(['/Login-list',loginId]);

  // based on handal  with queryparams (button)-------------------------

  // this.router.navigate(['/Login-list'],{queryParams:{ID:loginId}})

    // based on handal  with fragment (button)-----------------------
  // this.router.navigate(['/Login-list'],{fragment:loginId});

}
}
