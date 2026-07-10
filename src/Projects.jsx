import hosImg from "./assets/hos.jpeg";
import ecomImg from "./assets/ecom.png";
import { motion } from "framer-motion";

function Projects() {

  const projects = [

    {
      title: "M.A.M. School of Engineering",
      image: "mam.png",
      desc: "College website built with React and Next.js.",
      link: "https://mam-college.vercel.app/"
    },

    {
      title: "Hospital Management System",
      image: "hospital.png",
      desc: "Hospital website with patient management and Google Sheets integration.",
      link: "https://nrsljspecialityhospitals.com/"
    },

    {
      title: "Hotel Room Booking",
      image: "hotel.png",
      desc: "A comprehensive hotel room booking platform.",
      link: "https://hotelroombooking-83ai.vercel.app/"
    },

    {
      title: "ShopSphere E-Commerce",
      image: "e-comm.png",
      desc: "Full stack e-commerce platform using React, Node.js and MySQL.",
      link: "https://shop-sphere-lemon.vercel.app/"
    },

    {
      title: "Onivewoods",
      image: "woods.png",
      desc: "Onivewoods web application.",
      link: "https://onivewoods.vercel.app/"
    },

    {
      title: "Credit Sure Capital",
      image: "credit.png",
      desc: "Finance company website with online payment integration.",
      link:"https://creditsurecapital.com/ "
    },

    // {
    //   title: "RFID Door Lock System",
    //   image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    //   desc: "RFID-based smart access control system."
    // },

    // {
    //   title: "Vehicle Number Plate Detection",
    //   image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
    //   desc: "ESP32-CAM based number plate detection using OCR."
    // }

  ];

  return (
    <section id="projects" className="projects">

      <h2>Featured Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <motion.div 
            className="project-card" 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <button className="project-btn">
                        View Project
                  </button>
                </a>
              )}


            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Projects;