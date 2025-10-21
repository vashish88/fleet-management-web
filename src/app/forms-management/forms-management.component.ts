import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { FormService } from '../services/forms.service';

@Component({
  selector: 'app-forms-management',
  imports: [NavBarComponent, NavBarMainComponent, CommonModule, FormsModule],
  templateUrl: './forms-management.component.html',
  styleUrl: './forms-management.component.css',
})
export class FormsManagementComponent implements OnInit {
  formName: string = '';
  selectedFile: File | null = null;
  uploadedForms: any[] = [];

  constructor(private formService: FormService) {}

  ngOnInit(): void {
    this.loadForms();
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  loadForms() {
    this.formService.getAllForms().subscribe((response) => {
      this.uploadedForms = response;
    });
  }

  uploadForm() {
    if (!this.selectedFile || !this.formName) return;

    const formData = new FormData();
    formData.append('name', this.formName);
    formData.append('file', this.selectedFile);

    this.formService.createFile(formData).subscribe(() => {
      this.formName = '';
      this.selectedFile = null;
      this.loadForms();
    });
  }

  deleteForm(id: number) {
    if (confirm('Are you sure you want to delete this form?')) {
      this.formService.deleteFile(id).subscribe(() => {
        this.loadForms();
      });
    }
  }

  viewForm(form: any) {
    this.formService.downloadFile(form.id).subscribe((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      window.open(objectUrl, '_blank');
      // Note: We don't revoke the URL immediately as it's being used in a new tab
      // The browser will clean it up when the tab is closed
    });
  }

  downloadForm(form: any) {
    this.formService.downloadFile(form.id).subscribe((blob) => {
      const a = document.createElement('a');
      const objectUrl = URL.createObjectURL(blob);
      a.href = objectUrl;
      a.download = form.file_name;
      a.click();
      URL.revokeObjectURL(objectUrl);
    });
  }
}
