import hosImg from "./assets/hos.jpeg";
import ecomImg from "./assets/ecom.png";
function Projects() {

  const projects = [

    {
      title: "Hospital Management System",
      image: hosImg,
      desc: "Hospital website with patient management and Google Sheets integration.",
       link: "https://nrsljspecialityhospitals.com/"
    },

    {
      title: "Credit Sure Capital",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600",
      desc: "Finance company website with online payment integration."
    },

    {
      title: "ShopSphere E-Commerce",
      image:ecomImg,
      desc: "Full stack e-commerce platform using React, Node.js and MySQL."
    },

    {
      title: "RFID Door Lock System",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
      desc: "RFID-based smart access control system."
    },

    {
      title: "Vehicle Number Plate Detection",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
      desc: "ESP32-CAM based number plate detection using OCR."
    }

  ];

  return (
    <section id="projects" className="projects">

      <h2>Featured Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <a href={project.link}target="_blank"rel="noopener noreferrer">
              
              
              <button className="project-btn" onClick={() => window.open(project.link, "_blank")}>
                    View Project
               </button>
</a>


            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;