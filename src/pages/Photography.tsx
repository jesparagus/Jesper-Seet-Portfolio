import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Contact } from "@/components/Contact";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Photo {
  id: number;
  title: string;
  year: string;
}

const photos: Photo[] = [
  { id: 1, title: "Urban Landscapes 01", year: "2024" },
  { id: 2, title: "Portrait Series 01", year: "2023" },
  { id: 3, title: "Abstract Forms 01", year: "2023" },
  { id: 4, title: "Urban Landscapes 02", year: "2024" },
  { id: 5, title: "Portrait Series 02", year: "2023" },
  { id: 6, title: "Abstract Forms 02", year: "2023" },
  { id: 7, title: "Urban Landscapes 03", year: "2024" },
  { id: 8, title: "Portrait Series 03", year: "2023" },
  { id: 9, title: "Abstract Forms 03", year: "2023" },
  { id: 10, title: "Urban Landscapes 04", year: "2024" },
  { id: 11, title: "Portrait Series 04", year: "2023" },
  { id: 12, title: "Abstract Forms 04", year: "2023" },
];

const Photography = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <div className="min-h-screen pt-20">
      <Navigation />
      
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              PHOTOGRAPHY
            </h1>
            <p className="text-sm text-muted-foreground">
              STILL IMAGE WORKS / CLICK TO EXPAND
            </p>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="break-inside-avoid cursor-pointer border-2 border-border transition-all hover:border-primary"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div 
                  className="aspect-[3/4] bg-muted flex items-center justify-center"
                  style={{
                    aspectRatio: photo.id % 3 === 0 ? '4/3' : photo.id % 2 === 0 ? '1/1' : '3/4'
                  }}
                >
                  <span className="text-xs text-muted-foreground">PHOTO {photo.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl">
          {selectedPhoto && (
            <div className="space-y-4">
              <div className="aspect-video bg-muted border-2 border-border flex items-center justify-center">
                <span className="text-sm text-muted-foreground">PHOTO {selectedPhoto.id}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">{selectedPhoto.title}</h3>
                <p className="text-sm text-muted-foreground">{selectedPhoto.year}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Photography;
