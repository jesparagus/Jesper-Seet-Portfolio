import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Contact } from "@/components/Contact";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
}

const cinematographyProjects: Project[] = [
  { id: 1, title: "Motion Studies", category: "Cinematography", year: "2024" },
  { id: 2, title: "Documentary Work", category: "Cinematography", year: "2023" },
  { id: 3, title: "Narrative Shorts", category: "Cinematography", year: "2022" },
  { id: 4, title: "Commercial Reels", category: "Cinematography", year: "2024" },
  { id: 5, title: "Music Videos", category: "Cinematography", year: "2023" },
  { id: 6, title: "Experimental Films", category: "Cinematography", year: "2022" },
  { id: 7, title: "Brand Stories", category: "Cinematography", year: "2024" },
  { id: 8, title: "Event Coverage", category: "Cinematography", year: "2023" },
  { id: 9, title: "Fashion Films", category: "Cinematography", year: "2022" },
];

const Cinematography = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen pt-20">
      <Navigation />
      
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              CINEMATOGRAPHY
            </h1>
            <p className="text-sm text-muted-foreground">
              MOTION PICTURE WORKS / CLICK TO VIEW DETAILS
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cinematographyProjects.map((project) => (
              <Card 
                key={project.id}
                className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader>
                  <div className="aspect-video bg-muted mb-4 border-2 border-border flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">PROJECT {project.id}</span>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription>
                    {project.category} · {project.year}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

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

export default Cinematography;
