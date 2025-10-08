import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectDetail } from "@/components/ProjectDetail";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
}

const Index = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      <section className="py-24 px-4 border-b-2 border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              PROJECTS
            </h2>
            <p className="text-sm text-muted-foreground">
              CLICK TO VIEW PROJECT DETAILS
            </p>
          </div>
          <ProjectGallery onProjectSelect={setSelectedProject} />
        </div>
      </section>

      <About />
      <Contact />

      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
};

export default Index;
