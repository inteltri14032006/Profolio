import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Calendar, Building2 } from 'lucide-react';
const experiences = [
{
  id: 1,
  role: 'role_senior_db',
  company: 'TechData Solutions',
  period: '2021 - Present',
  description: 'desc_senior_db',
  achievements: [
    'ach_senior_db_1',
    'ach_senior_db_2',
    'ach_senior_db_3'
  ]
},
{
  id: 2,
  role: 'role_data_analyst',
  company: 'Retail Growth Corp',
  period: '2019 - 2021',
  description: 'desc_data_analyst',
  achievements: [
    'ach_data_analyst_1',
    'ach_data_analyst_2',
    'ach_data_analyst_3'
  ]
},
{
  id: 3,
  role: 'role_junior_sql',
  company: 'FinTech Start',
  period: '2018 - 2019',
  description: 'desc_junior_sql',
  achievements: [
    'ach_junior_sql_1',
    'ach_junior_sql_2',
    'ach_junior_sql_3'
  ]
}];

export function Experience() {
  const { t } = useTranslation();
  return (
    <Section id="experience">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('work_experience')}</h2>
        <p className="text-slate-400">
          {t('experience_intro')}
        </p>
      </div>

      <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-12">
        {experiences.map((exp, index) =>
        <motion.div
          key={exp.id}
          initial={{
            opacity: 0,
            x: -20
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: index * 0.1
          }}
          className="relative pl-8 md:pl-12">

            {/* Timeline Dot */}
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-cyan-500 ring-4 ring-slate-950" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
              <h3 className="text-xl font-bold text-slate-100">{t(exp.role)}</h3>
              <div className="flex items-center gap-4 text-sm font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> {exp.company}
                </span>
                <span className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                  <Calendar className="w-3 h-3" /> {exp.period}
                </span>
              </div>
            </div>

            <p className="text-slate-400 mb-4 max-w-3xl leading-relaxed">
              {t(exp.description)}
            </p>

            <ul className="space-y-2">
              {exp.achievements.map((item, i) =>
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-slate-300">

                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500/50 flex-shrink-0" />
                  {t(item)}
                </li>
            )}
            </ul>
          </motion.div>
        )}
      </div>
    </Section>);

}