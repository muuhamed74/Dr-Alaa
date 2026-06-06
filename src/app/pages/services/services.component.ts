import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      icon: '⚖️',
      title: 'إنقاص الوزن والتغذية العلاجية',
      color: '#E040FB',
      shortDesc: 'برامج علمية متخصصة لإنقاص الوزن بصورة صحية وآمنة',
      features: [
        'تحليل كامل للحالة الصحية والجسم',
        'نظام غذائي مخصص ومتوازن',
        'متابعة أسبوعية لقياس التقدم',
        'تعديل الخطة حسب الاستجابة',
        'تثقيف غذائي للحفاظ على النتائج',
      ]
    },
    {
      icon: '💪',
      title: 'تشكيل الجسم وإزالة الترهلات',
      color: '#FF4DD8',
      shortDesc: 'جلسات متخصصة لرسم قوام مثالي وشد الجسم',
      features: [
        'جلسات تشكيل الجسم بأحدث التقنيات',
        'إزالة الترهلات بعد إنقاص الوزن',
        'شد البطن والأرداف والذراعين',
        'برامج تنشيط الدورة الدموية',
        'علاج السيلوليت',
      ]
    },
    {
      icon: '🏃',
      title: 'العلاج الطبيعي وإعادة التأهيل',
      color: '#c47eff',
      shortDesc: 'علاج متخصص للآلام والإصابات واضطرابات الحركة',
      features: [
        'علاج آلام الظهر والرقبة',
        'علاج إصابات الملاعب والرياضيين',
        'إعادة التأهيل بعد العمليات',
        'علاج الأعصاب والمفاصل',
        'جلسات تقوية العضلات',
      ]
    },
    {
      icon: '🥗',
      title: 'أنظمة غذائية علاجية مخصصة',
      color: '#80dfff',
      shortDesc: 'خطط تغذية شخصية تناسب حالتك الصحية وأهدافك',
      features: [
        'نظام الكيتو والصيام المتقطع',
        'أنظمة مخصصة لمرضى السكر والضغط',
        'تغذية ما بعد الولادة',
        'تغذية الرياضيين',
        'علاج الأنيميا وسوء التغذية',
      ]
    },
  ];
}
