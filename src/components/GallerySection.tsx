import { useState } from "react";
import { Camera, X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

import ashramBuilding from "@/assets/ashram-building.jpg";
import ashramNight from "@/assets/ashram-night.jpg";
import independenceDay from "@/assets/independence-day.jpg";
import meeting from "@/assets/meeting.jpg";
import fieldTrip from "@/assets/field-trip.jpg";
import pongalCooking from "@/assets/pongal-cooking.jpg";
import pongalCelebration from "@/assets/pongal-celebration.jpg";
import pongalEvent from "@/assets/pongal-event.jpg";
import playground from "@/assets/playground.jpg";
import blackThunderTrip from "@/assets/black-thunder-trip.jpg";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { t } = useLanguage();

  const galleryImages = [
    { url: ashramBuilding, titleKey: "gallery.ashramBuilding", descKey: "gallery.ashramBuilding.desc" },
    { url: ashramNight, titleKey: "gallery.nightView", descKey: "gallery.nightView.desc" },
    { url: independenceDay, titleKey: "gallery.independenceDay", descKey: "gallery.independenceDay.desc" },
    { url: meeting, titleKey: "gallery.meeting", descKey: "gallery.meeting.desc" },
    { url: fieldTrip, titleKey: "gallery.fieldTrip", descKey: "gallery.fieldTrip.desc" },
    { url: pongalCooking, titleKey: "gallery.pongalCooking", descKey: "gallery.pongalCooking.desc" },
    { url: pongalCelebration, titleKey: "gallery.pongalCelebration", descKey: "gallery.pongalCelebration.desc" },
    { url: pongalEvent, titleKey: "gallery.pongalEvent", descKey: "gallery.pongalEvent.desc" },
    { url: playground, titleKey: "gallery.playgroundTitle", descKey: "gallery.playgroundTitle.desc" },
    { url: blackThunderTrip, titleKey: "gallery.blackThunder", descKey: "gallery.blackThunder.desc" },
  ];

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  const goToPrevious = () => setSelectedImage((prev) => prev === null ? null : prev === 0 ? galleryImages.length - 1 : prev - 1);
  const goToNext = () => setSelectedImage((prev) => prev === null ? null : prev === galleryImages.length - 1 ? 0 : prev + 1);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Camera className="w-4 h-4" />
            <span className="text-sm font-medium">{t("gallery.badge")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("gallery.title1")} <span className="text-gradient">{t("gallery.title2")}</span>
          </h2>
          <p className="text-muted-foreground text-lg">{t("gallery.subtitle")}</p>
        </div>

        <div className="mb-12 flex justify-center">
          <a
            href="https://helpingheartstrust.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            {t("gallery.devdiscourse")}
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer" onClick={() => openLightbox(index)}>
              <img src={image.url} alt={t(image.titleKey)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-primary-foreground font-semibold">{t(image.titleKey)}</h4>
                  <p className="text-primary-foreground/80 text-sm">{t(image.descKey)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4">
            <button onClick={closeLightbox} className="absolute top-4 right-4 w-12 h-12 rounded-full bg-background/10 text-background flex items-center justify-center hover:bg-background/20 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <button onClick={goToPrevious} className="absolute left-4 w-12 h-12 rounded-full bg-background/10 text-background flex items-center justify-center hover:bg-background/20 transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={goToNext} className="absolute right-4 w-12 h-12 rounded-full bg-background/10 text-background flex items-center justify-center hover:bg-background/20 transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="max-w-4xl w-full">
              <img src={galleryImages[selectedImage].url} alt={t(galleryImages[selectedImage].titleKey)} className="w-full h-auto max-h-[80vh] object-contain rounded-lg" />
              <div className="text-center mt-4">
                <h3 className="text-background text-xl font-semibold">{t(galleryImages[selectedImage].titleKey)}</h3>
                <p className="text-background/70">{t(galleryImages[selectedImage].descKey)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
