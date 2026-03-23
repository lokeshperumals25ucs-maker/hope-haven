import { ArrowLeft, Calendar, MapPin, Heart, Star, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import republicDay from "@/assets/republic-day.jpg";
import independenceDay from "@/assets/independence-day.jpg";
import playground from "@/assets/playground.jpg";

const RepublicDayEvent = () => {
  const eventImages = [
    { src: republicDay, alt: "குடியரசு தின கொண்டாட்டம்", caption: "தேசிய கொடி ஏற்றம்" },
    { src: independenceDay, alt: "தேசிய விழா", caption: "தேசபக்தி நிகழ்ச்சிகள்" },
    { src: playground, alt: "விளையாட்டு போட்டிகள்", caption: "விளையாட்டு நிகழ்வுகள்" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link to="/#news">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              திரும்பு
            </Button>
          </Link>
        </div>
      </header>

      <section className="relative py-16 md:py-24 bg-gradient-to-br from-orange-500 via-white to-green-600">
        <div className="absolute top-10 left-10 text-foreground/20 animate-float">
          <Flag className="w-16 h-16" />
        </div>
        <div className="absolute bottom-10 right-10 text-foreground/20 animate-float animation-delay-200">
          <Star className="w-12 h-12 fill-current" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/20 text-foreground mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">ஜனவரி 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            குடியரசு தின கொண்டாட்டம்
          </h1>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            இந்திய குடியரசு தினம் ஆசிரமத்தில் சிறப்பாக கொண்டாடப்பட்டது
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600">
                <Calendar className="w-4 h-4" />
                <span>ஜனவரி 26, 2025</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600">
                <MapPin className="w-4 h-4" />
                <span>Helping Hearts ஆசிரமம்</span>
              </div>
            </div>
            <div className="prose prose-lg mx-auto text-center">
              <p className="text-muted-foreground text-lg leading-relaxed">
                இந்திய குடியரசு தினத்தை ஆசிரமத்தில் மிகவும் உற்சாகமாக கொண்டாடினோம்.
                குழந்தைகள் தேசிய கொடியை ஏற்றி, தேசபக்தி பாடல்கள் பாடி,
                கலாச்சார நிகழ்ச்சிகளில் பங்கேற்றனர். ஒவ்வொரு குழந்தையும்
                தேசத்தின் மீது பெருமை கொண்டனர்.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              நிகழ்வு <span className="text-gradient">புகைப்படங்கள்</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventImages.map((image, index) => (
                <div key={index} className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-primary/30 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={image.src} alt={image.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-medium">{image.caption}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              நிகழ்வின் <span className="text-gradient">சிறப்பம்சங்கள்</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "கொடி ஏற்றம்", desc: "குழந்தைகள் இந்திய தேசிய கொடியை மிகுந்த மரியாதையுடன் ஏற்றினர்" },
                { title: "தேசபக்தி பாடல்கள்", desc: "குழந்தைகள் தேசபக்தி பாடல்களை ஒன்றாக பாடினர்" },
                { title: "கலை நிகழ்ச்சிகள்", desc: "நடனம் மற்றும் நாடகம் நிகழ்த்தப்பட்டன" },
                { title: "பரிசு வழங்கல்", desc: "சிறந்த நிகழ்ச்சிகளுக்கு பரிசுகள் வழங்கப்பட்டன" },
              ].map((item, index) => (
                <div key={index} className="p-6 bg-card rounded-2xl border border-border hover:shadow-card transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-green-500 flex items-center justify-center flex-shrink-0">
                      <Flag className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-4">இது போன்ற நிகழ்வுகளில் பங்கேற்க விரும்புகிறீர்களா?</p>
          <Link to="/#volunteer">
            <Button size="lg" variant="hero">
              <Heart className="w-5 h-5 mr-2" />
              தன்னார்வலராக சேருங்கள்
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RepublicDayEvent;
