import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Database, Code, BarChart3, Terminal } from 'lucide-react';
import { Button } from './ui/Button';
import { Section } from './ui/Section';
export function Hero() {
  return (
    <Section id="hero" className="min-h-screen flex items-center pt-32">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5
          }}>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 text-sm font-mono mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for new projects
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-50 mb-6 tracking-tight">
            Turning Raw Data into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Actionable Insights
            </span>
          </h1>

          <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
            I'm <strong className="text-slate-200">Phạm Thành Trí </strong>, a
            Database Analyst specializing in high-performance SQL queries, data
            modeling, and visualization. I help businesses make sense of their
            data infrastructure.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href="#projects" variant="primary">
              View Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 text-slate-500 font-mono text-sm">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-500" />
              <span>SQL Expert</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              <span>Data Viz</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-500" />
              <span>Python</span>
            </div>
          </div>
        </motion.div>

        {/* Abstract Data Visualization Graphic */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.7,
            delay: 0.2
          }}
          className="relative hidden lg:block">

          <div className="relative z-10 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl shadow-cyan-900/10">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              <span className="ml-auto font-mono text-xs text-slate-500">
                analysis.sql
              </span>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">1</span>
                <span className="text-purple-400">SELECT</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">2</span>
                <span className="pl-4 text-cyan-300">customer_segment,</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">3</span>
                <span className="pl-4 text-cyan-300">
                  COUNT(*) as total_users,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">4</span>
                <span className="pl-4 text-cyan-300">
                  AVG(lifetime_value) as avg_ltv
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">5</span>
                <span className="text-purple-400">FROM</span>{' '}
                <span className="text-emerald-400">users_table</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">6</span>
                <span className="text-purple-400">WHERE</span>{' '}
                <span className="text-orange-300">active_status</span> ={' '}
                <span className="text-green-300">true</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 w-6 text-right">7</span>
                <span className="text-purple-400">GROUP BY</span>{' '}
                <span className="text-cyan-300">1</span>;
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-500">
                  Query Result
                </span>
                <span className="text-xs font-mono text-emerald-500">
                  0.04s execution
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[85, 60, 45].map((h, i) =>
                <div
                  key={i}
                  className="bg-slate-800/50 rounded p-2 flex flex-col justify-end h-24 relative overflow-hidden group">

                    <motion.div
                    className="absolute bottom-0 left-0 right-0 bg-cyan-500/20 group-hover:bg-cyan-500/30 transition-colors"
                    initial={{
                      height: 0
                    }}
                    animate={{
                      height: `${h}%`
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5 + i * 0.2
                    }} />

                    <div className="relative z-10 text-center">
                      <div className="text-xs text-slate-400 mb-1">
                        Seg {i + 1}
                      </div>
                      <div className="font-mono font-bold text-slate-200">
                        {h * 124}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </Section>);

}