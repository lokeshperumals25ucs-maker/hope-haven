import { ArrowLeft, Calendar, MapPin, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import independenceDay from "@/assets/independence-day.jpg";
import fieldTrip from "@/assets/field-trip.jpg";
import playground from "@/assets/playground.jpg";

const ChildrensDayEvent = () => {
  const eventImages = [
    {
      src: independenceDay,
      alt: "குழந்தைகள் தினம் கொண்டாட்டம்",
      caption: "குழந்தைகள் தின விழா",
    },
    {
      src: fieldTrip,
      alt: "குழந்தைகள் நிகழ்ச்சி",
      caption: "கலை நிகழ்ச்சிகள்",
    },
    {
      src: playground,
      alt: "விளையாட்டு நிகழ்வுகள்",
      caption: "விளையாட்டு போட்டிகள்",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 gradient-hero">
        <div className="absolute top-10 left-10 text-primary-foreground/20 animate-float">
          <Star className="w-16 h-16 fill-current" />
        </div>
        <div className="absolute bottom-10 right-10 text-primary-foreground/20 animate-float animation-delay-200">
          <Heart className="w-12 h-12 fill-current" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">நவம்பர் 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            குழந்தைகள் தினம் கொண்டாட்டம்
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            ஜவஹர்லால் நேரு பிறந்த தினம் குழந்தைகள் தினமாக கொண்டாடப்பட்டது
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Event Details */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                <Calendar className="w-4 h-4" />
                <span>நவம்பர் 14, 2024</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary">
                <MapPin className="w-4 h-4" />
                <span>Helping Hearts ஆசிரமம்</span>
              </div>
            </div>

            <div className="prose prose-lg mx-auto text-center">
              <p className="text-muted-foreground text-lg leading-relaxed">
                குழந்தைகள் தினம் எங்கள் ஆசிரமத்தில் மிகவும் சிறப்பான நாள். 
                இந்த நாளில் குழந்தைகள் பல்வேறு நிகழ்ச்சிகளில் பங்கேற்றனர். 
                கலை நிகழ்ச்சிகள், விளையாட்டு போட்டிகள், பரிசு வழங்கல் என 
                பல நிகழ்வுகள் நடைபெற்றன. குழந்தைகள் மகிழ்ச்சியுடன் கொண்டாடினர்.
              </p>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              நிகழ்வு <span className="text-gradient">புகைப்படங்கள்</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-primary/30 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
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

          {/* Highlights */}
          <div className="max-w-4xl mx-auto mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              நிகழ்வின் <span className="text-gradient">சிறப்பம்சங்கள்</span>
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "கலை நிகழ்ச்சிகள்", desc: "குழந்தைகள் நடனம், பாடல், நாடகம் போன்ற கலை நிகழ்ச்சிகளில் பங்கேற்றனர்" },
                { title: "விளையாட்டு போட்டிகள்", desc: "பல்வேறு விளையாட்டு போட்டிகள் நடத்தப்பட்டன" },
                { title: "பரிசு வழங்கல்", desc: "அனைத்து குழந்தைகளுக்கும் பரிசுகள் வழங்கப்பட்டன" },
                { title: "சிறப்பு உணவு", desc: "குழந்தைகளுக்கு பிடித்த உணவுகள் தயாரிக்கப்பட்டன" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-card rounded-2xl border border-border hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full gradient-hope flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-secondary-foreground" />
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

      {/* Footer CTA */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-4">
            இது போன்ற நிகழ்வுகளில் பங்கேற்க விரும்புகிறீர்களா?
          </p>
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

export default ChildrensDayEvent;
