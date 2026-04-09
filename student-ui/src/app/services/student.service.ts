import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'https://localhost:7124/api/student';

  constructor(private http: HttpClient) {}

  // 🔥 GET ALL
  getStudents() {
    const token = localStorage.getItem('token');

    return this.http.get(`${this.apiUrl}/ALL`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // 🔥 ADD
  addStudent(data: any) {
    const token = localStorage.getItem('token');

    return this.http.post(`${this.apiUrl}/ADD`, data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // 🔥 UPDATE
  updateStudent(data: any) {
    const token = localStorage.getItem('token');

    return this.http.put(`${this.apiUrl}/UPDATE`, data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // 🔥 DELETE
  deleteStudent(id: number) {
    const token = localStorage.getItem('token');

    return this.http.delete(`${this.apiUrl}/DELETE/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
}
