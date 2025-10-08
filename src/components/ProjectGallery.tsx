import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
}

const projects: Project[] = [
  { id: 1, title: "Urban Landscapes", category: "Photography", year: "2024" },
  { id: 2, title: "Motion Studies", category: "Cinematography", year: "2024" },
  { id: 3, title: "Portrait Series", category: "Photography", year: "2023" },
  { id: 4, title: "Documentary Work", category: "Cinematography", year: "2023" },
  { id: 5, title: "Abstract Forms", category: "Photography", year: "2023" },
  { id: 6, title: "Narrative Shorts", category: "Cinematography", year: "2022" },
];

export const ProjectGallery = ({ 
  onProjectSelect 
}: { 
  onProjectSelect: (project: Project) => void;
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card 
          key={project.id}
          className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
          onClick={() => onProjectSelect(project)}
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
  );
};
