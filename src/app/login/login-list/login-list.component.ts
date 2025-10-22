import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoginServices } from 'src/app/login.services';

@Component({
  selector: 'app-login-list',
  templateUrl: './login-list.component.html',
  styleUrls: ['./login-list.component.css']
})
export class LoginListComponent implements OnInit {

 constructor(private ARouter:ActivatedRoute , public loginservices:LoginServices){

 }

 selectedID:any;
 LoginInfo:any;
  ngOnInit(): void {
    this.ARouter.params.subscribe((result)=>{
      console.log("From Params",result);

      this.LoginInfo = result;


      let Loginlist=this.loginservices.getloginlist();
      // setTimeout(() =>{
      this.selectedID=Loginlist.filter((Custmer)=>{
        return Custmer.loginId == Number(result['loginId']);

      });
      // },1000);

    })
    // this.ARouter.queryParams.subscribe((result)=>{
    //   console.log("From QueryParams",result);

    //   this.LoginInfo = result;


    //   let Loginlist=this.loginservices.getloginlist();
    //   this.selectedID=Loginlist.filter((Custmer)=>{
    //     return Custmer.loginId == Number(result['ID']);
    //   })
    // })
    //  this.ARouter.fragment.subscribe((result)=>{
    //   console.log("From fragment",result);

    //   this.LoginInfo = result;


    //   let Loginlist=this.loginservices.getloginlist();
    //   this.selectedID=Loginlist.filter((Custmer)=>{
    //     return Custmer.loginId == Number(result) ;
    //   });
    // })
    
    


  }

  
}
