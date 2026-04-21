import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil implements OnInit {
  email: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const emailDaRota = this.route.snapshot.paramMap.get('email');
    const emailSalvo = sessionStorage.getItem('usuarioLogado');

    if (emailDaRota && emailDaRota === emailSalvo) {
      this.email = emailDaRota;
    } else {
      this.router.navigate(['/login']);
    }
  }

  sair() {
    sessionStorage.removeItem('usuarioLogado');
    this.router.navigate(['/login']);
  }
}