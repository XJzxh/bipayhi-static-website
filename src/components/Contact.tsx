"use client";

import { useState, type FormEvent } from "react";
import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

interface FormFields {
  name: string;
  email: string;
  company: string;
  message: string;
}

const INITIAL: FormFields = { name: "", email: "", company: "", message: "" };

export default function Contact() {
  const [fields, setFields] = useState<FormFields>(INITIAL);
  const [ref, inView] = useInView();
  const { CONTACT } = useContent();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFields((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const missing: string[] = [];
    if (!fields.name.trim()) missing.push(name.label);
    if (!fields.email.trim()) missing.push(email.label);
    if (!fields.message.trim()) missing.push(message.label);

    if (missing.length > 0) {
      alert(`${CONTACT.validationMessage}\n${missing.join(", ")}`);
      return;
    }

    const subject = encodeURIComponent("HIPAYHI Website Inquiry");
    const body = encodeURIComponent(
      `${CONTACT.mailtoBodyFields.name}: ${fields.name}\n` +
      `${CONTACT.mailtoBodyFields.email}: ${fields.email}\n` +
      `${CONTACT.mailtoBodyFields.company}: ${fields.company}\n` +
      `${CONTACT.mailtoBodyFields.message}:\n${fields.message}`
    );

    window.location.href = `mailto:support@hipayhi.com?subject=${subject}&body=${body}`;
  };

  const { name, email, company, message } = CONTACT.fields;

  return (
    <section id="contact" className="py-20 md:py-28 bg-white dark:bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div
          className={`max-w-2xl mx-auto transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="text-center">
            <p className="text-sm font-semibold text-accent tracking-widest uppercase">
              {CONTACT.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy-800 dark:text-white leading-tight">
              {CONTACT.title}
            </h2>
            <p className="mt-4 text-navy-600 dark:text-navy-300 leading-relaxed">
              {CONTACT.description}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 bg-navy-50 dark:bg-navy-700/50 border border-navy-100 dark:border-navy-600 rounded-2xl p-6 sm:p-8"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-navy-700 dark:text-navy-200 mb-1.5">
                  {name.label}
                </label>
                <input
                  id="name"
                  type="text"
                  required={name.required}
                  value={fields.name}
                  onChange={handleChange}
                  placeholder={name.placeholder}
                  className="w-full px-4 py-2.5 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-navy-800 dark:text-navy-200 placeholder:text-navy-400 dark:placeholder:text-navy-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-navy-700 dark:text-navy-200 mb-1.5">
                  {email.label}
                </label>
                <input
                  id="email"
                  type="email"
                  required={email.required}
                  value={fields.email}
                  onChange={handleChange}
                  placeholder={email.placeholder}
                  className="w-full px-4 py-2.5 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-navy-800 dark:text-navy-200 placeholder:text-navy-400 dark:placeholder:text-navy-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-semibold text-navy-700 dark:text-navy-200 mb-1.5">
                {company.label}
              </label>
              <input
                id="company"
                type="text"
                required={company.required}
                value={fields.company}
                onChange={handleChange}
                placeholder={company.placeholder}
                className="w-full px-4 py-2.5 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-navy-800 dark:text-navy-200 placeholder:text-navy-400 dark:placeholder:text-navy-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-navy-700 dark:text-navy-200 mb-1.5">
                {message.label}
              </label>
              <textarea
                id="message"
                required={message.required}
                rows={4}
                value={fields.message}
                onChange={handleChange}
                placeholder={message.placeholder}
                className="w-full px-4 py-2.5 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-navy-800 dark:text-navy-200 placeholder:text-navy-400 dark:placeholder:text-navy-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl bg-navy-800 dark:bg-navy-100 text-white dark:text-navy-900 font-semibold text-sm hover:bg-navy-700 dark:hover:bg-navy-200 transition-colors shadow-lg shadow-navy-800/15 dark:shadow-none"
            >
              {CONTACT.submitLabel}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-navy-400 dark:text-navy-500">
            {CONTACT.disclaimer}
          </p>

        </div>
      </div>
    </section>
  );
}
