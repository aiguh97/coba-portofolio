import { Link } from 'react-router';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import profileImage from '../../assets/photo.png';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive admin dashboard with analytics and inventory management',
    category: 'Web Application',
    image: 'https://images.unsplash.com/photo-1575388902449-6bca946ad549?w=800&h=600&fit=crop',
    tags: ['React', 'TypeScript', 'Node.js'],
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    description: 'Secure and intuitive mobile banking experience',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1707836868495-3307d371aba4?w=800&h=600&fit=crop',
    tags: ['React Native', 'Firebase', 'UI/UX'],
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Modern portfolio with smooth animations and dark mode',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1741721816798-2ab57b7a3a90?w=800&h=600&fit=crop',
    tags: ['Next.js', 'Tailwind', 'Framer Motion'],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Image */}
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-emerald-500 shadow-2xl shadow-emerald-500/20">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-7xl mb-4">
                Hi, I'm <span className="text-emerald-500">Developer</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-8">
                Full Stack Developer & UI/UX Enthusiast
              </p>
              <p className="text-gray-500 text-lg mb-8 max-w-2xl">
                I create beautiful, functional, and user-centered digital experiences.
                Specializing in modern web technologies and mobile development.
              </p>

              {/* Social Links */}
              <div className="flex gap-4 justify-center md:justify-start mb-8">
                <Button variant="outline" size="icon" className="rounded-full border-gray-700 hover:border-emerald-500 hover:text-emerald-500">
                  <Github className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-gray-700 hover:border-emerald-500 hover:text-emerald-500">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-gray-700 hover:border-emerald-500 hover:text-emerald-500">
                  <Mail className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex gap-4 justify-center md:justify-start">
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                  View Projects
                </Button>
                <Button variant="outline" className="border-gray-700 hover:border-emerald-500 hover:text-emerald-500">
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Featured <span className="text-emerald-500">Projects</span></h2>
            <p className="text-gray-400 text-lg">Check out some of my recent work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} to={`/project/${project.id}`}>
                <Card className="group bg-[#111] border-gray-800 overflow-hidden hover:border-emerald-500 transition-all duration-300 cursor-pointer">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-60"></div>
                    <span className="absolute top-4 right-4 bg-emerald-500 text-white text-xs px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl mb-2 group-hover:text-emerald-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center text-emerald-500 text-sm group-hover:gap-2 transition-all">
                      View Details
                      <ExternalLink className="h-4 w-4 ml-1 group-hover:ml-0 transition-all" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>© 2026 Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
