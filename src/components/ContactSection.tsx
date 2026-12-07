import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_CONTACT } from '../data/catalog';
import { submitEnquiry, type EnquiryCategory } from '../lib/enquiries';

const ENQUIRY_CATEGORIES: EnquiryCategory[] = ['Valves', 'Manifolds', 'Tube Fittings & Connectors'];

interface ContactSectionProps {
  preselectedProduct: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  material: string;
  productSpec: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const MATERIAL_OPTIONS = [
  'SS 316 / SS 316L',
  'SS 304',
  'Brass',
  'Carbon Steel (A105)',
  'Monel 400 / Hastelloy C-276',
  'Per Drawing / Advise Needed',
];

export function ContactSection({ preselectedProduct }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: 'Valves',
    material: 'SS 316 / SS 316L',
    productSpec: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedProduct) return;
    setSubmittedRef(null);
    setSubmitError(null);
    setForm((prev) => ({
      ...prev,
      productSpec: preselectedProduct,
      message:
        prev.message ||
        `Please share unit pricing and delivery lead time for: ${preselectedProduct}.`,
    }));
  }, [preselectedProduct]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone or WhatsApp number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include brief item, size, pressure, or quantity details.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const refCode = await submitEnquiry({
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        category: form.category,
        material: form.material,
        productSpec: form.productSpec,
        message: form.message,
      });
      setSubmittedRef(refCode);
    } catch {
      setSubmitError(
        'Could not save your enquiry right now. Please check your internet connection or contact us directly via phone or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `RFQ ${submittedRef ?? ''} — ${form.productSpec || form.category} (${form.company || form.name})`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nEmail: ${form.email}\nCategory: ${form.category}\nMaterial: ${form.material}\nItem / Spec: ${form.productSpec}\n\nRequirement:\n${form.message}`
    );
    return `mailto:${COMPANY_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const text = encodeURIComponent(
      `Hello Aster Engineering, RFQ Ref: ${submittedRef ?? 'New'}\nName: ${form.name} (${form.company || 'Buyer'})\nItem: ${form.productSpec || form.category} | Material: ${form.material}\nDetails: ${form.message}`
    );
    return `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="contact"
      className="bg-white text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Facility & Buyer Desk */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="text-xs font-semibold text-[#0284B2]">
                Direct Sales &amp; Engineering Desk
              </div>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                Contact Us &amp; Request a Quote
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Send your bill of materials, pressure ratings, or custom CAD drawings directly to
                our Talawade, Pune team for prompt pricing and delivery timelines.
              </p>
            </div>

            <div className="rounded-xl border border-sky-100 bg-[#F2F7FA] divide-y divide-sky-100">
              <div className="p-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0284B2] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Manufacturing Works</div>
                  <div className="mt-0.5 text-sm font-medium text-slate-900 leading-relaxed">
                    Gat No. 78, Jyotiba Nagar, Talawade MIDC Road, Pune – 411062, Maharashtra, India
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D46212] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Phone &amp; Sales Desk</div>
                  <div className="mt-0.5 flex flex-col gap-1 text-sm font-medium tabular-nums">
                    <a
                      href="tel:+918446095921"
                      className="text-slate-900 hover:text-[#D46212] transition-colors"
                    >
                      +91 8446095921 (Office)
                    </a>
                    <a
                      href="tel:+919881233606"
                      className="text-slate-900 hover:text-[#D46212] transition-colors"
                    >
                      +91 9881233606 (Sales &amp; Dispatch)
                    </a>
                    <a
                      href="tel:+919822146329"
                      className="text-slate-900 hover:text-[#D46212] transition-colors"
                    >
                      +91 9822146329
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D46212] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">RFQ Email</div>
                  <div className="mt-0.5 flex flex-col gap-1 text-sm font-medium">
                    <a
                      href="mailto:astervalves@rediffmail.com"
                      className="text-slate-900 hover:text-[#D46212] transition-colors"
                    >
                      astervalves@rediffmail.com
                    </a>
                    <a
                      href="mailto:astervalves@yahoo.com"
                      className="text-slate-900 hover:text-[#D46212] transition-colors"
                    >
                      astervalves@yahoo.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#0284B2] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Working Hours</div>
                  <div className="mt-0.5 text-sm font-medium text-slate-900 tabular-nums">
                    Sun – Sat · 09:00 AM – 08:00 PM · Thursday Closed
                  </div>
                </div>
              </div>
            </div>

            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-sky-200 bg-white hover:bg-sky-50 hover:border-[#0284B2] text-sm font-semibold text-[#0284B2] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp for Urgent Enquiries</span>
            </a>
          </motion.div>

          {/* Right Column: Validated Firestore-Backed RFQ Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-slate-200 bg-[#F7FAFC] p-6 sm:p-8">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 space-y-6"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono text-emerald-700 font-semibold">
                        Enquiry Saved · Reference {submittedRef}
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                        Thank you, {form.name}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        Your quotation request has been received and stored in the Aster Engineering
                        enquiry database. Our team will respond within one business day. You can
                        also send a quick copy via Email or WhatsApp if urgent:
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200 p-4 text-xs space-y-1.5 font-mono text-slate-700">
                    <div>
                      <span className="text-slate-500">Category:</span> {form.category}
                    </div>
                    {form.productSpec && (
                      <div>
                        <span className="text-slate-500">Item:</span> {form.productSpec}
                      </div>
                    )}
                    <div>
                      <span className="text-slate-500">Material:</span> {form.material}
                    </div>
                    <div>
                      <span className="text-slate-500">Contact:</span> {form.email} · {form.phone}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#D46212] hover:bg-[#B8510B] text-xs font-semibold text-white transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send Copy via Email</span>
                    </a>
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0284B2] hover:bg-[#03698E] text-xs font-semibold text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Copy via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          category: 'Valves',
                          material: 'SS 316 / SS 316L',
                          productSpec: '',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      Enquiry &amp; RFQ Form
                    </h2>
                    <span className="text-xs text-[#0284B2] font-medium">
                      Response within 1 business day
                    </span>
                  </div>

                  {submitError && (
                    <div className="rounded-md bg-red-50 border border-red-200 p-3.5 text-xs text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        maxLength={100}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Amit Kulkarni"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company / Plant Name
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        maxLength={120}
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. Western Process Engineering"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        maxLength={150}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="purchase@company.com"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        maxLength={30}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2] tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-category" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Product Group
                      </label>
                      <select
                        id="rfq-category"
                        value={form.category}
                        onChange={(e) =>
                          setForm({ ...form, category: e.target.value as EnquiryCategory })
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                      >
                        {ENQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="rfq-material" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Material Grade
                      </label>
                      <select
                        id="rfq-material"
                        value={form.material}
                        onChange={(e) => setForm({ ...form, material: e.target.value })}
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                      >
                        {MATERIAL_OPTIONS.map((mat) => (
                          <option key={mat} value={mat}>
                            {mat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-spec" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Item Name / End Connection / Pressure Rating
                    </label>
                    <input
                      id="rfq-spec"
                      type="text"
                      maxLength={200}
                      value={form.productSpec}
                      onChange={(e) => setForm({ ...form, productSpec: e.target.value })}
                      placeholder='e.g. Five-Way Manifold 1/2" NPT, 6000 PSI'
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Requirement Details &amp; Quantity *
                    </label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Specify required quantities, thread standards (NPT/BSP/OD), media temperature, or delivery schedule..."
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2] focus:border-[#0284B2]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#D46212] hover:bg-[#B8510B] active:bg-[#9F4508] disabled:opacity-60 text-sm font-semibold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D46212] focus-visible:ring-offset-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Saving Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Quotation Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
