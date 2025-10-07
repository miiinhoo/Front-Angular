import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone:true,
  imports:[CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  appName = "Angular 입문 프로젝트";
  developer = "김민호";
  showInfo(){
    alert(`${this.developer}가 만든 ${this.appName}`)
  }
  isLogin: boolean = false;
  
  toggleLogin(){
    this.isLogin = !this.isLogin;
  }
}
