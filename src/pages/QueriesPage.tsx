import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, MessageSquare } from 'lucide-react';
import { BRAND, QUERY_FAQS } from '../config/siteConfig';
import type { RouteId } from '../types';
import { PageHero } from '../components/PageHero';

interface QueriesPageProps {
  onNavigate: (route: RouteId) => void;
}

interface SubmittedQuery {
  id: string;
  name: string;
  email: string;
  topic: string;
  question: string;
  timestamp: string;
}

const TOPICS = [
  'General Question',
  'Banquet Hall Details',
  'Wedding & Reception',
  'Hotel Rooms & Stay',
  'Food & Catering Menu',
  'Visit the Hotel / Hall',
];

export const QueriesPage: React.FC<QueriesPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(QUERY_FAQS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [question, setQuestion] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; question?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [history, setHistory] = useState<SubmittedQuery[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; question?: string } = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!question.trim() || question.trim().length < 8) {
      nextErrors.question = 'Please write a short question (at least 8 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmittedNotice(false);
    window.setTimeout(() => {
      const entry: SubmittedQuery = {
        id: `demo-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        topic,
        question: question.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setHistory((prev) => [entry, ...prev]);
      setSubmitting(false);
      setSubmittedNotice(true);
      setName('');
      setEmail('');
      setQuestion('');
    }, 450);
  };

  return (
    <div>
      <PageHero
        eyebrow="Queries"
        title="Ask a Question"
        description={`Have a question about halls, rooms, food, or decoration at ${BRAND.fullName}? Read common answers or send a demo question below.`}
        mediaKey="hotelLobby"
        mediaAlt={`Hotel lobby of ${BRAND.fullName} (sample photo)`}
      />

      <section className="bg-[#F7F3EC] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Dedicated Demo Query Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#8F7C6D]/25 p-7 sm:p-10">
            <div className="mb-7 pb-5 border-b border-[#8F7C6D]/20">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8F7C6D]">Ask a Question</p>
              <h2 className="mt-2 font-display text-3xl text-[#2C2622]">Write Your Question</h2>
              <p className="mt-2 text-sm text-[#5C4E43]">
                Use this form for simple questions. If you want to book a date, please use the
                4-step Booking page.
              </p>
            </div>

            {submittedNotice ? (
              <div
                role="status"
                className="mb-6 p-4 bg-[#F7F3EC] border border-[#C8AD82]/60 flex items-start gap-3 text-sm text-[#2C2622]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#8F7C6D] shrink-0 mt-0.5" strokeWidth={1.6} />
                <p>
                  Your question is saved below for preview only. To send a real message, call or
                  WhatsApp us on 8434725406.
                </p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="query-name"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="query-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:border-[#2C2622] focus:outline-none"
                  />
                  {errors.name ? <p className="mt-1.5 text-xs text-[#8C2F23]">{errors.name}</p> : null}
                </div>

                <div>
                  <label
                    htmlFor="query-email"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="query-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:border-[#2C2622] focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-[#8C2F23]">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="query-topic"
                  className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
                >
                  Topic
                </label>
                <select
                  id="query-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] focus:border-[#2C2622] focus:outline-none"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="query-message"
                  className="block text-xs tracking-[0.12em] uppercase text-[#5C4E43] font-medium mb-2"
                >
                  Your Question *
                </label>
                <textarea
                  id="query-message"
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Write what you want to know about halls, rooms, food, decoration, or rates."
                  className="w-full bg-[#FFFFFF] border border-[#8F7C6D]/35 px-4 py-3 text-sm text-[#25201D] placeholder:text-[#8F7C6D]/65 focus:border-[#2C2622] focus:outline-none resize-y"
                />
                {errors.question ? (
                  <p className="mt-1.5 text-xs text-[#8C2F23]">{errors.question}</p>
                ) : null}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] disabled:opacity-70 transition-colors cursor-pointer min-h-[46px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Demo Query</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" strokeWidth={1.6} />
                      <span>Send Question</span>
                    </>
                  )}
                </button>
                <span className="text-xs text-[#8F7C6D]">Preview form · Or WhatsApp 8434725406</span>
              </div>
            </form>

            {/* Recent Demo Queries submitted in this session */}
            {history.length > 0 ? (
              <div className="mt-10 pt-7 border-t border-[#8F7C6D]/22">
                <h3 className="font-display text-xl text-[#2C2622] mb-4">
                  Submitted Demo Queries ({history.length})
                </h3>
                <div className="space-y-3">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-[#F7F3EC] border border-[#8F7C6D]/22 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A685A]">
                        <span>
                          {item.topic} · {item.name}
                        </span>
                        <span className="tabular-nums">{item.timestamp}</span>
                      </div>
                      <p className="mt-2 text-[#25201D]/85">{item.question}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right: Quick Answers & Booking Shortcut */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#8F7C6D]/25 p-7 sm:p-8">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8F7C6D]">Quick Answers</p>
              <h2 className="mt-2 font-display text-2xl text-[#2C2622] mb-5">Common Questions</h2>
              <div className="divide-y divide-[#8F7C6D]/20">
                {QUERY_FAQS.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-3 text-left text-sm font-medium text-[#2C2622] hover:text-[#7A685A] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 mt-0.5 text-[#8F7C6D] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                      {isOpen ? (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5C4E43]">
                          {faq.answer}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#2C2622] text-[#F7F3EC] p-7 sm:p-8 border border-[#C8AD82]/22">
              <h3 className="font-display text-2xl text-[#F7F3EC]">Want to Book a Date?</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E8DFD2]/80">
                Go to our easy 4-step Booking page to pick your event, hall or room, guest count,
                and send it on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#C8AD82] text-[#241F1B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#DBC49C] transition-colors cursor-pointer"
              >
                <span>Open Booking</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
