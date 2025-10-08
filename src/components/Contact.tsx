import { Button } from "@/components/ui/button";

export const Contact = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              CONTACT
            </h2>
            <p className="text-muted-foreground mb-8">
              Available for new projects and collaborations.
            </p>
          </div>
          
          <div className="space-y-6">
            <div>
              <p className="text-xs text-muted-foreground mb-1">EMAIL</p>
              <a 
                href="mailto:contact@example.com" 
                className="text-lg hover:text-muted-foreground transition-colors"
              >
                contact@example.com
              </a>
            </div>
            
            <div>
              <p className="text-xs text-muted-foreground mb-2">SOCIAL</p>
              <div className="flex gap-4">
                <Button variant="outline" size="sm" className="border-2">
                  INSTAGRAM
                </Button>
                <Button variant="outline" size="sm" className="border-2">
                  VIMEO
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t-2 border-border">
          <p className="text-xs text-muted-foreground">
            © 2024 PORTFOLIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </section>
  );
};
