import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../core/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  userId: string = "";
  password: string = "";
  errorMsg: string = "";

  constructor(private auth: Auth, private router: Router){}

  onSubmit(){
    const ok = this.auth.login(this.userId, this.password);
    if (ok){
      this.errorMsg = "";
      this.router.navigate(["/dashboard"]);
    }else{
      this.errorMsg = "아이디 또는 비밀번호가 올바르지 않습니다."
    }
  }
  
}
