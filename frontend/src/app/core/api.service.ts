import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course, Enrollment } from './models';

const API = 'https://learnhub-xh5g.onrender.com/api';
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  courses()                 { return this.http.get<Course[]>(`${API}/courses`); }
  course(id: string | number) { return this.http.get<Course>(`${API}/courses/${id}`); }
  enroll(data: { courseId: number; name: string; email: string }) {
    return this.http.post<Enrollment>(`${API}/enrollments`, data);
  }
}
