import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { FloatingDirective } from '../../directives/floating.directive';

interface SkillGroup {
  category: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollRevealDirective, FloatingDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skillGroups: SkillGroup[] = [
    {
      category: 'Backend Engineering',
      skills: ['C#', '.NET Core 8/6', 'ASP.NET MVC', 'Web Forms', 'Web API', 'LINQ', 'Python']
    },
    {
      category: 'Frontend Development',
      skills: ['Angular', 'JavaScript', 'HTML5', 'CSS3', 'JSON']
    },
    {
      category: 'Database & ORM',
      skills: ['SQL Server', 'Entity Framework (EF Core)', 'MySQL', 'PL/SQL']
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Microsoft Azure (AZ-900)', 'Azure DevOps', 'CI/CD Pipelines', 'Git', 'IIS']
    },
    {
      category: 'Architecture & Tools',
      skills: ['Microservices', 'RESTful APIs', 'JWT', 'OOP', 'Design Patterns', 'NUnit/xUnit', 'Amazon Q']
    }
  ];
}
