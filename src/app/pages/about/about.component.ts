import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  specialties = [
    { icon: '🎓', title: 'تعليم أكاديمي', desc: 'حاصلة على درجة علمية متخصصة في التغذية العلاجية والعلاج الطبيعي' },
    { icon: '🏥', title: 'خبرة سريرية', desc: 'أكثر من 8 سنوات خبرة في العيادات والمراكز المتخصصة' },
    { icon: '📊', title: 'بروتوكولات حديثة', desc: 'تطبيق أحدث البروتوكولات العلمية في التغذية وإنقاص الوزن' },
    { icon: '🤝', title: 'متابعة شخصية', desc: 'متابعة دورية لكل عميل لضمان الوصول للهدف المطلوب' },
    { icon: '🧬', title: 'نهج شامل', desc: 'ربط التغذية بالعلاج الطبيعي لنتائج صحية شاملة ومستدامة' },
    { icon: '⭐', title: 'نتائج مثبتة', desc: 'آلاف الحالات الناجحة مع نسبة رضا تتخطى 98%' },
  ];
}
