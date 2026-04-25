import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Lightbulb } from 'lucide-react';
import homeImage from "../images/HomePageImage.jpeg";

const projects = [
  {
    id: 'smart-waste',
    title: 'Smart Waste Management System',
    category: 'UX Research & Hardware',
    description: 'A touchless smart dustbin using ultrasonic sensors to improve hygiene and user experience in public spaces.',
    icon: Sparkles,
  },
  {
    id: 'smart-cart',
    title: 'E-Smart Cart',
    category: 'UX Research',
    description: 'Researching user experience of smart shopping carts in retail environments to identify pain points and opportunities for improvement.',
    icon: Users,
  },
];

const skills = [
  { icon: Users, name: 'User Research', description: 'Understanding user needs and behaviors' },
  { icon: Lightbulb, name: 'Problem Solving', description: 'Finding innovative solutions to complex challenges' },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              UX Researcher & Problem Solver
            </p>
            <h1 className="heading-1 text-white mb-6">
              Ishan Kumar <span className="text-gradient">Srivastava</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl leading-relaxed">
              I specialize in understanding user behavior and improving experiences through research-driven design. 
              Passionate about solving real-world problems with empathy and data.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/smart-waste" className="btn-primary">
                View Projects <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-outline">
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="hidden md:block" style={{ flex: 1 , display: 'flex', justifyContent: 'center' }}>
          <img src={homeImage} alt="Ishan Kumar Srivastava" className="w-full max-w-md rounded-lg shadow-lg mt-10 md:mt-0" />
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="card card-hover p-8"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <skill.icon className="text-accent" size={24} />
                </div>
                <h3 className="heading-3 text-white mb-2">{skill.name}</h3>
                <p className="text-gray-400">{skill.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              Featured Work
            </p>
            <h2 className="heading-2 text-white mb-12">Selected Projects</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/${project.id}`} className="block group">
                  <div className="card card-hover h-full">
                    <div className="h-64 bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors duration-300" />
                      <project.icon className="text-accent/30 w-24 h-24 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-8">
                      <p className="text-accent text-sm font-medium mb-2">{project.category}</p>
                      <h3 className="heading-3 text-white mb-3 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mb-4">{project.description}</p>
                      <span className="inline-flex items-center gap-2 text-white font-medium group-hover:text-accent transition-colors">
                        View Case Study <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="heading-2 text-white mb-4">Let's Work Together</h2>
            <p className="text-gray-400 mb-8">
              I'm always interested in hearing about new opportunities and projects. 
              Let's connect and discuss how I can contribute to your team.
            </p>
            <Link to="/contact" className="btn-primary">
              Get in Touch <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
