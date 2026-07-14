import { Component, OnInit } from '@angular/core';
import { InstructorCard } from '../../componentes/instructor-card/instructor-card';
import { InstructorModel } from '../../models/instructor.model';
import { InstructorService } from '../../services/instructor';

@Component({
  selector: 'app-instructores',
  imports: [InstructorCard],
  templateUrl: './instructores.html',
  styleUrl: './instructores.css',
})
export class Instructores {
  instructores: InstructorModel[] =[];
  constructor(private instruservice: InstructorService){}
   ngOnInit(){
      this.instructores = this.instruservice.obtenerInstructores();
    }
}

