import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { Mail, MapPin, Linkedin, Twitter } from 'lucide-react';
export function Contact() {
  const { t } = useTranslation();
  return (
    <Section id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('lets_talk_data')}
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            {t('contact_intro')}
          </p>

          <div className="space-y-6 mb-12">
            <a
              href="mailto:hello@nguyenvan.a"
              className="flex items-center gap-4 text-slate-300 hover:text-cyan-400 transition-colors group">

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-cyan-500/30 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-lg">hello@nguyenvan.a</span>
            </a>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-lg">Ho Chi Minh City, Vietnam</span>
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all">

              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all">

              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        <motion.form
          initial={{
            opacity: 0,
            x: 20
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          className="bg-slate-900/50 border border-slate-800 p-6 md:p-8 rounded-2xl">

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-slate-400">
                  {t('name_label')}
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  placeholder="John Doe" />

              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-400">
                  {t('email_label')}
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  placeholder="john@example.com" />

              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="text-sm font-medium text-slate-400">
                {t('subject_label')}
              </label>
              <select
                id="subject"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all appearance-none">

                <option>{t('opt_project_inquiry')}</option>
                <option>{t('opt_job_opportunity')}</option>
                <option>{t('opt_consulting')}</option>
                <option>{t('opt_other')}</option>
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-400">
                {t('message_label')}
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                placeholder={t('msg_placeholder')} />

            </div>

            <Button className="w-full mt-2">{t('send_message')}</Button>
          </div>
        </motion.form>
      </div>
    </Section>);

}