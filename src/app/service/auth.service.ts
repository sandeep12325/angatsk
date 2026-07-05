import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environment';

export interface UserSession {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  
  // Writable Signal for keeping track of the current authenticated user session
  currentUser = signal<UserSession | null>(null);

  // Computed signals derived from the current user session signal
  isLoggedIn = computed(() => this.currentUser() !== null);
  userRole = computed(() => this.currentUser()?.role || null);
  isAdmin = computed(() => this.currentUser()?.role === 'admin');
  isTeacher = computed(() => this.currentUser()?.role === 'teacher');

  constructor(private http: HttpClient) {
    this.loadSession();
  }

  /**
   * Log in user by hitting the backend API.
   */
  login(credentials: { email: string; password?: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap((res) => {
        if (res && res.token) {
          const sessionData: UserSession = {
            _id: res._id,
            name: res.name,
            email: res.email,
            role: res.role,
            token: res.token
          };
          this.setSession(sessionData);
        }
      })
    );
  }

  /**
   * Register a user (students, teachers, admins) by hitting the backend API.
   */
  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  /**
   * Fetch details of currently logged in user profile using the active token.
   */
  getProfile(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/me`);
  }

  /**
   * Log user out and clean local storage session.
   */
  logout(): void {
    localStorage.removeItem('school_mgmt_token');
    localStorage.removeItem('school_mgmt_user');
    this.currentUser.set(null);
  }

  /**
   * Save session data to local storage and update current session signal.
   */
  private setSession(session: UserSession): void {
    localStorage.setItem('school_mgmt_token', session.token);
    localStorage.setItem('school_mgmt_user', JSON.stringify(session));
    this.currentUser.set(session);
  }

  /**
   * Load session from local storage on app load.
   */
  private loadSession(): void {
    const token = localStorage.getItem('school_mgmt_token');
    const userJson = localStorage.getItem('school_mgmt_user');
    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as UserSession;
        this.currentUser.set(user);
      } catch (e) {
        this.logout();
      }
    }
  }
}
