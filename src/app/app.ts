import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cursos } from './pages/cursos/cursos';
import { Navbar } from './componentes/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
