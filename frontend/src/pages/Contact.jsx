import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);
      setFeedback(res.data.message);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setFeedback(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 px-6 md:px-12 my-10 bg-gradient-to-b from-white to-[#e6f9fc] min-h-screen">
      {/* Title */}
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Contact <span className="text-[#f7cd18]">Us</span>
      </motion.h2>

      {/* Contact Info Section */}
      <motion.div
        className="max-w-3xl mx-auto text-center mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-semibold mb-4 text-[#04aad2]">
          We’d Love to Hear from You!
        </h3>
        <p className="text-gray-700 mb-2">
          Have questions, feedback, or suggestions? Feel free to reach out.
        </p>
        <p className="text-gray-700">
          Fill out the form below and our team will get back to you as soon as possible.
        </p>
      </motion.div>

      {/* Contact Form Section */}
      <motion.div
        className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04aad2] outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04aad2] outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04aad2] outline-none h-32 resize-none"
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[#04aad2] text-white p-3 rounded-lg font-semibold hover:bg-[#0395b8] transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </form>

        {feedback && (
          <motion.p
            className={`mt-4 text-center font-medium ${
              feedback.includes("success") ? "text-green-600" : "text-red-500"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {feedback}
          </motion.p>
        )}
      </motion.div>

      {/* Optional: Contact Info Cards (Address / Email / Phone) */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {[
          { title: "Email", desc: "support@mathgames.com" },
          { title: "Phone", desc: "+1 234 567 890" },
          { title: "Address", desc: "Cairo, Egypt" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="bg-white p-6 rounded-xl shadow-md text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-semibold text-[#04aad2] mb-2">{item.title}</h4>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Contact;
