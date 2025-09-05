import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-view.component.html',
  styleUrls: ['./student-view.component.css']
})
export class StudentViewComponent implements OnInit {
  @Input() studentId: number | null = null;
  @Output() back = new EventEmitter<void>();
  
  student: Student | null = null;

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    if (this.studentId) {
      this.studentService.getStudentById(this.studentId).subscribe({
        next: (data) => {
          this.student = data;
        },
        error: (error) => {
          console.error('Error fetching student:', error);
          this.student = null;
        }
      });
    }
  }

  onBack(): void {
    this.back.emit();
  }

  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }
}