import { motion } from "framer-motion";

function About() {
  return (
    <section>
      
      <section id="about" className="about">

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
  >About Me</motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
    viewport={{ once: true }}
  >
    I'm <strong>Shahithyan V</strong>, an Electronics and Communication
    Engineering student with a strong passion for Full Stack Web Development.
    I enjoy building modern, responsive, and user-friendly web applications
    that solve real-world problems.
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    viewport={{ once: true }}
  >
    My journey started with HTML, CSS, and JavaScript, and later expanded
    into React.js, Node.js, Express.js, and MySQL. I have developed multiple
    projects including a Hospital Management System, Credit Sure Capital
    Website, ShopSphere E-Commerce Platform.
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.3 }}
    viewport={{ once: true }}
  >
    I love transforming ideas into functional applications and continuously
    learning new technologies. My goal is to become a skilled Full Stack
    Developer capable of building scalable web applications and innovative
    software solutions.
  </motion.p>

  <div className="about-stats">

    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <h3>5+</h3>
      <p>Projects Completed</p>
    </motion.div>

    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <h3>4+</h3>
      <p>Technologies</p>
    </motion.div>

    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      viewport={{ once: true }}
    >
      <h3>2026</h3>
      <p>Graduation Year</p>
    </motion.div>

    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      viewport={{ once: true }}
    >
      <h3>100%</h3>
      <p>Passion for Coding</p>
    </motion.div>

  </div>

</section>
    </section>
    
  );
}

export default About;