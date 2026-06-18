import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <div className="contact-left">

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
            <FaGithub />
            <FaLinkedin />
          </div>

        </div>

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message 🚀
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;