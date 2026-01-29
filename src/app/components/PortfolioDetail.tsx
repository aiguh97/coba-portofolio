import { useState } from 'react';
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Clock } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Card } from '@/app/components/ui/card';
import { Separator } from '@/app/components/ui/separator';

interface PortfolioDetailProps {
  project?: {
    title: string;
    description: string;
    category: string;
    date: string;
    duration: string;
    team: string;
    role: string;
    images: string[];
    techStack: { name: string; icon: string }[];
    tools: { name: string; icon: string }[];
    features: string[];
    challenges: string;
    solution: string;
    liveUrl?: string;
    githubUrl?: string;
  };
}

export function PortfolioDetail({ project }: PortfolioDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  // Default project data
  const defaultProject = {
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive e-commerce admin dashboard built with React and modern web technologies. This project showcases advanced data visualization, real-time analytics, and seamless user experience.',
    category: 'Web Application',
    date: 'January 2026',
    duration: '3 months',
    team: '4 members',
    role: 'Full Stack Developer',
    images: [
      'https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY5NTk1MzUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXAlMjBkZXNpZ258ZW58MXx8fHwxNzY5NzIwMzkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1741721816798-2ab57b7a3a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njk3MDE4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1622117515670-fcb02499491f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwd2lyZWZyYW1lfGVufDF8fHx8MTc2OTYwNjI4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    techStack: [
      { name: 'React', icon: '⚛️' },
      { name: 'TypeScript', icon: '📘' },
      { name: 'Tailwind CSS', icon: '🎨' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Express', icon: '🚀' },
    ],
    tools: [
      { name: 'VS Code', icon: '💻' },
      { name: 'Figma', icon: '🎯' },
      { name: 'Git', icon: '📦' },
      { name: 'Postman', icon: '📮' },
      { name: 'Docker', icon: '🐳' },
      { name: 'Vercel', icon: '▲' },
    ],
    features: [
      'Real-time sales analytics and reporting',
      'Product inventory management system',
      'Customer relationship management (CRM)',
      'Order processing and tracking',
      'Multi-language support',
      'Responsive design for all devices',
    ],
    challenges: 'The main challenge was handling real-time data updates across multiple dashboard components while maintaining optimal performance. Additionally, implementing a scalable architecture that could handle increasing data volumes was crucial.',
    solution: 'Implemented WebSocket connections for real-time updates, utilized React Query for efficient data caching and synchronization, and adopted a microservices architecture for better scalability.',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/project',
  };

  const currentProject = project || defaultProject;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Header */}
            <div>
              <Badge className="mb-4">{currentProject.category}</Badge>
              <h1 className="mb-4">{currentProject.title}</h1>
              <p className="text-muted-foreground">
                {currentProject.description}
              </p>
            </div>

            {/* Image Gallery */}
            <div className="space-y-4">
              <h2>Project Showcase</h2>
              
              {/* Main Image */}
              <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                <img
                  src={currentProject.images[selectedImage]}
                  alt={`${currentProject.title} screenshot ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {currentProject.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-transparent hover:border-primary/50'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="mb-4">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentProject.features.map((feature, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs">✓</span>
                      </div>
                      <p className="text-sm">{feature}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Challenges & Solution */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-3">Challenges</h2>
                <Card className="p-6">
                  <p className="text-muted-foreground">{currentProject.challenges}</p>
                </Card>
              </div>

              <div>
                <h2 className="mb-3">Solution</h2>
                <Card className="p-6">
                  <p className="text-muted-foreground">{currentProject.solution}</p>
                </Card>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card className="p-6">
              <h3 className="mb-4">Project Info</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground text-xs">Date</p>
                    <p>{currentProject.date}</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground text-xs">Duration</p>
                    <p>{currentProject.duration}</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-3 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground text-xs">Team</p>
                    <p>{currentProject.team}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Role</p>
                  <p className="text-sm">{currentProject.role}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-2">
                {currentProject.liveUrl && (
                  <Button className="w-full" asChild>
                    <a href={currentProject.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Live Site
                    </a>
                  </Button>
                )}
                {currentProject.githubUrl && (
                  <Button variant="outline" className="w-full" asChild>
                    <a href={currentProject.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </a>
                  </Button>
                )}
              </div>
            </Card>

            {/* Tech Stack */}
            <Card className="p-6">
              <h3 className="mb-4">Tech Stack</h3>
              <div className="grid grid-cols-2 gap-3">
                {currentProject.techStack.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent transition-colors"
                  >
                    <span className="text-xl">{tech.icon}</span>
                    <span className="text-sm">{tech.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tools */}
            <Card className="p-6">
              <h3 className="mb-4">Tools Used</h3>
              <div className="grid grid-cols-2 gap-3">
                {currentProject.tools.map((tool, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent transition-colors"
                  >
                    <span className="text-xl">{tool.icon}</span>
                    <span className="text-sm">{tool.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
