import { Injectable } from '@angular/core';


export interface User { id: string; }

@Injectable({ providedIn: 'root' })
export class Auth {
  private _user: User | null = null;

  get user() {return this._user;}
  get isLoggedIn() {return !!this._user;}

  login(id: string, pw:string) : boolean {
    if(id === "admin" && pw === "1234"){
      this._user = { id };
      return true;
    }
    return false;
  }
  logout(){
    this._user = null;
  }
  
}
