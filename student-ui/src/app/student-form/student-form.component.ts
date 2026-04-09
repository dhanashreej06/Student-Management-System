import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent {

  student: any = {};

  // 🔥 HANDLE INPUT PROPERLY
  @Input() set studentData(value: any) {
    if (value) {
      this.student = { ...value }; // EDIT
    } else {
      this.student = {            // ADD
        id: 0,
        name: '',
        email: '',
        age: null,
        course: ''
      };
    }
  }

  @Output() close = new EventEmitter<boolean>();

  constructor(private service: StudentService) {}
save() {

  if (!this.student.id || this.student.id === 0) {

    this.service.addStudent(this.student).subscribe({
      next: () => {
        console.log("ADD SUCCESS");
        this.close.emit(true); // ✅ IMPORTANT
      }
    });

  } else {

    this.service.updateStudent(this.student).subscribe({
      next: () => {
        console.log("UPDATE SUCCESS");
        this.close.emit(true); // ✅ IMPORTANT
      }
    });

  }
}

  
  cancel() {
    this.close.emit(false);
  }
}
