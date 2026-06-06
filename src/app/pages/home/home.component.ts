import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  stats = [
    { number: '5+', label: 'فروع في مصر' },
    { number: '10K+', label: 'عميل سعيد' },
    { number: '8+', label: 'سنوات خبرة' },
    { number: '98%', label: 'نسبة النجاح' },
  ];

  services = [
    {
      icon: '⚖️',
      title: 'إنقاص الوزن والتغذية',
      desc: 'برامج غذائية مخصصة لإنقاص الوزن بصورة صحية ومستدامة مع متابعة دورية',
      color: '#E040FB'
    },
    {
      icon: '💪',
      title: 'تشكيل الجسم',
      desc: 'جلسات متخصصة لرسم قوام مثالي وشد الجسم باستخدام أحدث التقنيات',
      color: '#FF4DD8'
    },
    {
      icon: '🏃',
      title: 'العلاج الطبيعي',
      desc: 'علاج الآلام المزمنة وإصابات الرياضة وما بعد العمليات بأيدي متخصصة',
      color: '#c47eff'
    },
    {
      icon: '🥗',
      title: 'أنظمة غذائية مخصصة',
      desc: 'خطط تغذية شخصية تناسب نمط حياتك وتحقق أهدافك الصحية',
      color: '#80dfff'
    },
  ];

  testimonials = [
    { name: 'سارة أحمد', text: 'الدكتورة آلاء غيّرت حياتي! خسّيت 20 كيلو في 4 شهور وأنا مبسوطة جداً بالنتيجة', branch: 'فرع بنها', stars: 5 },
    { name: 'منى محمد', text: 'أحسن دكتورة تغذية صحت بيها، متابعة مستمرة وبروتوكول علاج محترم جداً', branch: 'فرع المهندسين', stars: 5 },
    { name: 'هبة علي', text: 'العلاج الطبيعي عندها حل مشكلة ظهري اللي كانت بتأذيني من سنتين', branch: 'فرع التجمع', stars: 5 },
  ];
}
