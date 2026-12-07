import { Component } from '@angular/core';
import { school, teachers } from '../../data/catalog';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
})
export class TeachersComponent {
  readonly school = school;
  readonly teachers = teachers;
}
