import React from 'react';
import { motion } from 'framer-motion';
import { User, MessageSquare, ClipboardList, TestTube, PenTool, Figma, FileText, Database, Calculator } from 'lucide-react';

const skills = [
  { icon: User, name: 'User Research', description: 'Understanding user needs through interviews, surveys, and observations' },
  { icon: MessageSquare, name: 'Interviews', description: 'Conducting structured and unstructured user interviews' },
  { icon: ClipboardList, name: 'Surveys', description: 'Designing and analyzing surveys for quantitative insights' },
  { icon: TestTube, name: 'Usability Testing', description: 'Testing prototypes with real users to identify issues' },
  { icon: PenTool, name: 'Wireframing', description: 'Creating low-fidelity wireframes and prototypes' },
];

const tools = [
  { icon: Figma, name: 'Figma', description: 'UI Design & Prototyping' },
  { icon: FileText, name: 'Google Forms', description: 'Survey Creation & Distribution' },
  { icon: Database, name: 'Notion', description: 'Research Documentation' },
  { icon: Calculator, name: 'Excel', description: 'Data Analysis & Visualization' },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* About Me Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              About Me
            </p>
            <h1 className="heading-1 text-white mb-8 max-w-3xl">
              I'm Ishan Kumar Srivastava, a passionate UX Researcher focused on solving real-world problems.
            </h1>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I believe that great products start with understanding people. As a UX Researcher, 
                  I combine empathy with analytical thinking to uncover user insights that drive meaningful design decisions.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  My approach goes beyond digital interfaces — I apply UX principles to physical products 
                  and services, proving that user-centered design can transform any experience. 
                  I'm constantly curious about human behavior and passionate about creating solutions 
                  that genuinely improve people's lives.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Currently looking for internship opportunities where I can contribute my research 
                  skills and learn from experienced teams.
                </p>
              </div>
              
              <div className="card p-8 bg-gradient-to-br from-dark-800 to-dark-900">
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <User className="text-accent w-12 h-12" />
                </div>
                <h3 className="heading-3 text-white mb-4">Quick Facts</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-400">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    B.Tech Student
                  </li>
                  <li className="flex items-center gap-3 text-gray-400">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Passionate about UX Research
                  </li>
                  <li className="flex items-center gap-3 text-gray-400">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Problem Solver
                  </li>
                  <li className="flex items-center gap-3 text-gray-400">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Open to Internships
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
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
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              What I Do
            </p>
            <h2 className="heading-2 text-white mb-12">Skills</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card card-hover p-6"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <skill.icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
                  <p className="text-gray-400 text-sm">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              My Stack
            </p>
            <h2 className="heading-2 text-white mb-12">Tools</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card card-hover p-6 text-center"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <tool.icon className="text-accent" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{tool.name}</h3>
                  <p className="text-gray-400 text-sm">{tool.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
            <h2 className="heading-2 text-white mb-4">Let's Connect</h2>
            <p className="text-gray-400 mb-8">
              I'm always excited to discuss new opportunities and projects. 
              Feel free to reach out if you'd like to collaborate or just say hello!
            </p>
            <a href="/contact" className="btn-primary">
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
