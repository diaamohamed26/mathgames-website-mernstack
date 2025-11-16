import React from "react";
import { motion } from "framer-motion";
import diaaImg from "../assets/photos/about/diaa.jpg";
import saraImg from "../assets/photos/about/sara.jpg";
import aliImg from "../assets/photos/about/ali.jpg";

// Team member images from assets/photos/about/
const teamMembers = [
  { name: "Diaa Mohamed", role: "Founder & Developer", img: diaaImg },
  { name: "Sara Ahmed", role: "Math Content Creator", img: saraImg },
  { name: "Ali Hassan", role: "UI/UX Designer", img: aliImg },
];

// Features or highlights of your website
const features = [
  { title: "Interactive Games", desc: "Learn math through fun and engaging challenges." },
  { title: "Track Progress", desc: "Monitor your scores and achievements over time." },
  { title: "Compete & Learn", desc: "Challenge friends and grow your skills together." },
];

const About = () => {
  return (
    <section className="py-16 px-6 md:px-12 my-10 bg-gradient-to-b from-white to-[#e6f9fc] min-h-screen">
      
      {/* Hero Section */}
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About <span className="text-[#f7cd18]">Us</span>
      </motion.h2>

      {/* Mission & Vision Section */}
      <motion.div
        className="max-w-3xl mx-auto text-center mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-semibold mb-4 text-[#04aad2]">Our Mission & Vision</h3>
        <p className="text-gray-700 mb-2">
          Our mission is to make learning math interactive and fun for students of all ages.
        </p>
        <p className="text-gray-700">
          Our vision is to empower learners with confidence and skills to excel in mathematics.
        </p>
      </motion.div>

      {/* Features Section */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="p-6 shadow-lg rounded-lg bg-white text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Team Section */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl font-semibold mb-8 text-[#04aad2]">Meet Our Team</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="p-6 shadow-lg rounded-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full mb-4"
              />
              <h4 className="text-xl font-bold">{member.name}</h4>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
