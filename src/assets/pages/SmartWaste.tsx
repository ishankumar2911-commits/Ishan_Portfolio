import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Wrench, Sparkles, Hand, Gauge, CheckCircle, Lightbulb, Cpu, Zap } from 'lucide-react';

const projectInfo = [
  { icon: Users, label: 'Role', value: 'UX Researcher + Developer' },
  { icon: Clock, label: 'Duration', value: '2-3 weeks' },
  { icon: Wrench, label: 'Tools', value: 'Arduino, Ultrasonic Sensor, Servo Motor, Figma' },
];

const quotes = [
  { text: "I don't like touching public bins - it's so unhygienic.", user: 'Student, College Campus' },
  { text: "Opening a bin with my hands feels disgusting, especially in public places.", user: 'Office Worker' },
  { text: "I'd definitely use a touchless bin if it was available.", user: 'Shop Owner' },
];

const insights = [
  { title: 'Hygiene Concern', description: 'The biggest barrier to using public bins is the fear of touching contaminated surfaces.' },
  { title: 'Touchless Preference', description: 'Users strongly prefer automatic, touchless interaction to avoid direct contact.' },
  { title: 'Response Time', description: 'Slow lid response reduces trust in the system and discourages usage.' },
  { title: 'Visual Feedback', description: 'Seeing waste levels affects user behavior - people avoid overflowing bins.' },
];

const flow = [
  { step: 1, title: 'Hand Detected', description: 'Ultrasonic sensor detects hand within ~20cm range' },
  { step: 2, title: 'Sensor Triggers', description: 'Signal sent to Arduino microcontroller' },
  { step: 3, title: 'Lid Opens', description: 'Servo motor activates to open the lid automatically' },
  { step: 4, title: 'Auto Close', description: 'Lid closes after user walks away or after delay' },
];

const learnings = [
  'UX principles apply beyond digital products - they shape physical experiences too.',
  'User behavior is the key to problem solving - always observe before designing.',
  'Small, thoughtful improvements can create meaningful impact on daily lives.',
];

export default function SmartWaste() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding pb-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-accent transition-colors mb-8">
              <ArrowLeft size={18} /> Back to Home
            </Link>
            
            <p className="text-accent font-medium mb-4 tracking-wide uppercase text-sm">
              UX Research Case Study
            </p>
            <h1 className="heading-1 text-white mb-6 max-w-4xl">
              Improving Waste Disposal Experience Using a Smart Waste Management System
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              A touchless smart dustbin using ultrasonic sensors to improve hygiene and user experience in public spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Project Overview</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {projectInfo.map((info) => (
                <div key={info.label} className="card p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <info.icon className="text-accent" size={20} />
                  </div>
                  <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-6">The Problem</h2>
            <div className="card p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Users avoid touching dustbins due to hygiene concerns. In public spaces like colleges, offices, and markets, 
                overflowing bins and manual interaction lead to poor waste disposal behavior. This creates unsanitary 
                conditions and discourages proper waste disposal.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Hand className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-400">Direct contact with potentially contaminated surfaces</span>
                </div>
                <div className="flex items-start gap-3">
                  <Gauge className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-400">Overflowing bins due to lack of monitoring</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Research</h2>
            <p className="text-gray-400 mb-8 max-w-2xl">
              I conducted observational research in public and college spaces, followed by in-depth interviews with 5-7 users 
              to understand their pain points and behaviors around waste disposal.
            </p>
            
            <div className="space-y-6">
              {quotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-6 border-l-4 border-l-accent"
                >
                  <p className="text-lg text-white italic mb-3">"{quote.text}"</p>
                  <p className="text-gray-500 text-sm">— {quote.user}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Insights */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Key Insights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card card-hover p-6"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Lightbulb className="text-accent" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{insight.title}</h3>
                  <p className="text-gray-400">{insight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-6">The Solution</h2>
            <div className="card p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                A touchless smart dustbin that uses an ultrasonic sensor and servo motor to automatically open the lid 
                when a user approaches, eliminating the need for physical contact.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-dark-800/50 rounded-xl">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="text-accent" size={32} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Ultrasonic Sensor</h3>
                  <p className="text-gray-400 text-sm">Detects hand within ~20cm range</p>
                </div>
                <div className="text-center p-6 bg-dark-800/50 rounded-xl">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Cpu className="text-accent" size={32} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Arduino Controller</h3>
                  <p className="text-gray-400 text-sm">Processes sensor signals</p>
                </div>
                <div className="text-center p-6 bg-dark-800/50 rounded-xl">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="text-accent" size={32} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Servo Motor</h3>
                  <p className="text-gray-400 text-sm">Opens/closes lid automatically</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">How It Works</h2>
            
            <div className="relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 -translate-y-1/2" />
              
              <div className="grid md:grid-cols-4 gap-6">
                {flow.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="card p-6 text-center relative z-10">
                      <div className="w-12 h-12 bg-accent text-dark-950 font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                        {item.step}
                      </div>
                      <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prototype Section */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Prototype</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Placeholder for real product images */}
              <div className="card p-8">
                <div className="aspect-video bg-gradient-to-br from-dark-700 to-dark-800 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center">
                    <Sparkles className="text-accent/30 w-16 h-16 mx-auto mb-4" />
                    <p className="text-gray-500">Product Image Placeholder</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Smart Dustbin Prototype</h3>
                <p className="text-gray-400 text-sm">The physical prototype showing the complete system</p>
              </div>

              {/* Circuit Setup */}
              <div className="card p-8">
                <div className="aspect-video bg-gradient-to-br from-dark-700 to-dark-800 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center">
                    <Cpu className="text-accent/30 w-16 h-16 mx-auto mb-4" />
                    <p className="text-gray-500">Circuit Setup Placeholder</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Circuit Setup</h3>
                <p className="text-gray-400 text-sm">Arduino + Ultrasonic Sensor + Servo Motor wiring diagram</p>
              </div>
            </div>

            {/* Component Labels */}
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-dark-800/50 rounded-lg">
                <div className="w-3 h-3 bg-accent rounded-full" />
                <span className="text-gray-300">Ultrasonic Sensor (HC-SR04)</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-dark-800/50 rounded-lg">
                <div className="w-3 h-3 bg-accent rounded-full" />
                <span className="text-gray-300">Servo Motor (SG90)</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-dark-800/50 rounded-lg">
                <div className="w-3 h-3 bg-accent rounded-full" />
                <span className="text-gray-300">Arduino Uno</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Impact</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card p-8 text-center">
                <div className="text-4xl font-bold text-accent mb-2">80%</div>
                <p className="text-gray-400">Users preferred the touchless system</p>
              </div>
              <div className="card p-8 text-center">
                <div className="text-4xl font-bold text-accent mb-2">↓</div>
                <p className="text-gray-400">Reduced hesitation in using bins</p>
              </div>
              <div className="card p-8 text-center">
                <div className="text-4xl font-bold text-accent mb-2">↑</div>
                <p className="text-gray-400">Improved hygiene perception</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learnings */}
      <section className="section-padding bg-dark-900/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-8">Learnings</h2>
            
            <div className="space-y-4">
              {learnings.map((learning, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-300">{learning}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next Project */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="card p-8 md:p-12 bg-gradient-to-br from-dark-800 to-dark-900 border-accent/20">
            <p className="text-accent text-sm font-medium mb-4">Next Project</p>
            <h2 className="heading-2 text-white mb-4">UPI Payment Experience for First-Time Users</h2>
            <p className="text-gray-400 mb-6 max-w-xl">
              Researching the challenges faced by first-time users when adopting UPI digital payments 
              and identifying opportunities for improved onboarding.
            </p>
            <Link to="/upi" className="btn-primary">
              View Case Study <ArrowLeft size={18} className="rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
