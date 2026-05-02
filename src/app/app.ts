import { Component, signal } from '@angular/core';
import { CompanyForm } from './company-form/company-form';

@Component({
  selector: 'app-root',
  imports: [CompanyForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularTask7-ReactiveForms');
}
