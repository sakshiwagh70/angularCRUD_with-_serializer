import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  
  @Output() addStudent = new EventEmitter<void>();
  @Output() viewStudent = new EventEmitter<number>();
  @Output() editStudent = new EventEmitter<number>();

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        console.error('Error fetching students:', error);
        alert('Failed to load students. Please try again.');
      }
    });
  }

  onViewStudent(id: number): void {
    this.viewStudent.emit(id);
  }

  onEditStudent(id: number): void {
    this.editStudent.emit(id);
  }

  onDeleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student record?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
          alert('Student deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          alert('Failed to delete student. Please try again.');
        }
      });
    }
  }

  onAddStudent(): void {
    this.addStudent.emit();
  }

  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }
}