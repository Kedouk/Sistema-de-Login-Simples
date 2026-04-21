import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email: string = '';
  senha: string = '';
  erro: string = '';

  constructor(private router: Router) {}

  entrar() {
    if (this.email === 'admin@exemplo.com' && this.senha === '1234') {
      sessionStorage.setItem('usuarioLogado', this.email);
      this.router.navigate(['/perfil', this.email]);
    } else {
      this.erro = 'E-mail ou senha incorretos!';
    }
  }
}