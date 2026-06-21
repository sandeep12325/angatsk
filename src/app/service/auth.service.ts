import { Injectable } from '@angular/core';

export interface User {
  email: string;
  password?: string;
  isFirstTimeLogin: boolean;
}

export interface AuthSession {
  email: string;
  isLoggedIn: boolean;
  isFirstTimeLogin: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private USERS_KEY = 'mock_users_db';
  private SESSION_KEY = 'auth_session';

  private defaultUsers: User[] = [
    { email: 'first@example.com', password: 'password123', isFirstTimeLogin: true },
    { email: 'regular@example.com', password: 'password123', isFirstTimeLogin: false }
  ];

  constructor() {
    this.initDatabase();
  }

  /**
   * Initialize mock users in localStorage if not already present.
   */
  private initDatabase(): void {
    if (!localStorage.getItem(this.USERS_KEY)) {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(this.defaultUsers));
    }
  }

  /**
   * Retrieve all users from localStorage.
   */
  private getUsers(): User[] {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : this.defaultUsers;
  }

  /**
   * Save the updated users list back to localStorage.
   */
  private saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  /**
   * Log user in by verifying credentials.
   */
  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (user) {
      const session: AuthSession = {
        email: user.email,
        isLoggedIn: true,
        isFirstTimeLogin: user.isFirstTimeLogin
      };
      sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      return true;
    }
    return false;
  }

  /**
   * Check if user is logged in.
   */
  isLoggedIn(): boolean {
    const session = this.getSession();
    return !!(session && session.isLoggedIn);
  }

  /**
   * Check if logged in user is logging in for the first time.
   */
  isFirstTimeLogin(): boolean {
    const session = this.getSession();
    return !!(session && session.isLoggedIn && session.isFirstTimeLogin);
  }

  /**
   * Retrieve current session details.
   */
  getSession(): AuthSession | null {
    const data = sessionStorage.getItem(this.SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }

  /**
   * Change password for the currently logged in user.
   */
  changePassword(password: string): boolean {
    const session = this.getSession();
    if (!session || !session.isLoggedIn) {
      return false;
    }

    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.email.toLowerCase() === session.email.toLowerCase());

    if (userIndex !== -1) {
      // Update password and flag
      users[userIndex].password = password;
      users[userIndex].isFirstTimeLogin = false;
      this.saveUsers(users);

      // Update active session
      session.isFirstTimeLogin = false;
      sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      return true;
    }

    return false;
  }

  /**
   * Log user out.
   */
  logout(): void {
    sessionStorage.removeItem(this.SESSION_KEY);
  }
}
