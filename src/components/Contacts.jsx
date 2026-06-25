import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  });

  const socials = [
    { name: 'GitHub', link: 'https://github.com/adeshbansod2' },
    { name: 'LinkedIn', link: 'https://www.linkedin.com/in/adeshbansod/' },
    { name: 'Twitter / X', link: 'https://x.com/adeshbansod2' },
    { name: 'Instagram', link: 'https://www.instagram.com/aadi2tech/' },
  ];

  const inputClass =
    theme === 'dark'
      ? 'bg-white/10 border border-white/10 text-white placeholder:text-white/40'
      : 'bg-white/80 border-2 border-black/20 text-black placeholder:text-black/40';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { name, email, projectType, message } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      alert('Please enter your name.');
      return false;
    }

    if (!email.trim()) {
      alert('Please enter your email.');
      return false;
    }

    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return false;
    }

    if (!projectType.trim()) {
      alert('Please enter project type.');
      return false;
    }

    if (!message.trim()) {
      alert('Please enter your message.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await fetch('https://formspree.io/f/xbdenayn', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Message sent successfully!');

        setFormData({
          name: '',
          email: '',
          projectType: '',
          budget: '',
          message: '',
        });
      } else {
        alert('Failed to send message.');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="min-h-screen py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-14">
          <div
            className={`inline-block px-4 py-1 rounded-full text-sm mb-6 ${
              theme === 'dark'
                ? 'bg-black/30 border border-white/10'
                : 'bg-white/30 border border-black/10'
            }`}
          >
            Contact
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Let’s build{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              something
            </span>
            .
          </h2>
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-6">
          {/* Left Block */}
          <div
            className={`rounded-[28px] p-6 backdrop-blur-sm min-h-[500px] flex flex-col justify-between ${
              theme === 'dark'
                ? 'bg-white/5 border border-white/10'
                : 'bg-white/40 border border-black/10'
            }`}
          >
            <div className="space-y-6">
              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-blue-500/20">
                  <FiMail />
                </div>

                <div>
                  <p className="text-sm opacity-60">Email</p>
                  <a
                    href="mailto:adeshbansod2@gmail.com?subject=Portfolio Inquiry"
                    className="font-semibold hover:text-blue-500 transition-colors cursor-pointer"
                  >
                    adeshbansod2@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-blue-500/20">
                  <FiPhone />
                </div>
                <div>
                  <p className="text-sm opacity-60">Phone</p>
                  <a
                    href="tel:+919021114656"
                    className="font-semibold hover:text-blue-500"
                  >
                    +91 9021114656
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-blue-500/20">
                  <FiMapPin />
                </div>
                <div>
                  <p className="text-sm opacity-60">Location</p>
                  <p className="font-semibold">Pune, MH, IN</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <div className="h-px bg-white/10 mb-6"></div>

              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 hover:text-blue-500 hover:border-blue-500/40 hover:scale-105 ${
                      theme === 'dark'
                        ? 'bg-white/5 border border-white/10 text-white'
                        : 'bg-white/50 border border-black/10 text-black'
                    }`}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div
            className={`rounded-[28px] p-6 backdrop-blur-sm ${
              theme === 'dark'
                ? 'bg-white/5 border border-white/10'
                : 'bg-white/40 border border-black/10'
            }`}
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className={`w-full px-4 py-3 rounded-2xl outline-none ${inputClass}`}
                />

                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className={`w-full px-4 py-3 rounded-2xl outline-none ${inputClass}`}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  placeholder="Project Type"
                  className={`w-full px-4 py-3 rounded-2xl outline-none ${inputClass}`}
                />

                <input
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="Budget (Optional)"
                  className={`w-full px-4 py-3 rounded-2xl outline-none ${inputClass}`}
                />
              </div>

              <textarea
                rows="9"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`w-full px-4 py-3 rounded-2xl outline-none resize-none ${inputClass}`}
              />

              <button
                type="submit"
                className="px-7 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-105 transition-all duration-300"
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
