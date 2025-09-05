import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentViewComponent } from './components/student-view/student-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StudentListComponent, StudentFormComponent, StudentViewComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Student Management System';
  currentView: 'list' | 'form' | 'view' = 'list';
  selectedStudentId: number | null = null;
  isEditMode = false;

  showListView(): void {
    this.currentView = 'list';
    this.selectedStudentId = null;
  }

  showAddForm(): void {
    this.currentView = 'form';
    this.isEditMode = false;
    this.selectedStudentId = null;
  }

  showEditForm(studentId: number): void {
    this.currentView = 'form';
    this.isEditMode = true;
    this.selectedStudentId = studentId;
  }

  showStudentView(studentId: number): void {
    this.currentView = 'view';
    this.selectedStudentId = studentId;
  }
}