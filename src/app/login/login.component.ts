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
  this.router.navigate(['/Login-list',loginId])

}
}
