"use client";
import { useState, useRef, useEffect } from "react";
import { Phone, Mail, MapPin, ArrowRight, ChevronDown, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  countryCode: z.string().default("+27"),
  phone: z.string()
    .regex(/^\d+$/, "Phone number must contain only numbers")
    .min(9, "Phone number is too short (min 9 digits)")
    .max(15, "Phone number is too long (max 15 digits)"),
  role: z.string().min(1, "Please select a role"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const roles = [
  { value: "student", label: "Student" },
  { value: "parent", label: "Parent" },
  { value: "educator", label: "Educator / Teacher" },
  { value: "school", label: "School Administrator" },
];

const countryCodes = [
  { value: "+213", label: "DZ (+213)" },
  { value: "+244", label: "AO (+244)" },
  { value: "+229", label: "BJ (+229)" },
  { value: "+267", label: "BW (+267)" },
  { value: "+226", label: "BF (+226)" },
  { value: "+257", label: "BI (+257)" },
  { value: "+238", label: "CV (+238)" },
  { value: "+237", label: "CM (+237)" },
  { value: "+236", label: "CF (+236)" },
  { value: "+235", label: "TD (+235)" },
  { value: "+269", label: "KM (+269)" },
  { value: "+243", label: "CD (+243)" },
  { value: "+242", label: "CG (+242)" },
  { value: "+253", label: "DJ (+253)" },
  { value: "+20", label: "EG (+20)" },
  { value: "+240", label: "GQ (+240)" },
  { value: "+291", label: "ER (+291)" },
  { value: "+268", label: "SZ (+268)" },
  { value: "+251", label: "ET (+251)" },
  { value: "+241", label: "GA (+241)" },
  { value: "+220", label: "GM (+220)" },
  { value: "+233", label: "GH (+233)" },
  { value: "+224", label: "GN (+224)" },
  { value: "+245", label: "GW (+245)" },
  { value: "+225", label: "CI (+225)" },
  { value: "+254", label: "KE (+254)" },
  { value: "+266", label: "LS (+266)" },
  { value: "+231", label: "LR (+231)" },
  { value: "+218", label: "LY (+218)" },
  { value: "+261", label: "MG (+261)" },
  { value: "+265", label: "MW (+265)" },
  { value: "+223", label: "ML (+223)" },
  { value: "+222", label: "MR (+222)" },
  { value: "+230", label: "MU (+230)" },
  { value: "+212", label: "MA (+212)" },
  { value: "+258", label: "MZ (+258)" },
  { value: "+264", label: "NA (+264)" },
  { value: "+227", label: "NE (+227)" },
  { value: "+234", label: "NG (+234)" },
  { value: "+250", label: "RW (+250)" },
  { value: "+239", label: "ST (+239)" },
  { value: "+221", label: "SN (+221)" },
  { value: "+248", label: "SC (+248)" },
  { value: "+232", label: "SL (+232)" },
  { value: "+252", label: "SO (+252)" },
  { value: "+27", label: "ZA (+27)" },
  { value: "+211", label: "SS (+211)" },
  { value: "+249", label: "SD (+249)" },
  { value: "+255", label: "TZ (+255)" },
  { value: "+228", label: "TG (+228)" },
  { value: "+216", label: "TN (+216)" },
  { value: "+256", label: "UG (+256)" },
  { value: "+260", label: "ZM (+260)" },
  { value: "+263", label: "ZW (+263)" }
].sort((a, b) => a.label.localeCompare(b.label));

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCountryCodeOpen, setIsCountryCodeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      countryCode: "+27"
    }
  });

  const selectedRole = watch("role");
  const selectedCountryCode = watch("countryCode");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryCodeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    async function fetchCountryCode() {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        if (data.country_calling_code) {
          setValue("countryCode", data.country_calling_code);
        }
      } catch (err) {
        console.error("Failed to fetch location country code:", err);
      }
    }
    fetchCountryCode();
  }, [setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("idle");
    try {
      const payload = {
        ...data,
        phone: `${data.countryCode} ${data.phone}`,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-28 section-glow">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="pill-badge">Contact Us</div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Ready to <span className="gradient-text">Transform</span> Learning?
          </h2>
        </div>

        {/* Form Layout */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="glass-card rounded-3xl p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-white mb-6">Tell Us Your Goals</h3>

            {submitStatus === "success" && (
              <div className="mb-6 p-4 rounded-lg bg-[#065ac7]/20 border border-[#065ac7]/50 flex items-start gap-3">
                <CheckCircle2 className="text-[#6cb0ff] mt-0.5 shrink-0" size={20} />
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">Message sent successfully!</h4>
                  <p className="text-[#8892a4] text-sm">We'll get back to you at the email provided shortly.</p>
                </div>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3">
                <AlertCircle className="text-red-400 mt-0.5 shrink-0" size={20} />
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">Failed to send message</h4>
                  <p className="text-[#8892a4] text-sm">Please try again later or contact us directly.</p>
                </div>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className={`form-input text-white disabled:opacity-50 disabled:cursor-not-allowed ${errors.name ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                  {...register("name")}
                  disabled={isSubmitting}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className={`form-input text-white disabled:opacity-50 disabled:cursor-not-allowed ${errors.email ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                    {...register("email")}
                    disabled={isSubmitting}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>}
                </div>
                <div>
                  <div className="flex h-full">
                    <div className="relative w-[30%]" ref={countryDropdownRef}>
                      <div
                        className={`form-input rounded-r-none border-r-0 flex justify-between items-center h-full px-2.5 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        onClick={() => { if (!isSubmitting) setIsCountryCodeOpen(!isCountryCodeOpen); }}
                      >
                        <span className="text-white text-xs truncate">
                          {selectedCountryCode}
                        </span>
                        <ChevronDown size={14} className={`text-white shrink-0 ml-1 transition-transform ${isCountryCodeOpen ? "rotate-180" : ""}`} />
                      </div>

                      {/* Hidden input to register with react-hook-form */}
                      <input type="hidden" {...register("countryCode")} />

                      {isCountryCodeOpen && !isSubmitting && (
                        <div className="absolute top-full left-0 min-w-[140px] mt-2 bg-[#12141a] border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden py-1 animate-fade-up max-h-48 overflow-y-auto" style={{ animationDuration: '0.2s' }}>
                          {countryCodes.map((c) => (
                            <div
                              key={c.value}
                              className="px-3 py-2 text-white hover:bg-[#065ac7] cursor-pointer transition-colors text-sm whitespace-nowrap"
                              onClick={() => {
                                setValue("countryCode", c.value, { shouldValidate: true });
                                setIsCountryCodeOpen(false);
                              }}
                            >
                              {c.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="w-[75%]">
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className={`form-input text-white h-full rounded-l-none border-l-white/10 disabled:opacity-50 disabled:cursor-not-allowed ${errors.phone ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                        {...register("phone")}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="relative" ref={dropdownRef}>
                <div
                  className={`form-input flex justify-between items-center ${errors.role ? 'border-red-500/50' : ''} ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  onClick={() => { if (!isSubmitting) setIsDropdownOpen(!isDropdownOpen); }}
                >
                  <span className={selectedRole ? "text-white" : "text-[#5a6478]"}>
                    {selectedRole ? roles.find((r) => r.value === selectedRole)?.label : "I am a..."}
                  </span>
                  <ChevronDown size={16} className={`text-white transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                </div>

                {/* Hidden input to register with react-hook-form */}
                <input type="hidden" {...register("role")} />

                {isDropdownOpen && !isSubmitting && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#12141a] border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden py-1 animate-fade-up" style={{ animationDuration: '0.2s' }}>
                    {roles.map((r) => (
                      <div
                        key={r.value}
                        className="px-4 py-3 text-white hover:bg-[#065ac7] cursor-pointer transition-colors text-sm"
                        onClick={() => {
                          setValue("role", r.value, { shouldValidate: true });
                          setIsDropdownOpen(false);
                        }}
                      >
                        {r.label}
                      </div>
                    ))}
                  </div>
                )}
                {errors.role && <p className="text-red-400 text-xs mt-1.5">{errors.role.message}</p>}
              </div>

              <div>
                <textarea
                  rows={4}
                  placeholder="Tell us about your needs or challenges..."
                  className={`form-input resize-none text-white disabled:opacity-50 disabled:cursor-not-allowed ${errors.message ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                  {...register("message")}
                  disabled={isSubmitting}
                />
                {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full justify-between mt-2 py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </span>
                ) : (
                  "Submit Request"
                )}
                {!isSubmitting && (
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center -mr-1">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Quick Contact Bar */}
        <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
          {[
            { icon: Phone, label: "Phone Support", value: "(27) 84 048 2861" },
            { icon: Mail, label: "Email Address", value: "info@getcontexted.com" },
            { icon: MapPin, label: "Headquarters", value: "Johannesburg, South Africa" },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-[#1d70e0]/10 flex items-center justify-center flex-shrink-0">
                <item.icon size={20} className="text-[#6cb0ff]" />
              </div>
              <div>
                <div className="text-[#5a6478] text-xs font-medium uppercase tracking-wider mb-1">
                  {item.label}
                </div>
                <div className="text-white font-semibold text-sm">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
