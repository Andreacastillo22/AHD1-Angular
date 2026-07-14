import { Component, OnInit } from '@angular/core';
import { Banner } from '../../componentes/banner/banner';
import { CursoCard } from '../../componentes/curso-card/curso-card';
import { CursoService } from '../../services/curso';
import { CursoModel } from '../../models/curso.model';
import { InstructorCard } from '../../componentes/instructor-card/instructor-card';
import { InstructorModel } from '../../models/instructor.model';
import { InstructorService } from '../../services/instructor';
import { Footer } from '../../componentes/footer/footer';


@Component({
  selector: 'app-home',
  imports: [Banner, CursoCard, InstructorCard, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  cursosDestacados: CursoModel[] = [];
  instructoresDestacados: InstructorModel[] = [];

  constructor(
    private cursoService: CursoService,
    private instructorService: InstructorService
  ){}

  ngOnInit(): void {
    
    this.cursosDestacados = this.cursoService.getCursosDestacados();
    this.instructoresDestacados = this.instructorService.getInstructoresDestacados();
  }

}