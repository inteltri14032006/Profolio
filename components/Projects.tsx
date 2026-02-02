import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { ExternalLink, Github, Database, TrendingUp, Clock } from 'lucide-react';
import { Button } from './ui/Button';
const projects = [
{
  title: 'E-commerce Sales Analytics Dashboard',
  description:
  'A comprehensive Power BI dashboard integrating data from Shopify, Google Analytics, and Facebook Ads to provide a unified view of marketing ROI and sales performance.',
  tags: ['Power BI', 'SQL', 'DAX', 'ETL'],
  metrics: [
  {
    label: 'Data Sources',
    value: '5+'
  },
  {
    label: 'Refresh Rate',
    value: 'Real-time'
  },
  {
    label: 'User Adoption',
    value: '100%'
  }],

  links: {
    demo: '#',
    github: '#'
  }
},
{
  title: 'Healthcare Patient Data Migration',
  description:
  'Led the migration of 500k+ patient records from legacy Oracle systems to a modern PostgreSQL architecture, ensuring HIPAA compliance and zero data loss.',
  tags: ['PostgreSQL', 'Python', 'Migration', 'Compliance'],
  metrics: [
  {
    label: 'Records',
    value: '500k+'
  },
  {
    label: 'Downtime',
    value: '< 2hrs'
  },
  {
    label: 'Accuracy',
    value: '99.9%'
  }],

  links: {
    demo: '#',
    github: '#'
  }
},
{
  title: 'Inventory Prediction Model',
  description:
  'Developed a Python-based forecasting model using historical sales data to predict inventory needs, reducing overstock costs for a retail client.',
  tags: ['Python', 'Scikit-learn', 'Pandas', 'MySQL'],
  metrics: [
  {
    label: 'Cost Savings',
    value: '$45k/yr'
  },
  {
    label: 'Accuracy',
    value: '85%'
  },
  {
    label: 'Automation',
    value: 'Daily'
  }],

  links: {
    demo: '#',
    github: '#'
  }
}];

export function Projects() {
  return (
    <Section id="projects" className="bg-slate-900/30">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-2xl">
            A selection of data challenges I've solved, focusing on impact and
            efficiency.
          </p>
        </div>
        <Button variant="outline" className="w-fit">
          View GitHub Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) =>
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: index * 0.1
          }}
          className="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-all hover:shadow-2xl hover:shadow-cyan-900/10 flex flex-col">

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) =>
              <span
                key={tag}
                className="text-xs font-mono px-2 py-1 rounded bg-slate-900 text-slate-400 border border-slate-800">

                    {tag}
                  </span>
              )}
              </div>

              <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>

              <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-900 mb-6">
                {project.metrics.map((metric, i) =>
              <div key={i} className="text-center">
                    <div className="text-lg font-bold text-slate-200 font-mono">
                      {metric.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">
                      {metric.label}
                    </div>
                  </div>
              )}
              </div>

              <div className="flex gap-3 mt-auto">
                <a
                href={project.links.github}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-sm font-medium transition-colors">

                  <Github className="w-4 h-4" /> Code
                </a>
                <a
                href={project.links.demo}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-sm font-medium transition-colors">

                  <ExternalLink className="w-4 h-4" /> Details
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Section>);

}