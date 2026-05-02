import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-company-form',
  imports: [ReactiveFormsModule],
  templateUrl: './company-form.html',
  styleUrl: './company-form.css',
})
export class CompanyForm {
private fb = inject(FormBuilder);
  
  public spheres = [
    { id: 1, name: 'IT' },
    { id: 2, name: 'Finance' },
    { id: 35, name: 'Marketing' },
    { id: 4, name: 'Education' },
    { id: 5, name: 'Medicine' }
  ];

  public companyForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    idCode: ['', [Validators.required, Validators.pattern('^[0-9]{9,11}$')]],
    foundedDate: ['', [Validators.required, this.dateRangeValidator.bind(this)]], 
    selectedSpheres: this.fb.array([]) 
  });

  dateRangeValidator(control: AbstractControl) {
    if (!control.value) return null;
    
    const selectedDate = new Date(control.value);
    const year = selectedDate.getFullYear();

    if (isNaN(year) || year < 2000 || year > 2026) {
      return { invalidYear: true };
    }
    return null;
  }

  public submittedData = signal<any>(null);

 onCheckboxChange(e: any) {
    const checkArray: FormArray = this.companyForm.get('selectedSpheres') as FormArray;
    const value = Number(e.target.value);

    if (e.target.checked) {
      checkArray.push(new FormControl(value));
    } else {
      const index = checkArray.controls.findIndex(x => x.value === value);
      if (index !== -1) checkArray.removeAt(index);
    }
    
    this.companyForm.get('selectedSpheres')?.updateValueAndValidity();
  }


 onSubmit() {
    if (this.companyForm.valid) {
      this.submittedData.set(this.companyForm.value);
    }
  }
  getSphereNames(ids: number[]): string {
  return this.spheres
    .filter(s => ids.includes(s.id)) 
    .map(s => s.name)               
    .join(', ');                    
}
}