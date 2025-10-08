export const About = () => {
  return (
    <section className="py-24 px-4 border-b-2 border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              ABOUT
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A visual storyteller working across photography and cinematography, 
              focusing on the interplay between light, space, and human experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Based in [LOCATION], available for commissions and collaborations 
              worldwide.
            </p>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-bold mb-3">SERVICES</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>— Commercial Photography</li>
                <li>— Editorial Cinematography</li>
                <li>— Documentary Work</li>
                <li>— Creative Direction</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-bold mb-3">CLIENTS</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>— Studio A</li>
                <li>— Brand B</li>
                <li>— Agency C</li>
                <li>— Publication D</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
