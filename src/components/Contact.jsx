
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch(
        "https://formspree.io/f/xzegavbw",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("Failed to send message. Try again.");
      }
    } catch (error) {
      setStatus("Network error. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#111019] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's work <span className="text-purple-400">Together</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-5 leading-8">
            Have a project, collaboration or opportunity
            in mind? Feel free to reach out.
            I'd love to hear from you.
          </p>
        </div>

        <div className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-6">

          <a
            href="mailto:abdulsalamabdulganiu09090@gmail.com"
            className="bg-[#1b1925] border border-white/10 p-7 rounded-2xl hover:border-purple-500 transition"
          >
            <span className="text-3xl">✉️</span>
            <h3 className="text-white font-semibold mt-4 mb-2">
              Email Me
            </h3>
            <p className="text-gray-400">Send me an email</p>
          </a>

          <a
            href="https://github.com/abdulsalam-hat/"
            target="_blank"
            rel="noreferrer"
            className="bg-[#1b1925] border border-white/10 p-7 rounded-2xl hover:border-purple-500 transition"
          >
            <span className="text-3xl">💻</span>
            <h3 className="text-white font-semibold mt-4 mb-2">
              Github
            </h3>
            <p className="text-gray-400 text-sm">
              Explore my code
            </p>
          </a>

        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto mt-12 space-y-6"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-[#1b1925] border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-[#1b1925] border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full bg-[#1b1925] border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500"
          />

          <button
            type="submit"
            disabled={status === "Sending..."}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl transition disabled:opacity-50"
          >
            {status === "Sending..." ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="text-center text-purple-400">
              {status}
            </p>
          )}

        </form>

      </div>
    </section>
  );
}
