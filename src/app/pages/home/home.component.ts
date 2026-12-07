import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { homeFaqs, offerings, programsByKind, reasons, school, teachers } from '../../data/catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly school = school;
  readonly reasons = reasons;
  readonly offerings = offerings;
  readonly courses = programsByKind('in-person').slice(0, 6);
  readonly teacher = teachers[0];
  readonly faqs = homeFaqs;
}
