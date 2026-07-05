import { Component, OnInit, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { SchoolService } from '../service/school.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  public schoolService = inject(SchoolService);
  private router = inject(Router);

  // Navigation active tab: 'overview' | 'students' | 'teachers' | 'classes' | 'register'
  activeTab = signal<string>('overview');

  // Inject services
  currentUser = this.authService.currentUser;
  students = this.schoolService.students;
  teachers = this.schoolService.teachers;
  classes = this.schoolService.classes;

  // Search/Filter properties
  studentSearch = signal<string>('');
  teacherSearch = signal<string>('');
  classFilter = signal<string>('');

  // Computed filtered lists
  filteredStudents = computed(() => {
    const search = this.studentSearch().toLowerCase();
    const clsFilter = this.classFilter();
    return this.students().filter(s => {
      const nameMatch = s.user?.name?.toLowerCase().includes(search) || s.rollNumber?.toLowerCase().includes(search);
      const classMatch = !clsFilter || s.class?._id === clsFilter;
      return nameMatch && classMatch;
    });
  });

  filteredTeachers = computed(() => {
    const search = this.teacherSearch().toLowerCase();
    return this.teachers().filter(t => {
      return t.user?.name?.toLowerCase().includes(search) || t.employeeId?.toLowerCase().includes(search);
    });
  });

  // Overview quick stats
  totalStudents = computed(() => this.students().length);
  totalTeachers = computed(() => this.teachers().length);
  totalClasses = computed(() => this.classes().length);
  avgClassOccupancy = computed(() => {
    const clsCount = this.classes().length;
    if (clsCount === 0) return 0;
    const enrolled = this.students().filter(s => s.class).length;
    return parseFloat((enrolled / clsCount).toFixed(1));
  });

  // Editing forms state
  editingStudent: any = null;
  editingTeacher: any = null;
  editingClass: any = null;
  selectedClassForDetail: any = null;
  studentIdToAdd: string = '';

  // Form values for Create Class
  newClassName = '';
  newClassSection = '';
  newClassTeacherId = '';

  // Form values for Register User
  regName = '';
  regEmail = '';
  regPassword = '';
  regRole: 'student' | 'teacher' = 'student';
  // Student-specific register inputs
  regRollNumber = '';
  regDob = '';
  regGender = 'Male';
  regGuardianName = '';
  regGuardianPhone = '';
  regAddress = '';
  // Teacher-specific register inputs
  regEmployeeId = '';
  regSpecialization = '';
  regPhone = '';
  regSalary = 0;

  // Feedback notifications
  successMsg = '';
  errorMsg = '';

  constructor() {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.refreshAllData();
  }

  refreshAllData(): void {
    this.schoolService.loadStudents().subscribe();
    this.schoolService.loadTeachers().subscribe();
    this.schoolService.loadClasses().subscribe();
  }

  selectTab(tab: string): void {
    this.activeTab.set(tab);
    this.clearAlerts();
    this.cancelAllEdits();
  }

  clearAlerts(): void {
    this.successMsg = '';
    this.errorMsg = '';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // ==========================================
  // STUDENT EDIT & DELETE
  // ==========================================
  startEditStudent(student: any): void {
    this.editingStudent = { 
      ...student,
      name: student.user?.name || '',
      classId: student.class?._id || ''
    };
  }

  saveStudent(): void {
    this.clearAlerts();
    const updatePayload = {
      name: this.editingStudent.name,
      rollNumber: this.editingStudent.rollNumber,
      dateOfBirth: this.editingStudent.dateOfBirth,
      gender: this.editingStudent.gender,
      guardianName: this.editingStudent.guardianName,
      guardianPhone: this.editingStudent.guardianPhone,
      address: this.editingStudent.address,
      classId: this.editingStudent.classId
    };

    this.schoolService.updateStudent(this.editingStudent._id, updatePayload).subscribe({
      next: () => {
        this.successMsg = 'Student profile updated successfully!';
        this.editingStudent = null;
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error updating student details.';
      }
    });
  }

  deleteStudent(id: string): void {
    if (confirm('Are you sure you want to delete this student and their user account?')) {
      this.clearAlerts();
      this.schoolService.deleteStudent(id).subscribe({
        next: () => {
          this.successMsg = 'Student profile deleted successfully!';
          this.refreshAllData();
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error deleting student.';
        }
      });
    }
  }

  // ==========================================
  // TEACHER EDIT & DELETE
  // ==========================================
  startEditTeacher(teacher: any): void {
    this.editingTeacher = { 
      ...teacher,
      name: teacher.user?.name || '',
      specializationStr: Array.isArray(teacher.specialization) 
        ? teacher.specialization.join(', ') 
        : teacher.specialization || ''
    };
  }

  saveTeacher(): void {
    this.clearAlerts();
    const specArray = this.editingTeacher.specializationStr
      ? this.editingTeacher.specializationStr.split(',').map((s: string) => s.trim())
      : [];

    const updatePayload = {
      name: this.editingTeacher.name,
      employeeId: this.editingTeacher.employeeId,
      specialization: specArray,
      phone: this.editingTeacher.phone,
      salary: this.editingTeacher.salary
    };

    this.schoolService.updateTeacher(this.editingTeacher._id, updatePayload).subscribe({
      next: () => {
        this.successMsg = 'Teacher profile updated successfully!';
        this.editingTeacher = null;
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error updating teacher details.';
      }
    });
  }

  deleteTeacher(id: string): void {
    if (confirm('Are you sure you want to delete this teacher and their user account?')) {
      this.clearAlerts();
      this.schoolService.deleteTeacher(id).subscribe({
        next: () => {
          this.successMsg = 'Teacher profile deleted successfully!';
          this.refreshAllData();
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error deleting teacher.';
        }
      });
    }
  }

  // ==========================================
  // CLASS MANAGEMENT
  // ==========================================
  createClass(): void {
    this.clearAlerts();
    if (!this.newClassName || !this.newClassSection) {
      this.errorMsg = 'Please enter both Class Name and Section.';
      return;
    }

    const payload = {
      name: this.newClassName,
      section: this.newClassSection,
      classTeacher: this.newClassTeacherId || undefined
    };

    this.schoolService.createClass(payload).subscribe({
      next: () => {
        this.successMsg = `Class ${this.newClassName} - ${this.newClassSection} created successfully!`;
        this.newClassName = '';
        this.newClassSection = '';
        this.newClassTeacherId = '';
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error creating class.';
      }
    });
  }

  startEditClass(cls: any): void {
    this.editingClass = {
      ...cls,
      classTeacherId: cls.classTeacher?._id || ''
    };
  }

  saveClass(): void {
    this.clearAlerts();
    const payload = {
      name: this.editingClass.name,
      section: this.editingClass.section,
      classTeacher: this.editingClass.classTeacherId || null
    };

    this.schoolService.updateClass(this.editingClass._id, payload).subscribe({
      next: () => {
        this.successMsg = 'Class details updated successfully!';
        this.editingClass = null;
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error updating class details.';
      }
    });
  }

  deleteClass(id: string): void {
    if (confirm('Are you sure you want to delete this class? Associated students will be unlinked.')) {
      this.clearAlerts();
      this.schoolService.deleteClass(id).subscribe({
        next: () => {
          this.successMsg = 'Class deleted successfully!';
          this.refreshAllData();
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error deleting class.';
        }
      });
    }
  }

  viewClassDetails(cls: any): void {
    this.selectedClassForDetail = cls;
    this.studentIdToAdd = '';
    this.clearAlerts();
  }

  addStudentToClass(): void {
    if (!this.studentIdToAdd) return;
    this.clearAlerts();
    this.schoolService.addStudentToClass(this.selectedClassForDetail._id, this.studentIdToAdd).subscribe({
      next: (res) => {
        this.successMsg = 'Student enrolled in class successfully!';
        this.studentIdToAdd = '';
        // Update selected class detail view
        this.schoolService.getClassById(this.selectedClassForDetail._id).subscribe(detailRes => {
          this.selectedClassForDetail = detailRes.data;
        });
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error enrolling student.';
      }
    });
  }

  removeStudentFromClass(studentId: string): void {
    if (confirm('Are you sure you want to remove this student from the class?')) {
      this.clearAlerts();
      this.schoolService.removeStudentFromClass(this.selectedClassForDetail._id, studentId).subscribe({
        next: () => {
          this.successMsg = 'Student removed from class successfully!';
          // Update selected class detail view
          this.schoolService.getClassById(this.selectedClassForDetail._id).subscribe(detailRes => {
            this.selectedClassForDetail = detailRes.data;
          });
          this.refreshAllData();
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error removing student.';
        }
      });
    }
  }

  // ==========================================
  // REGISTER NEW USERS
  // ==========================================
  registerUser(): void {
    this.clearAlerts();
    if (!this.regName || !this.regEmail || !this.regPassword) {
      this.errorMsg = 'Name, Email, and Password are required fields.';
      return;
    }

    let payload: any = {
      name: this.regName,
      email: this.regEmail,
      password: this.regPassword,
      role: this.regRole
    };

    if (this.regRole === 'student') {
      payload = {
        ...payload,
        rollNumber: this.regRollNumber || undefined,
        dateOfBirth: this.regDob || undefined,
        gender: this.regGender,
        guardianName: this.regGuardianName || undefined,
        guardianPhone: this.regGuardianPhone || undefined,
        address: this.regAddress || undefined
      };
    } else {
      const specArray = this.regSpecialization
        ? this.regSpecialization.split(',').map(s => s.trim())
        : [];
      payload = {
        ...payload,
        employeeId: this.regEmployeeId || undefined,
        specialization: specArray,
        phone: this.regPhone || undefined,
        salary: this.regSalary || 0
      };
    }

    this.authService.register(payload).subscribe({
      next: (res) => {
        this.successMsg = `New ${this.regRole} account created successfully for ${this.regName}!`;
        this.resetRegisterForm();
        this.refreshAllData();
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Error registering new account.';
      }
    });
  }

  resetRegisterForm(): void {
    this.regName = '';
    this.regEmail = '';
    this.regPassword = '';
    this.regRollNumber = '';
    this.regDob = '';
    this.regGender = 'Male';
    this.regGuardianName = '';
    this.regGuardianPhone = '';
    this.regAddress = '';
    this.regEmployeeId = '';
    this.regSpecialization = '';
    this.regPhone = '';
    this.regSalary = 0;
  }

  cancelAllEdits(): void {
    this.editingStudent = null;
    this.editingTeacher = null;
    this.editingClass = null;
    this.selectedClassForDetail = null;
  }
}
