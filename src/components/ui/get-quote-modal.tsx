import { X, Check, AlertCircle } from "lucide-react";
import { useState } from "react";
import Logo from "../Logo";
import { submitInquiry } from "../../lib/submit";

interface GetQuoteModalProps {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "sending" | "success" | "error";

export const GetQuoteModal = ({ open, onClose }: GetQuoteModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validatePhone = (value: string) =>
    /^[+]?[\d\s-]{10,15}$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    let valid = true;

    if (!name.trim()) {
      setNameError("Please enter your name.");
      valid = false;
    } else {
      setNameError("");
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!validatePhone(phone)) {
      setPhoneError("Please enter a valid phone number.");
      valid = false;
    } else {
      setPhoneError("");
    }

    if (!valid) return;

    setStatus("sending");
    setErrorMsg("");

    const result = await submitInquiry({
      name,
      email,
      phone,
      source: "get-quote-modal",
    });

    if (result.ok) {
      setStatus("success");
      if (result.whatsappUrl) {
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      }
      // Clear fields but keep the modal open briefly so the user sees confirmation.
      setName("");
      setEmail("");
      setPhone("");
      window.setTimeout(() => {
        setStatus("idle");
        onClose();
      }, 2200);
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong. Please try again.");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="w-full relative max-w-5xl overflow-hidden flex flex-col md:flex-row shadow-xl rounded-3xl animate-[fadeIn_0.3s_ease-out]">
        {/* Top gradient overlay on left panel */}
        <div className="w-full h-full z-[2] absolute bg-gradient-to-t from-transparent to-black pointer-events-none md:w-1/2" />

        {/* Vertical glass stripes — exactly like reference */}
        <div className="flex absolute z-[2] overflow-hidden backdrop-blur-2xl pointer-events-none md:w-1/2">
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
          <div className="h-[40rem] z-[2] w-[4rem] bg-gradient-to-r from-[#ffffff00] via-[#000000] via-[69%] to-[#ffffff30] opacity-30 overflow-hidden" />
        </div>

        {/* Gold blob — bottom left */}
        <div className="w-[15rem] h-[15rem] bg-gold absolute z-[1] rounded-full bottom-0 pointer-events-none" />
        <div className="w-[8rem] h-[5rem] bg-gold-light absolute z-[1] rounded-full bottom-0 pointer-events-none" />

        {/* Left panel — branding */}
        <div className="bg-black text-white p-8 md:p-12 md:w-1/2 relative rounded-bl-3xl overflow-hidden">
          <div className="relative z-[10]">
            <Logo size={64} className="mb-6" />
            <h2 className="text-2xl md:text-3xl font-heading leading-tight tracking-tight">
              Let's bring your
              <br />
              <span className="text-gold">vision to life.</span>
            </h2>
            <p className="mt-4 text-stone text-sm leading-relaxed">
              Tell us about your project and our team will reach out within 24 hours.
            </p>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="p-8 md:p-12 md:w-1/2 flex flex-col bg-cream-dark z-[99] text-charcoal relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-graphite hover:text-ink transition-colors rounded-lg hover:bg-sand/50"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-start mb-8">
            <div className="text-gold mb-4">
              <Logo size={40} />
            </div>
            <h3 className="text-3xl font-heading text-ink tracking-tight mb-2">
              Get a Quote
            </h3>
            <p className="text-graphite text-sm">
              Fill in your details and we'll get back to you.
            </p>
          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit}
            noValidate
          >
            <div>
              <label
                htmlFor="quote-name"
                className="block text-sm mb-2 text-charcoal"
              >
                Your Name
              </label>
              <input
                type="text"
                id="quote-name"
                placeholder="Full name"
                className={`text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-1 bg-white text-ink focus:ring-gold ${
                  nameError ? "border-red-500" : "border-sand"
                }`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {nameError && (
                <p className="text-red-500 text-xs mt-1">{nameError}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-email"
                className="block text-sm mb-2 text-charcoal"
              >
                Email Address
              </label>
              <input
                type="email"
                id="quote-email"
                placeholder="you@company.com"
                className={`text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-1 bg-white text-ink focus:ring-gold ${
                  emailError ? "border-red-500" : "border-sand"
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {emailError && (
                <p className="text-red-500 text-xs mt-1">{emailError}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-phone"
                className="block text-sm mb-2 text-charcoal"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="quote-phone"
                placeholder="+91 98765 43210"
                className={`text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-1 bg-white text-ink focus:ring-gold ${
                  phoneError ? "border-red-500" : "border-sand"
                }`}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {phoneError && (
                <p className="text-red-500 text-xs mt-1">{phoneError}</p>
              )}
            </div>

            {status === "success" && (
              <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-xs text-green-800">
                <Check size={16} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Sent! We'll be in touch within 24h.</div>
                  <div className="text-green-700 mt-0.5">WhatsApp opened in a new tab to continue the conversation.</div>
                </div>
              </div>
            )}
            {status === "error" && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Could not send.</div>
                  <div className="text-red-700 mt-0.5">{errorMsg}</div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-gold hover:bg-gold-dark text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending…" : "Send Inquiry"}
            </button>

            <div className="text-center text-graphite text-sm">
              Or call us directly:{" "}
              <a
                href="tel:+918894155674"
                className="text-ink font-medium underline"
              >
                +91 88941 55674
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
