import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

interface Experience {
  role: string;
  company: string;
  location: string;
  dates: string;
  responsibilities: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      role: 'Packaged App Development Analyst',
      company: 'Accenture Solutions Pvt. Ltd.',
      location: 'Bangalore, India',
      dates: 'Nov 2025 – Present', // Future dates from user prompt
      responsibilities: [
        'Engineered and maintained a highly scalable Distributor Management System (DMS) for Retail using ASP.NET Web Forms and SQL Server, optimizing supply chain workflows by 25%.',
        'Integrated Amazon Q Developer into Agile workflow to automate boilerplate code and debugging, reducing manual effort by ~30% and boosting sprint velocity.',
        'Architected robust backend business-tier components in C# ensuring 100% compliance with complex HLDs.',
        'Spearheaded NUnit/xUnit testing protocols, proactively benchmarking C# code to eliminate scalability bottlenecks and reduce production defects by over 40%.',
        'Automated application deployments via Azure DevOps CI/CD pipelines securing 99.9% system uptime.'
      ]
    },
    {
      role: 'Packaged App Development Associate',
      company: 'Accenture Solutions Pvt. Ltd.',
      location: 'Bangalore, India',
      dates: 'Apr 2024 – Oct 2025',
      responsibilities: [
        'Engineered robust C#.NET and SQL Server-based RESTful APIs for the Accenture NewsPage Project, facilitating seamless data exchange across microservices.',
        'Implemented advanced .NET Core backend solutions utilizing EF Core and LINQ to optimize complex database querying, reducing latency by up to 20%.',
        'Revamped responsive UIs using modern JavaScript, HTML/CSS, and jQuery, delivering an intuitive frontend experience that increased task completion speeds.',
        'Partnered with cross-functional teams utilizing Azure DevOps for precise sprint planning, Git management, and CI workflows.'
      ]
    },
    {
      role: 'Programmer Analyst Trainee',
      company: 'Cognizant Technology Solutions',
      location: 'Bangalore, India',
      dates: 'Sep 2023 – Feb 2024',
      responsibilities: [
        'Developed high-performance ASP.NET Web API services backed by SQL Server, strictly adhering to OOP and enterprise design patterns.',
        'Built an automated Employee Attendance Management System using PL/SQL, optimizing database query resolutions by 15%.',
        'Designed a scalable Cricket Score API utilizing a 3-tier architecture and TDD principles to ensure zero-defect delivery.',
        'Enhanced backend data processing capabilities through optimized XML and JSON parsing to increase throughput.'
      ]
    }
  ];
}
