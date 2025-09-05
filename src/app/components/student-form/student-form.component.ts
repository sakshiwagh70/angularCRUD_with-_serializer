import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  @Input() studentId: number | null = null;
  @Input() isEditMode = false;
  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();
  
  student: any = {
    id: 0,
    name: '',
    city: '',
    address: '',
    birthDate: '',
    isActive: true,
    birth_date: function (birth_date: any): unknown {
      throw new Error('Function not implemented.');
    },
    is_active: function (is_active: any): unknown {
      throw new Error('Function not implemented.');
    },
    birthdate: ''
  };
  
  cities = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
    'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'
  ];

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    if (this.studentId && this.isEditMode) {
      this.studentService.getStudentById(this.studentId).subscribe({
        next: (data) => {
          this.student = data;
        },
        error: (error) => {
          console.error('Error fetching student:', error);
          alert('Failed to load student data. Please try again.');
        }
      });
    }
  }

  onSubmit(): void {
    if (this.isEditMode) {
      this.studentService.updateStudent(this.student).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.saved.emit();
        },
        error: (error) => {
          console.error('Error updating student:', error);
          alert('Failed to update student. Please try again.');
        }
      });
    } else {
      this.studentService.addStudent(this.student).subscribe({
        next: () => {
          alert('Student added successfully!');
          this.saved.emit();
        },
        error: (error) => {
          console.error('Error adding student:', error);
          alert('Failed to add student. Please try again.');
        }
      });
    }
  }

  onReset(): void {
    if (this.isEditMode && this.studentId) {
      this.studentService.getStudentById(this.studentId).subscribe({
        next: (data) => {
          this.student = data;
        },
        error: (error) => {
          console.error('Error fetching student:', error);
          alert('Failed to reset form. Please try again.');
        }
      });
    } else {
      this.student = {
        id: 0,
        name: '',
        city: '',
        address: '',
        birthDate: '',
        isActive: true
      };
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}