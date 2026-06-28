import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';

function Hero() {
  return (
    <section className="hero" id="hero">

      <div className="hero-content">

        <motion.span 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          🚀 Full Stack Developer
        </motion.span>

        <motion.h1 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          style={{ minHeight: '100px' }}
        >
          <Typewriter
            words={[
              'Building Modern Web Applications',
              'Specializing in React & Node.js',
              'Crafting Beautiful User Experiences',
              'Let\'s build something amazing.'
            ]}
            loop={true}
            cursor
            cursorStyle='|'
            typeSpeed={50}
            deleteSpeed={30}
            delaySpeed={1500}
          />
        </motion.h1>

        <motion.p 
          className="hero-cont"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Hi, I'm <strong>Shahithyan V</strong>, an aspiring Full Stack
          Developer and Electronics & Communication Engineering student.
          I specialize in creating responsive websites, e-commerce platforms,
          business applications, and database-driven solutions that deliver
          seamless user experiences.
        </motion.p>

        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <button>View Projects</button>
          <a href="/resume.pdf" download>
          <button>Download Resume</button>
            </a>
        </motion.div>

        <motion.div 
          className="hero-highlights"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >

          <div className="highlight-card">
            <h3>5+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="highlight-card">
            <h3>4+</h3>
            <p>Technologies Mastered</p>
          </div>

          <div className="highlight-card">
            <h3>100%</h3>
            <p>Passion for Development</p>
          </div>

        </motion.div>

      </div>

    </section>
    
  );
}

export default Hero;