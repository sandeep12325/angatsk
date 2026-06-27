import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/user';
import { Subject, Observable } from 'rxjs';

export interface Student {
  _id?: string;
  name: string;
  email: string;
  mobile: number;
  __v?: number;
}

export interface StudentApiResponse<T = any> {
  status: boolean;
  message?: string;
  data: T;
}

interface apires {
  userId: number;
  id: number;
  title: number;
  body: string
}
@Injectable({
  providedIn: 'root'
})
export class ApiService {

  sharedata = new Subject();

  constructor(private http: HttpClient) { }

  usershtml = [
    {
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      mobile: '9876543210'
    },
    {
      name: 'Aman Verma',
      email: 'aman@gmail.com',
      mobile: '9876501234'
    },
    {
      name: 'jaan',
      email: 'rohit@gmail.com',
      mobile: '9999988888'
    }
  ];

  person = {
    id: 1,
    personalInfo: {
      firstName: "Rahul",
      lastName: "Sharma",
      age: 28,
      gender: "Male",

      contact: {
        email: "rahul@example.com",
        phone: "9876543210",

        address: {
          houseNo: "A-101",
          street: "MG Road",
          city: "Delhi",
          pincode: 110001,

          location: {
            lat: 28.6139,
            lng: 77.2090,

            nearbyPlaces: [
              {
                name: "Metro Station",

                details: {
                  distance: "500m",

                  transport: {
                    type: "Auto",

                    availability: {
                      morning: true,
                      evening: true,

                      drivers: [
                        {
                          driverName: "Ramesh",

                          vehicle: {
                            model: "Auto Rickshaw",

                            documents: {
                              license: {
                                number: "DL12345",

                                validity: {
                                  start: "2024-01-01",
                                  end: "2029-01-01"
                                }
                              }
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              }
            ]
          }
        }
      }
    }
  };


  getFakeData() {
    return this.http.get("https://jsonplaceholder.typicode.com/posts")
  }

  private STORAGE_KEY = 'employees';

  saveEmployees(data: Employee[]) {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(data))
  }

  getEmployees(): Employee[] {
    let data = sessionStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getuser() {
    return this.http.get<apires[]>('https://jsonplaceholder.typicode.com/posts')
  }

  // Student API Methods
  private studentApiUrl = 'http://localhost:3000/api';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.studentApiUrl}/all`);
  }

  addStudent(student: Student): Observable<StudentApiResponse<Student>> {
    return this.http.post<StudentApiResponse<Student>>(`${this.studentApiUrl}/add`, student);
  }

  updateStudent(id: string, student: Student): Observable<StudentApiResponse<Student>> {
    return this.http.put<StudentApiResponse<Student>>(`${this.studentApiUrl}/${id}`, student);
  }

  deleteStudent(id: string): Observable<StudentApiResponse<Student>> {
    return this.http.delete<StudentApiResponse<Student>>(`${this.studentApiUrl}/${id}`);
  }

  trigger = signal('');

  notify(val: string) {
    this.trigger.set(val)
  }
}
