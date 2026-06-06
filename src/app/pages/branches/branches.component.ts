import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './branches.component.html',
  styleUrl: './branches.component.scss'
})
export class BranchesComponent {
  branches = [
    {
      name: 'فرع بنها',
      city: 'بنها',
      icon: '🏥',
      isMain: true,
      phone: '01144445635',
      desc: 'الفرع الرئيسي - بنها',
      hours: 'السبت - الخميس: 10 ص - 9 م',
      mapQuery: 'بنها القليوبية مصر',
    },
    {
      name: 'فرع المهندسين',
      city: 'القاهرة - المهندسين',
      icon: '🏢',
      isMain: false,
      phone: '01210800200',
      desc: 'المهندسين، الجيزة',
      hours: 'السبت - الخميس: 10 ص - 9 م',
      mapQuery: 'المهندسين الجيزة مصر',
    },
    {
      name: 'فرع التجمع الخامس',
      city: 'القاهرة الجديدة',
      icon: '🌟',
      isMain: false,
      phone: '01210800200',
      desc: 'التجمع الخامس، القاهرة الجديدة',
      hours: 'السبت - الخميس: 10 ص - 9 م',
      mapQuery: 'التجمع الخامس القاهرة مصر',
    },
    {
      name: 'فرع أجهور وعرب الرمل',
      city: 'القليوبية',
      icon: '📍',
      isMain: false,
      phone: '01144445635',
      desc: 'أجهور وعرب الرمل، القليوبية',
      hours: 'السبت - الخميس: 10 ص - 9 م',
      mapQuery: 'أجهور القليوبية مصر',
    },
    {
      name: 'فرع قويسنا',
      city: 'المنوفية',
      icon: '🏨',
      isMain: false,
      phone: '01144445635',
      desc: 'قويسنا، المنوفية',
      hours: 'السبت - الخميس: 10 ص - 9 م',
      mapQuery: 'قويسنا المنوفية مصر',
    },
  ];

  getMapUrl(query: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
}
