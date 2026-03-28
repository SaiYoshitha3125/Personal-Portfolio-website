import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
  { id: 1, name: "Neon Flux", category: "Web App", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" },
  { id: 2, name: "Aethel", category: "E-Commerce", image: "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" },
  { id: 3, name: "Obsidian", category: "Dashboard", image: "https://images.unsplash.com/photo-1635830625698-3b9bd74671ca?auto=format&fit=crop&q=80&w=2000" },
  { id: 4, name: "Chronos", category: "Mobile App", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=2000" }
];

const Projects = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} id="projects" className="relative h-[400vh] bg-dark">
      
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        <div className="absolute top-24 left-8 flex gap-4 uppercase text-sm tracking-[0.2em] opacity-50 z-10">
          <span>03</span>
          <span className="w-8 h-[1px] bg-light mt-2.5"></span>
          <span>Selected Works</span>
        </div>

        <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-[10vw]">
          {projects.map((project) => (
            <div key={project.id} className="group relative h-[60vh] w-[70vw] md:w-[45vw] flex-shrink-0 overflow-hidden bg-black">
              <motion.img 
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src={project.image} 
                alt={project.name}
                className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-xl font-mono text-accent mb-2 uppercase tracking-widest">{project.category}</p>
                <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display uppercase tracking-tighter text-white">{project.name}</h3>
              </div>
            </div>
          ))}
        </motion.div>
        
      </div>

    </section>
  );
};

export default Projects;
