import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import contact, {
  validateContactField,
  validateContactForm,
} from "../constants/contact";

const Contact = () => {
  console.log();
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrors((current) => ({
      ...current,
      [name]: validateContactField(name, value),
    }));
  };
  const sendEmail = async (e) => {
    e.preventDefault();
    const formData = new FormData(form.current);
    const values = Object.fromEntries(formData.entries());
    const validationError = validateContactForm(values);
    if (validationError) {
      setErrors({
        user_name: validateContactField("user_name", values.user_name),
        user_email: validateContactField("user_email", values.user_email),
        subject: validateContactField("subject", values.subject),
        message: validateContactField("message", values.message),
      });
      toast.error(validationError, { position: "top-right", theme: "dark" });
      return;
    }

    // Send trimmed values so leading or trailing spaces don't reach the inbox.
    Object.entries(values).forEach(([name, value]) => {
      form.current.elements[name].value = value.trim();
    });
    try {
      setLoading(true);
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_PUBLIC_KEY,
      );
      setIsSent(true);
      form.current.reset();
      toast.success("Message sent successfully! ✅", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-wrap section-spacing flex flex-col items-center justify-center"
    >
      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-3.5">
        <p className="eyebrow">06 / Get in touch</p>
        <h2 className="section-title mt-4">{contact.title}</h2>
        <p className="text-[#a4a69d] mt-4 text-lg">{contact.cont}</p>
      </div>

      {/* Contact Form */}
      <div className="reveal mt-8 w-full max-w-xl outline-card p-6">
        <h3 className="text-xl font-semibold text-white text-center">
          Send me a message.
        </h3>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-4 flex flex-col space-y-4"
        >
          <input
            type="email"
            name="user_email"
            placeholder="Your email address"
            required
            maxLength={254}
            onChange={handleChange}
            aria-invalid={Boolean(errors.user_email)}
            className="w-full p-2 bg-[#1b1d17] text-white border border-white/10 focus:outline-none focus:border-[#7d9aff]"
          />
          {errors.user_email && <p className="-mt-3 text-xs text-[#C62845]" role="alert">{errors.user_email}</p>}
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            minLength={2}
            maxLength={50}
            pattern="[^0-9]*"
            title="Your name cannot contain numbers."
            onChange={handleChange}
            aria-invalid={Boolean(errors.user_name)}
            className="w-full p-2 bg-[#1b1d17] text-white border border-white/10 focus:outline-none focus:border-[#7d9aff]"
          />
          {errors.user_name && <p className="-mt-3 text-xs text-[#C62845]" role="alert">{errors.user_name}</p>}
          <input
            type="text"
            name="subject"
            placeholder="What's this about?"
            required
            minLength={3}
            maxLength={100}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            className="w-full p-2 bg-[#1b1d17] text-white border border-white/10 focus:outline-none focus:border-[#7d9aff]"
          />
          {errors.subject && <p className="-mt-3 text-xs text-[#C62845]" role="alert">{errors.subject}</p>}
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            rows="4"
            required
            minLength={10}
            maxLength={1000}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            className="w-full p-2 bg-[#1b1d17] text-white border border-white/10 focus:outline-none focus:border-[#7d9aff]"
          />
          {errors.message && <p className="-mt-3 text-xs text-[#C62845]" role="alert">{errors.message}</p>}
          {/* Send Button */}
          <button
            type="submit"
            className="w-full bg-[#7d9aff] py-2 text-[#11120f] font-semibold hover:bg-[#a6baff] transition cursor-pointer active:scale-95"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
