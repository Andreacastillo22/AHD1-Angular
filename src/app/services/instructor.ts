import { Injectable } from '@angular/core';
import { InstructorModel } from '../models/instructor.model';
import { INSTRUCTORES } from '../data/instructores.data';
import { Instructores } from '../pages/instructores/instructores';

@Injectable({
  providedIn: 'root',
})
export class InstructorService {
  obtenerInstructores(): InstructorModel[]{
    return INSTRUCTORES;
  }
getInstructoresDestacados(): InstructorModel[] {
  return INSTRUCTORES.filter(instructor => instructor.destacado);
}
}