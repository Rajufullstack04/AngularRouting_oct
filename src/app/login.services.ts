import { Injectable } from "@angular/core";


@Injectable({providedIn:'root'})
export class LoginServices{
    getlogins(){
        return [
            {       
             loginId : 1,
             loginName : "raju",
             loginlocation : "kadiri"
            },
             {       
             loginId : 2,
             loginName : "venky",
             loginlocation : "hyb"
            }]

    }
    getloginlist(){
        return [
            {
                loginId : 1,
                loginName : "Raju",
                age : 25,
                location : "kaddiri",

            },
             {
                loginId : 2,
                loginName : "Venky",
                age : 29,
                location : "hyb",

            },

        ]
    }

}









