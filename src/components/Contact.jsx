import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Contact() {
  const { contact } = portfolioData;
  const footerRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.7, 1], [36, 0, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.8, 1], [48, 0, 0]);
  const socialsY = useTransform(scrollYProgress, [0, 0.9, 1], [58, 0, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.18, 1, 1]);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative mx-auto max-w-[1170px] px-8 pt-16 pb-24"
    >
      <div className="glass-panel max-w-[760px] rounded-[20px] p-9 sm:p-11">
        <motion.h2
          style={
            reduced ? undefined : { y: headingY, opacity, willChange: 'transform, opacity' }
          }
          className="font-['Preahvihear'] text-[28px] tracking-[0.02em] text-white"
        >
          {contact.sectionTitle}
        </motion.h2>

        <motion.div
          style={
            reduced ? undefined : { y: textY, opacity, willChange: 'transform, opacity' }
          }
        >
          {contact.subtitle && (
            <p className="mt-5 font-['Poppins'] text-[16px] font-semibold tracking-[0.01em] text-white/95">
              {contact.subtitle}
            </p>
          )}
          <p className="mt-4 font-['Preahvihear'] text-[15px] leading-[1.85] tracking-[0.02em] text-white/90">
            {contact.description}
          </p>

          <div className="mt-6">
            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="font-['Preahvihear'] text-[15px] tracking-[0.02em] text-[#a362ff] transition-colors hover:text-white"
              >
                {contact.email}
              </a>
            ) : (
              <p className="font-['Preahvihear'] text-[14px] tracking-[0.02em] text-[#a362ff]/75">
                [{contact.emailPlaceholder}]
              </p>
            )}
          </div>
        </motion.div>

        <motion.div
          style={
            reduced ? undefined : { y: socialsY, opacity, willChange: 'transform, opacity' }
          }
          className="mt-8 flex items-center gap-6"
        >
          {contact.socials.map((social) => {
            const Icon = socialIconMap[social.key] || Mail;

            const isMailto = social.url.startsWith('mailto:');

            return social.url ? (
              <a
                key={social.key}
                href={social.url}
                {...(isMailto ? {} : { target: '_blank', rel: 'noreferrer' })}
                aria-label={social.label}
                className="text-white/85 transition-colors duration-200 hover:text-[#a362ff]"
              >
                <Icon className="h-[20px] w-[20px]" />
              </a>
            ) : (
              <span
                key={social.key}
                title={`${social.label} link to be added`}
                className="cursor-default text-white/40"
              >
                <Icon className="h-[20px] w-[20px]" />
              </span>
            );
          })}

          <a
            href={portfolioData.resumeDownloadUrl}
            download="Sameer_Raj_Resume.pdf"
            className="font-['Preahvihear'] text-[15px] tracking-[0.02em] text-white/85 underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:text-[#a362ff] hover:decoration-[#a362ff]"
          >
            Resume
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
