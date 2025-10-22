import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule,Routes } from '@angular/router';


import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { LoginComponent } from './login/login.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { LoginListComponent } from './login/login-list/login-list.component';
import { authGuard } from './auth.guard';


const routes:Routes =[
   {
    path:'',
    redirectTo : 'home',
    pathMatch : 'full'
  },
  {
    path:'home',
    component : HomeComponent,
  },
   {
    path:'aboutus',
    component : AboutusComponent,
  },
   {
    path:'login',
    component : LoginComponent,
  },
  // handal  based on the params ----------------------------------
  {
    path:'Login-list/:loginId',   
    component : LoginListComponent,
    
    canActivate:[authGuard]
  },
  // handal  based on the quearyparams ------- handal  based on the fragment also-------------
  // {
  //   path:'Login-list',      
  //   component : LoginListComponent,

  
  // },


   {
    path:'**',
    component : NotfoundComponent,
  }
];


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutusComponent,
    LoginComponent,
    NotfoundComponent,
    LoginListComponent
  ],
  imports: [
    BrowserModule,RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
