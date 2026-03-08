import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  featured: boolean;
  link?: string;
  github?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollRevealDirective, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('cardLift', [
      state('idle', style({
        transform: 'translateY(0)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
      })),
      state('hovered', style({
        transform: 'translateY(-10px)',
        boxShadow: '0 20px 40px rgba(0, 229, 255, 0.2)'
      })),
      transition('idle <=> hovered', animate('0.3s cubic-bezier(0.25, 1, 0.5, 1)'))
    ])
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  // Static project data based on resume
  projects: Project[] = [
    {
      id: 1,
      title: 'Distributor Management System (DMS)',
      description: 'Engineered a highly scalable backend for the Retail industry optimizing supply chain workflows and accelerating order processing by 25%.',
      tags: ['C#', 'ASP.NET', 'SQL Server'],
      featured: true,
      github: '#',
      link: '#'
    },
    {
      id: 2,
      title: 'Accenture NewsPage API',
      description: 'Robust RESTful APIs facilitating seamless data exchange across enterprise microservices, optimizing database querying to reduce latency by up to 20%.',
      tags: ['C#', '.NET Core', 'EF Core', 'Microservices'],
      featured: false,
      github: '#'
    },
    {
      id: 3,
      title: 'Employee Attendance System',
      description: 'Automated Attendance Management System using PL/SQL, eliminating manual tracking errors and accelerating query resolutions by 15%.',
      tags: ['PL/SQL', 'Database'],
      featured: false
    },
    {
      id: 4,
      title: 'Cricket Score API',
      description: 'Scalable Cricket Score API utilizing a 3-tier architecture and Test-Driven Development (TDD) principles ensuring zero-defect data delivery.',
      tags: ['ASP.NET Web API', 'TDD', 'JSON'],
      featured: false,
      github: '#'
    }
  ];

  availableTags = ['All', 'C#', '.NET Core', 'ASP.NET', 'SQL Server', 'EF Core', 'Microservices', 'PL/SQL', 'Database', 'TDD'];

  // Signals for state management
  activeTag = signal<string>('All');
  hoveredCard = signal<number | null>(null);

  // Computed signal for derived state
  filteredProjects = computed(() => {
    const tag = this.activeTag();
    if (tag === 'All') return this.projects;
    return this.projects.filter(p => p.tags.includes(tag));
  });

  setFilter(tag: string) {
    this.activeTag.set(tag);
  }
}
