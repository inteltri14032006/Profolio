import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { ExternalLink, Github, Database, TrendingUp, Clock } from 'lucide-react';
import { Button } from './ui/Button';
const projects = [
{
  title: 'proj_ecommerce_title',
  description: 'proj_ecommerce_desc',
  tags: ['Power BI', 'SQL', 'DAX', 'ETL'],
  metrics: [
  {
    label: 'label_data_sources',
    value: '5+'
  },
  {
    label: 'label_refresh_rate',
    value: 'Real-time'
  },
  {
    label: 'label_user_adoption',
    value: '100%'
  }],

  links: {
    demo: '#',
    github: '#'
  }
},
{
  title: 'proj_healthcare_title',
  description: 'proj_healthcare_desc',
  tags: ['PostgreSQL', 'Python', 'Migration', 'Compliance'],
  metrics: [
  {
    label: 'label_records',
    value: '500k+'
  },
  {
    label: 'label_downtime',
    value: '< 2hrs'
  },
  {
    label: 'label_accuracy',
    value: '99.9%'
  }],

  links: {
    demo: '#',
    github: '#'
  }
},
{
  title: 'proj_inventory_title',
  description: 'proj_inventory_desc',
  tags: ['Python', 'Scikit-learn', 'Pandas', 'MySQL'],
  metrics: [
  {
    label: 'label_cost_savings',
    value: '$45k/yr'
  },
  {
    label: 'label_accuracy',
    value: '85%'
  },
  {
    label: 'label_automation',
    value: 'Daily'
  }],

  links: {
    demo: '#',
    github: '#'
  }
}];

export function Projects() {
  const { t } = useTranslation();
  return (
    <Section id="projects" className="bg-slate-900/30">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('featured_projects')}
          </h2>
          <p className="text-slate-400 max-w-2xl">
            {t('projects_intro')}
          </p>
        </div>
        <Button variant="outline" className="w-fit">
          {t('view_github')}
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
                {t(project.title)}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                {t(project.description)}
              </p>

              <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-900 mb-6">
                {project.metrics.map((metric, i) =>
              <div key={i} className="text-center">
                    <div className="text-lg font-bold text-slate-200 font-mono">
                      {metric.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">
                      {t(metric.label)}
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