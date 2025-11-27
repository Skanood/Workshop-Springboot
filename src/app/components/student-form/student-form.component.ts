import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// Custom validator: student must be older than 20
function ageValidator(control: AbstractControl) {
  if (!control.value) return null;
  const birth = new Date(control.value);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age < 20 ? { underAge: true } : null;
}

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  id!: number; // ✅ needed for edit mode

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute, // ✅ inject route
    private service: StudentService
  ) {}

  ngOnInit(): void {
    // Initialize the form
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', [Validators.required, ageValidator]]
    });

    // Check if editing an existing student
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEdit = true;
      this.service.getById(this.id).subscribe(student => {
        // Patch form with existing student data
        this.form.patchValue(student);
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const student: Student = this.form.value;

    if (this.isEdit) {
      this.service.update(this.id, student).subscribe(() =>
        this.router.navigate(['/'])
      );
    } else {
      this.service.create(student).subscribe(() =>
        this.router.navigate(['/'])
      );
    }
  }
}
