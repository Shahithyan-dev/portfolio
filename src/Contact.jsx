import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    
    // Format the WhatsApp message
    const whatsappMessage = `Hello Shahithyan, I am ${name} (${email}).%0A%0A${message}`;
    const whatsappUrl = `https://wa.me/916374235151?text=${whatsappMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };
  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <motion.div 
          className="contact-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >

          <h2>Let's Work Together 🚀</h2>

          <p>
            I'm always interested in web development projects,
            internships, freelance opportunities, and collaborations.
            Feel free to reach out.
          </p>

          <div className="contact-info">
            <div>
              <FaPhone />
              <span>+91 63742 35151</span>
            </div>

            <div>
              <FaEnvelope />
              <span>venkatshahi2489@gmail.com</span>
            </div>

            <div>
              <FaMapMarkerAlt />
              <span>Tamil Nadu, India</span>
            </div>
          </div>

          <div className="social-icons">
            <a href="https://github.com/Shahithyan-dev" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/shahithyan-v-80809027b" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
              
            
            <FaLinkedin />
            </a>
          </div>

        </motion.div>

        <motion.div 
          className="contact-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              rows="5"
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message 🚀
            </button>

          </form>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;