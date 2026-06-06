import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  formData = {
    name: '',
    phone: '',
    branch: '',
    service: '',
    message: ''
  };

  submitted = signal(false);
  loading = signal(false);

  branches = ['بنها', 'المهندسين', 'التجمع الخامس', 'أجهور وعرب الرمل', 'قويسنا'];
  services = ['إنقاص الوزن والتغذية', 'تشكيل الجسم', 'العلاج الطبيعي', 'أنظمة غذائية', 'استشارة عامة'];

  async submitForm() {
    this.loading.set(true);
    await new Promise(r => setTimeout(r, 1500));
    this.loading.set(false);
    this.submitted.set(true);
  }

  resetForm() {
    this.submitted.set(false);
    this.formData = { name: '', phone: '', branch: '', service: '', message: '' };
  }
}
