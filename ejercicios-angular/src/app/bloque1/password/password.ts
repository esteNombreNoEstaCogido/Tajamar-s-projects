import { Component } from '@angular/core';

@Component({
  selector: 'app-password',
  imports: [],
  templateUrl: './password.html',
  styleUrl: './password.css',
})
export class Password {
  mostrarPassword = false;

  alternarPassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }
}