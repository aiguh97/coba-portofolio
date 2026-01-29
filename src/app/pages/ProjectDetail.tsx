import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, ExternalLink, Github, Calendar, Users } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';

const projectData: Record<string, any> = {
  '1': {
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive e-commerce admin dashboard built with React and modern web technologies. This project showcases advanced data visualization, real-time analytics, and seamless user experience.',
    category: 'Web Application',
    date: 'January 2026',
    team: '4 members',
    role: 'Full Stack Developer',
    images: [
      'https://images.unsplash.com/photo-1575388902449-6bca946ad549?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1707836868495-3307d371aba4?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1741721816798-2ab57b7a3a90?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622117515670-fcb02499491f?w=1200&h=800&fit=crop',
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
    overview: 'This e-commerce dashboard is designed to provide administrators with comprehensive insights into their business operations. The platform features real-time analytics, inventory management, order processing, and customer relationship management tools. Built with modern web technologies, it ensures optimal performance and scalability.',
    features: [
      'Real-time sales analytics and reporting',
      'Product inventory management system',
      'Customer relationship management (CRM)',
      'Order processing and tracking',
      'Multi-language support',
      'Responsive design for all devices',
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/project',
  },
  '2': {
    title: 'Mobile Banking App',
    description: 'A secure and intuitive mobile banking application that provides users with full control over their finances. Features include account management, transfers, bill payments, and real-time notifications.',
    category: 'Mobile App',
    date: 'December 2025',
    team: '6 members',
    role: 'Mobile Developer',
    images: [
      'https://images.unsplash.com/photo-1707836868495-3307d371aba4?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1575388902449-6bca946ad549?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622117515670-fcb02499491f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1741721816798-2ab57b7a3a90?w=1200&h=800&fit=crop',
    ],
    techStack: [
      { name: 'React Native', icon: '📱' },
      { name: 'TypeScript', icon: '📘' },
      { name: 'Redux', icon: '🔄' },
      { name: 'Firebase', icon: '🔥' },
      { name: 'Node.js', icon: '🟢' },
    ],
    tools: [
      { name: 'VS Code', icon: '💻' },
      { name: 'Figma', icon: '🎯' },
      { name: 'Git', icon: '📦' },
      { name: 'Xcode', icon: '🍎' },
      { name: 'Android Studio', icon: '🤖' },
    ],
    overview: 'A modern mobile banking solution that prioritizes security and user experience. The app implements biometric authentication, end-to-end encryption, and follows industry best practices for financial applications.',
    features: [
      'Secure biometric authentication',
      'Real-time account balance and transactions',
      'Quick money transfers',
      'Bill payment functionality',
      'Push notifications for activities',
      'Transaction history and statements',
    ],
    liveUrl: 'https://example.com/app',
    githubUrl: 'https://github.com/example/banking-app',
  },
  '3': {
    title: 'Portfolio Website',
    description: 'A modern and animated portfolio website showcasing creative work with smooth transitions, dark mode support, and responsive design. Built to impress potential clients and employers.',
    category: 'Website',
    date: 'November 2025',
    team: 'Solo Project',
    role: 'Full Stack Developer',
    images: [
      'https://images.unsplash.com/photo-1741721816798-2ab57b7a3a90?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622117515670-fcb02499491f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1575388902449-6bca946ad549?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1707836868495-3307d371aba4?w=1200&h=800&fit=crop',
    ],
    techStack: [
      { name: 'Next.js', icon: '▲' },
      { name: 'TypeScript', icon: '📘' },
      { name: 'Tailwind CSS', icon: '🎨' },
      { name: 'Framer Motion', icon: '✨' },
    ],
    tools: [
      { name: 'VS Code', icon: '💻' },
      { name: 'Figma', icon: '🎯' },
      { name: 'Git', icon: '📦' },
      { name: 'Vercel', icon: '▲' },
    ],
    overview: 'A beautiful portfolio website designed to showcase creative projects and skills. Features smooth animations, dark mode, and optimized performance for the best user experience.',
    features: [
      'Smooth scroll animations',
      'Dark/Light mode toggle',
      'Project filtering and search',
      'Contact form integration',
      'SEO optimized',
      'Responsive on all devices',
    ],
    liveUrl: 'https://example.com/portfolio',
    githubUrl: 'https://github.com/example/portfolio',
  },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const project = projectData[id || '1'] || projectData['1'];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <Link to="/">
            <Button variant="ghost" className="text-gray-400 hover:text-emerald-500">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Project Header */}
          <div className="mb-12">
            <Badge className="mb-4 bg-emerald-500/10 text-emerald-500 border-emerald-500/30">
              {project.category}
            </Badge>
            <h1 className="text-5xl mb-6">{project.title}</h1>
            <p className="text-xl text-gray-400 mb-8">
              {project.description}
            </p>

            {/* Project Info Pills */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-800">
                <Calendar className="h-4 w-4 text-emerald-500" />
                <span className="text-sm">{project.date}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-800">
                <Users className="h-4 w-4 text-emerald-500" />
                <span className="text-sm">{project.team}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-800">
                <span className="text-emerald-500 text-sm">Role:</span>
                <span className="text-sm">{project.role}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              {project.liveUrl && (
                <Button className="bg-emerald-500 hover:bg-emerald-600" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button variant="outline" className="border-gray-700 hover:border-emerald-500 hover:text-emerald-500" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-12">
            <h2 className="text-3xl mb-6">Project <span className="text-emerald-500">Showcase</span></h2>
            
            {/* Main Image */}
            <div className="relative aspect-video rounded-lg overflow-hidden mb-4 border border-gray-800">
              <img
                src={project.images[selectedImage]}
                alt={`${project.title} screenshot ${selectedImage + 1}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {project.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-emerald-500 shadow-lg shadow-emerald-500/20'
                      : 'border-gray-800 hover:border-emerald-500/50'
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div>
                <h2 className="text-2xl mb-4">Project <span className="text-emerald-500">Overview</span></h2>
                <p className="text-gray-400 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <Separator className="bg-gray-800" />

              {/* Key Features */}
              <div>
                <h2 className="text-2xl mb-6">Key <span className="text-emerald-500">Features</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-gray-900 border border-gray-800 hover:border-emerald-500/30 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-emerald-500 text-sm">✓</span>
                      </div>
                      <p className="text-sm text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Tech Info */}
            <div className="space-y-6">
              {/* Tech Stack */}
              <div className="p-6 rounded-lg bg-gray-900 border border-gray-800">
                <h3 className="text-xl mb-4">Tech <span className="text-emerald-500">Stack</span></h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.techStack.map((tech: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg bg-[#0a0a0a] border border-gray-800 hover:border-emerald-500/30 transition-colors"
                    >
                      <span className="text-xl">{tech.icon}</span>
                      <span className="text-sm">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div className="p-6 rounded-lg bg-gray-900 border border-gray-800">
                <h3 className="text-xl mb-4">Tools <span className="text-emerald-500">Used</span></h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.tools.map((tool: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg bg-[#0a0a0a] border border-gray-800 hover:border-emerald-500/30 transition-colors"
                    >
                      <span className="text-xl">{tool.icon}</span>
                      <span className="text-sm">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>© 2026 Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
