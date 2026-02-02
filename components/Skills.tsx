import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import {
  Database,
  Code2,
  BarChart,
  Server,
  FileSpreadsheet,
  GitBranch } from
'lucide-react';
const skills = [
{
  category: 'Database Management',
  icon: Database,
  items: [
  {
    name: 'PostgreSQL',
    level: 95
  },
  {
    name: 'MySQL',
    level: 90
  },
  {
    name: 'MongoDB',
    level: 80
  },
  {
    name: 'Oracle DB',
    level: 75
  }]

},
{
  category: 'Data Analysis & Viz',
  icon: BarChart,
  items: [
  {
    name: 'Tableau',
    level: 90
  },
  {
    name: 'Power BI',
    level: 85
  },
  {
    name: 'Excel (VBA)',
    level: 95
  },
  {
    name: 'Google Data Studio',
    level: 80
  }]

},
{
  category: 'Programming & ETL',
  icon: Code2,
  items: [
  {
    name: 'Python (Pandas, NumPy)',
    level: 85
  },
  {
    name: 'R',
    level: 70
  },
  {
    name: 'Apache Airflow',
    level: 65
  },
  {
    name: 'Bash Scripting',
    level: 75
  }]

}];

export function Skills() {
  return (
    <Section id="skills" className="bg-slate-900/30">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Technical Expertise
        </h2>
        <p className="text-slate-400 max-w-2xl">
          My toolkit focuses on robust data architecture, efficient querying,
          and clear visualization. I believe in choosing the right tool for the
          specific data challenge.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((skillGroup, groupIndex) =>
        <motion.div
          key={skillGroup.category}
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
            delay: groupIndex * 0.1
          }}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                <skillGroup.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-slate-200">
                {skillGroup.category}
              </h3>
            </div>

            <div className="space-y-5">
              {skillGroup.items.map((skill, i) =>
            <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300 font-medium">
                      {skill.name}
                    </span>
                    <span className="text-slate-500 font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                  initial={{
                    width: 0
                  }}
                  whileInView={{
                    width: `${skill.level}%`
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.2 + i * 0.1
                  }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full" />

                  </div>
                </div>
            )}
            </div>
          </motion.div>
        )}
      </div>
    </Section>);

}