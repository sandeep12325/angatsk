import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService, Student } from '../service/api.service';
import { catchError, EMPTY, switchMap } from 'rxjs';

@Component({
  selector: 'app-userform',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './userform.component.html',
  styleUrl: './userform.component.scss'
})
export class UserformComponent implements OnInit {
  form: FormGroup;
  students: Student[] = [];
  editStudentId: string | null = null;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  ngOnInit() {
    this.loadStudents();
    console.log("ggg");

  }

  loadStudents() {
    // this.apiService.getStudents().subscribe({
    //   next: (data) => {
    //     this.students = data;
    //   },
    //   error: (err) => {
    //     console.error('Error fetching students:', err);
    //     this.errorMessage = 'Failed to load students. Please ensure the backend is running.';
    //   }
    // });

    this.apiService.getStudents().pipe(
      catchError(err => {
        console.log('Error fetching students:', err);
        this.errorMessage = 'Failed to load students. Please ensure the backend is running.'
        return EMPTY;
      })
    ).subscribe({
      next: (data) => {
        this.students = data;
      }
    })
  }

  editStudent(student: Student) {
    this.editStudentId = student._id || null;
    this.form.patchValue({
      name: student.name,
      email: student.email,
      mobile: student.mobile
    });
    this.clearMessages();
  }

  deleteStudent(id?: string) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this student?')) {
      this.apiService.deleteStudent(id).subscribe({
        next: (res) => {
          this.successMessage = 'Student deleted successfully!';
          this.loadStudents();
          if (this.editStudentId === id) {
            this.cancelEdit();
          }
        },
        error: (err) => {
          console.error('Error deleting student:', err);
          this.errorMessage = 'Failed to delete student.';
        }
      });
    }
  }

  onSubmit() {
    debugger
    if (this.form.invalid) return;

    const payload: Student = {
      name: this.form.value.name,
      email: this.form.value.email,
      mobile: Number(this.form.value.mobile)
    };

    const isEdit = !!this.editStudentId;
    const request$ = isEdit && this.editStudentId
      ? this.apiService.updateStudent(this.editStudentId, payload)
      : this.apiService.addStudent(payload);

    request$.pipe(
      switchMap(() => this.apiService.getStudents()),
      catchError((err) => {
        console.error('Error submitting student:', err);
        this.errorMessage = err.error?.message || `Failed to ${isEdit ? 'update' : 'add'} student.`;
        return EMPTY;
      })
    ).subscribe({
      next: (students) => {
        this.students = students;
        this.successMessage = isEdit ? 'Student updated successfully!' : 'Student added successfully!';
        if (isEdit) {
          this.cancelEdit();
        } else {
          this.form.reset();
        }
      }
    });
  }
  // onSubmit() {
  //   if (this.form.invalid) return;
  //   const payload: Student = {
  //     name: this.form.value.name,
  //     email: this.form.value.email,
  //     mobile: Number(this.form.value.mobile)
  //   };
  //   if (this.editStudentId) {
  //     this.apiService.updateStudent(this.editStudentId, payload).subscribe({
  //       next: (res) => {
  //         this.successMessage = 'Student updated successfully!';
  //         this.loadStudents();
  //         this.cancelEdit();
  //       },
  //       error: (err) => {
  //         console.error('Error updating student:', err);
  //         this.errorMessage = err.error?.message || 'Failed to update student.';
  //       }
  //     });
  //   } else {
  //     this.apiService.addStudent(payload).subscribe({
  //       next: (res) => {
  //         this.successMessage = 'Student added successfully!';
  //         this.loadStudents();
  //         this.form.reset();
  //       },
  //       error: (err) => {
  //         console.error('Error adding student:', err);
  //         this.errorMessage = err.error?.message || 'Failed to add student.';
  //       }
  //     });
  //   }
  // }

  cancelEdit() {
    this.editStudentId = null;
    this.form.reset();
    this.clearMessages();
  }

  clearMessages() {
    this.errorMessage = null;
    this.successMessage = null;
  }
}
