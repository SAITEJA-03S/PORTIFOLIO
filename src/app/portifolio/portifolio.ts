import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Stat {
  value: string;
  suffix: string;
  label: string;
}
interface StackItem {
  icon: string;
  title: string;
  sub: string;
  dotClass: string;
}
interface Contact {
  icon: string;
  text: string;
}
interface SkillTab {
  id: string;
  icon: string;
  label: string;
  chips: string[];
}
interface Project {
  icon: string;
  badge: string;
  title: string;
  desc: string;
  points: string[];
  tech: string[];
  github: string;
}
interface Experience {
  role: string;
  company: string;
  date: string;
  points: string[];
}
interface Education {
  icon: string;
  degree: string;
  school: string;
  cgpa: string;
  year: string;
}
interface Cert {
  icon: string;
  name: string;
  issuer: string;
}
interface Strength {
  num: string;
  label: string;
}
interface CiLink {
  icon: string;
  text: string;
  href: string;
}
interface Website {
  name: string;
  url: string;
  safeUrl?: SafeResourceUrl;
  description: string;
  tags: string[];
  icon: string;
  badge: string;
}

@Component({
  selector: 'app-portifolio',
  imports: [CommonModule],
  templateUrl: './portifolio.html',
  styleUrl: './portifolio.scss',
})
export class Portifolio implements OnInit, AfterViewInit, OnDestroy {
  stats: Stat[] = [
    { value: '2', suffix: '+', label: 'Projects' },
    { value: '2', suffix: '+', label: 'Internships' },
    { value: '8', suffix: '+', label: 'Technologies' },
    { value: '2', suffix: '+', label: 'Certifications' },
  ];

  stackItems: StackItem[] = [
    { icon: '⚡', title: 'Full Stack Dev', sub: 'Angular · Node.js · MySQL', dotClass: 'dg' },
    {
      icon: '🤖',
      title: 'AI / ML Engineering',
      sub: 'TensorFlow · OpenCV · Python',
      dotClass: 'db',
    },
    { icon: '🎨', title: 'Frontend Engineering', sub: 'HTML · CSS · JavaScript', dotClass: 'da' },
  ];

  heroContacts: Contact[] = [
    { icon: '✉', text: 'saitejapolu99@gmail.com' },
    { icon: '📞', text: '+91 8106751627' },
    { icon: '🎓', text: 'B.Tech CSE — Graduating June 2025' },
  ];

  activePanel = 'p1';

  skillTabs: SkillTab[] = [
    {
      id: 'p1',
      icon: '💻',
      label: 'Languages & Frontend',
      chips: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'Angular', 'Java', 'Python'],
    },
    {
      id: 'p2',
      icon: '⚙️',
      label: 'Backend & Database',
      chips: ['Node.js', 'MySQL', 'REST APIs', 'Flask', 'SMTP Integration', 'Twilio API'],
    },
    {
      id: 'p3',
      icon: '🛠',
      label: 'Tools & Platforms',
      chips: ['Git', 'GitHub', 'VS Code', 'TensorFlow', 'Keras', 'OpenCV'],
    },
    {
      id: 'p4',
      icon: '🧠',
      label: 'Concepts & Principles',
      chips: [
        'OOP',
        'Event-Driven Programming',
        'Deep Learning / CNN / LSTM',
        'Computer Vision',
        'NLP / TTS',
        'Problem Solving',
      ],
    },
  ];

  projects: Project[] = [
    {
      icon: '🚨',
      badge: 'AI · Safety',
      title: 'Accident Detection & Alert System',
      desc: 'A real-time AI-powered surveillance system that monitors CCTV footage using deep learning and computer vision to detect road accidents and dispatch emergency alerts automatically.',
      points: [
        'Analyzed live CCTV video streams using deep learning and computer vision',
        'Automated SMS & email emergency alerts via Twilio and SMTP',
        'Integrated on-site audible buzzer alert via playsound library',
        'Eliminated manual monitoring through ML-based anomaly detection',
        'Designed for smart city surveillance infrastructure scalability',
      ],
      tech: ['Python', 'OpenCV', 'Deep Learning', 'Twilio', 'SMTP', 'AI/ML'],
      github: 'https://github.com/saitejapolu',
    },
    {
      icon: '🎙️',
      badge: 'AI · Accessibility',
      title: 'Audio-Assisted Image Captioning',
      desc: 'An end-to-end AI accessibility system that auto-generates descriptive captions for images using CNN+LSTM and converts them to natural speech, empowering visually impaired users.',
      points: [
        'CNN (InceptionV3/ResNet50) for high-accuracy visual feature extraction',
        'LSTM with attention mechanism for context-aware captions',
        'TTS (Tacotron2/gTTS) for clear, natural-sounding audio output',
        'Complete image → text → speech real-time pipeline',
        'Trained and validated on the Flickr8k benchmark dataset',
      ],
      tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask', 'NLP / TTS'],
      github: 'https://github.com/saitejapolu',
    },
  ];

  experiences: Experience[] = [
    {
      role: 'Java Full Stack Intern',
      company: 'S2S Web Solutions',
      date: 'Oct 2025 – Mar 2026',
      points: [
        'Built and deployed responsive, cross-browser-compatible websites using HTML, CSS, and JavaScript',
        'Gained comprehensive hands-on experience across full-stack design, development, and deployment',
        'Worked with relational databases and backend integration for dynamic web applications',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'CodeAlpha',
      date: 'Mar 2025 – Jun 2025',
      points: [
        'Developed a fully responsive landing page with semantic HTML and advanced CSS',
        'Applied industry best practices for component structuring and layout design',
        'Practiced clean code principles, performance optimization, and code maintainability',
      ],
    },
  ];

  educations: Education[] = [
    {
      icon: '🎓',
      degree: 'B.Tech — Computer Science & Engineering',
      school: 'Jyothishmathi Institute of Technology and Science, Karimnagar',
      cgpa: '6.8',
      year: 'Graduating June 2025',
    },
    {
      icon: '📐',
      degree: 'Diploma — Electrical & Electronics Engineering',
      school: 'Indur Institute of Engineering and Technology, Siddipet',
      cgpa: '7.0',
      year: 'June 2022',
    },
    {
      icon: '📚',
      degree: 'SSC — Secondary School Certificate',
      school: 'TS Model School, Mulkanoor',
      cgpa: '9.0',
      year: 'March 2019',
    },
  ];

  certifications: Cert[] = [
    { icon: '🐍', name: 'Data Structures Using Python Programming', issuer: 'CodeTantra · 2024' },
    { icon: '💡', name: 'Python Programming', issuer: 'CodeTantra · 2024' },
  ];

  strengths: Strength[] = [
    { num: '01', label: 'Quick learner & technology-adaptable' },
    { num: '02', label: 'Strong written & verbal communication' },
    { num: '03', label: 'Collaborative team player' },
    { num: '04', label: 'Growth mindset — embraces new challenges' },
    { num: '05', label: 'Highly dedicated & self-motivated' },
    { num: '06', label: 'Detail-oriented & consistently reliable' },
  ];

  websites: Website[] = [
    {
      name: 'Rainbow',
      url: 'https://s2swebsolutions.in/rainbow/',
      description:
        'A fully responsive professional website developed during internship at S2S Web Solutions. Built with clean HTML, CSS, and JavaScript focusing on modern UI/UX design principles.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
      icon: '🌈',
      badge: 'Live · S2S Web Solutions',
    },
    {
      name: 'PHD',
      url: 'https://s2swebsolutions.in/phd/',
      description:
        'A structured and content-rich web application developed as part of the S2S Web Solutions internship. Demonstrates backend integration and dynamic page rendering.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Web Design'],
      icon: '🎓',
      badge: 'Live · S2S Web Solutions',
    },
    {
      name: 'Avosis Technologies',
      url: '"public/assets/Screenshot 2026-05-06 150954.png"',
      description:
        'Corporate website for Avosis Technologies — a tech learning platform empowering learners with skill-based education, professional trainers, and career assistance. Built with modern layout and smooth navigation.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Corporate', 'Responsive'],
      icon: '🚀',
      badge: 'Live · S2S Web Solutions',
    },
  ];

  ciLinks: CiLink[] = [
    { icon: '✉', text: 'saitejapolu99@gmail.com', href: 'mailto:saitejapolu99@gmail.com' },
    { icon: '📞', text: '+91 8106751627', href: 'tel:+918106751627' },
    {
      icon: '⬡',
      text: 'linkedin.com/in/saiteja-polu',
      href: 'https://www.linkedin.com/in/saiteja-polu',
    },
    { icon: '⌥', text: 'github.com/saitejapolu', href: 'https://github.com/saitejapolu' },
  ];

  activeSection = '';

  private platformId = inject(PLATFORM_ID);
  private revealObserver!: IntersectionObserver;
  private navObserver!: IntersectionObserver;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    // Sanitize iframe URLs for Angular security
    this.websites = this.websites.map((site) => ({
      ...site,
      safeUrl: this.sanitizer.bypassSecurityTrustResourceUrl(site.url),
    }));
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initReveal();
      this.initNavHighlight();
    }
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    this.navObserver?.disconnect();
  }

  setPanel(id: string): void {
    this.activePanel = id;
  }

  getRevealDelay(index: number, step = 0.08): string {
    return `${index * step}s`;
  }

  private initReveal(): void {
    this.revealObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('in');
            this.revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document
      .querySelectorAll<HTMLElement>('.reveal')
      .forEach((el: HTMLElement) => this.revealObserver.observe(el));
  }

  private initNavHighlight(): void {
    this.navObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            this.activeSection = (entry.target as HTMLElement).id;
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    document
      .querySelectorAll<HTMLElement>('section[id], div[id]')
      .forEach((el: HTMLElement) => this.navObserver.observe(el));
  }
}
