import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environment';

@Injectable({
  providedIn: 'root'
})
export class SchoolService {
  private baseUrl = environment.apiUrl;

  // Signals for storing current list state in memory for reactive bindings
  students = signal<any[]>([]);
  teachers = signal<any[]>([]);
  classes = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  // ==========================================
  // STUDENT API OPERATIONS
  // ==========================================

  loadStudents(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/students`).pipe(
      tap(res => {
        if (res && res.data) {
          this.students.set(res.data);
        }
      })
    );
  }

  getStudentById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/students/${id}`);
  }

  updateStudent(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/students/${id}`, data).pipe(
      tap(() => this.loadStudents().subscribe())
    );
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/students/${id}`).pipe(
      tap(() => {
        // Optimistically remove from state or reload list
        this.students.update(curr => curr.filter(s => s._id !== id));
      })
    );
  }

  // ==========================================
  // TEACHER API OPERATIONS
  // ==========================================

  loadTeachers(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/teachers`).pipe(
      tap(res => {
        if (res && res.data) {
          this.teachers.set(res.data);
        }
      })
    );
  }

  getTeacherById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/teachers/${id}`);
  }

  updateTeacher(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/teachers/${id}`, data).pipe(
      tap(() => this.loadTeachers().subscribe())
    );
  }

  deleteTeacher(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/teachers/${id}`).pipe(
      tap(() => {
        this.teachers.update(curr => curr.filter(t => t._id !== id));
      })
    );
  }

  // ==========================================
  // CLASS API OPERATIONS
  // ==========================================

  loadClasses(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/classes`).pipe(
      tap(res => {
        if (res && res.data) {
          this.classes.set(res.data);
        }
      })
    );
  }

  createClass(data: { name: string; section: string; classTeacher?: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/classes`, data).pipe(
      tap(() => this.loadClasses().subscribe())
    );
  }

  getClassById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/classes/${id}`);
  }

  updateClass(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/classes/${id}`, data).pipe(
      tap(() => {
        this.loadClasses().subscribe();
        this.loadStudents().subscribe(); // In case student references changed
      })
    );
  }

  deleteClass(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/classes/${id}`).pipe(
      tap(() => {
        this.classes.update(curr => curr.filter(c => c._id !== id));
        this.loadStudents().subscribe(); // Unlinked students will need their class status refreshed
      })
    );
  }

  addStudentToClass(classId: string, studentId: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/classes/${classId}/students`, { studentId }).pipe(
      tap(() => {
        this.loadClasses().subscribe();
        this.loadStudents().subscribe();
      })
    );
  }

  removeStudentFromClass(classId: string, studentId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/classes/${classId}/students/${studentId}`).pipe(
      tap(() => {
        this.loadClasses().subscribe();
        this.loadStudents().subscribe();
      })
    );
  }
}
