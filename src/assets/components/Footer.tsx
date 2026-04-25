import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-white">
              Ishan<span className="text-accent">.</span>
            </span>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400 text-sm">UX Researcher</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com/in/ishan-kumar-srivastava"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="mailto:ishan@example.com"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ishan Kumar Srivastava. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
