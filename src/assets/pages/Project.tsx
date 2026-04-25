import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Users } from "lucide-react";

const projects = [
  {
    id: "smart-waste",
    title: "Smart Waste Management System",
    category: "UX Research & Hardware",
    description:
      "A touchless smart dustbin using ultrasonic sensors to improve hygiene in public spaces.",
    icon: Sparkles,
  },
  {
    id: "upi",
    title: "UPI Payment Experience",
    category: "UX Research",
    description:
      "Researching first-time user experience with UPI digital payments and identifying friction points.",
    icon: Users,
  },
];

export default function Project() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent uppercase text-sm mb-4">
              My Work
            </p>
            <h1 className="heading-1 text-white mb-6">
              All Projects
            </h1>
            <p className="text-gray-400 max-w-2xl">
              A collection of my UX research and problem-solving projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/${project.id}`} className="block group">
                  <div className="card card-hover h-full">
                    <div className="h-64 bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center relative">
                      <project.icon className="text-accent/30 w-24 h-24 group-hover:scale-110 transition-transform" />
                    </div>

                    <div className="p-8">
                      <p className="text-accent text-sm mb-2">
                        {project.category}
                      </p>
                      <h3 className="heading-3 text-white mb-3 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mb-4">
                        {project.description}
                      </p>
                      <span className="flex items-center gap-2 text-white group-hover:text-accent">
                        View Project <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}