import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';
import { StudentFormComponent } from '../student-form/student-form.component';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, StudentFormComponent],
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {

  students: any[] = [];

  selectedStudent: any = null;
  showForm = false;

  // 🔥 optional loading flag (good practice)
  isLoading: boolean = false;

  // 🔥 optional error message
  errorMessage: string = '';

  constructor(private service: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
  this.isLoading = true;
  this.errorMessage = '';

  this.service.getStudents().subscribe({
    next: (data: any) => {   // ✅ IMPORTANT FIX HERE

      console.log("DATA LOADED:", data);

      // ✅ SAFE handling
      if (Array.isArray(data)) {
        this.students = data;
      } else if (data && data.data) {
        this.students = data.data;
      } else {
        this.students = [];
      }

      this.isLoading = false;
    },
    error: (err) => {
      console.log("API ERROR:", err);

      this.errorMessage = 'Failed to load students';
      this.isLoading = false;
    }
  });
}

  // ✅ ADD NEW STUDENT
  addNew() {
    this.selectedStudent = null;
    this.showForm = true;
  }

  // ✅ EDIT STUDENT
  edit(student: any) {
    this.selectedStudent = { ...student }; // safe copy
    this.showForm = true;
  }

  // ✅ DELETE STUDENT
  delete(id: number) {

    if (!confirm("Are you sure you want to delete this student?")) {
      return;
    }

    this.service.deleteStudent(id).subscribe({
      next: () => {
        console.log("Deleted successfully");
        this.loadStudents();
      },
      error: (err) => {
        console.log("Delete Error:", err);
        this.errorMessage = "Delete failed. Check backend API.";
      }
    });
  }

  // ✅ CLOSE FORM CALLBACK
  closeForm(refresh: boolean) {
  this.showForm = false;

  // 🔥 ALWAYS reload (simplest + reliable)
  this.loadStudents();
}

}
