import { Button } from "@/components/ui/button";

interface ProjectDetailProps {
  project: {
    id: number;
    title: string;
    category: string;
    year: string;
  };
  onClose: () => void;
}

export const ProjectDetail = ({ project, onClose }: ProjectDetailProps) => {
  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full border-2 border-border bg-card p-8 md:p-12">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-xs text-muted-foreground mb-2">
              {project.category.toUpperCase()} / {project.year}
            </p>
            <h2 className="text-4xl md:text-6xl font-bold">
              {project.title}
            </h2>
          </div>
          <Button 
            variant="outline" 
            onClick={onClose}
            className="border-2"
          >
            CLOSE
          </Button>
        </div>
        
        <div className="space-y-6">
          <div className="aspect-video bg-muted border-2 border-border flex items-center justify-center">
            <p className="text-muted-foreground text-sm">
              [PROJECT MEDIA]
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold mb-2">DESCRIPTION</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This project explores the intersection of light, form, and motion. 
                Through careful composition and timing, each frame tells a story 
                of its own while contributing to the larger narrative.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold mb-2">DETAILS</h3>
              <div className="space-y-1 text-sm">
                <p className="text-muted-foreground">Camera: Digital Cinema</p>
                <p className="text-muted-foreground">Format: 4K / RAW</p>
                <p className="text-muted-foreground">Duration: Variable</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
