import { ArrowLeft, Calendar, MapPin, Heart, Star, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import annualDay from "@/assets/annual-day.jpg";
import ashramBuilding from "@/assets/ashram-building.jpg";
import playground from "@/assets/playground.jpg";

const AnnualDayEvent = () => {
  const eventImages = [
    { src: annualDay, alt: "ஆண்டு விழா மேடை நிகழ்ச்சி", caption: "கலை நிகழ்ச்சிகள்" },
    { src: ashramBuilding, alt: "ஆசிரம அலங்காரம்", caption: "விழா அலங்காரம்" },
    { src: playground, alt: "குழந்தைகள் நிகழ்ச்சி", caption: "குழு நிகழ்ச்சிகள்" },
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

      <section className="relative py-16 md:py-24 bg-gradient-to-br from-purple-500 via-pink-400 to-orange-400">
        <div className="absolute top-10 left-10 text-white/20 animate-float">
          <Music className="w-16 h-16" />
        </div>
        <div className="absolute bottom-10 right-10 text-white/20 animate-float animation-delay-200">
          <Star className="w-12 h-12 fill-current" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">மார்ச் 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ஆண்டு விழா கொண்டாட்டம்
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            ஆசிரமத்தின் ஆண்டு விழா கலை நிகழ்ச்சிகளுடன் சிறப்பாக நடைபெற்றது
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-600">
                <Calendar className="w-4 h-4" />
                <span>மார்ச் 15, 2025</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-600">
                <MapPin className="w-4 h-4" />
                <span>Helping Hearts ஆசிரமம்</span>
              </div>
            </div>
            <div className="prose prose-lg mx-auto text-center">
              <p className="text-muted-foreground text-lg leading-relaxed">
                ஆசிரமத்தின் ஆண்டு விழா மிகவும் சிறப்பாக நடைபெற்றது.
                குழந்தைகள் நடனம், பாடல், நாடகம் மற்றும் பல கலை நிகழ்ச்சிகளில்
                பங்கேற்று அனைவரையும் மகிழ்வித்தனர். விருந்தினர்கள் குழந்தைகளின்
                திறமையை பாராட்டி பரிசுகள் வழங்கினர்.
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
                { title: "நடன நிகழ்ச்சி", desc: "குழந்தைகள் பாரம்பரிய மற்றும் நவீன நடனங்களை அழகாக நிகழ்த்தினர்" },
                { title: "பாடல் போட்டி", desc: "குழந்தைகள் தமிழ் பாடல்களை இனிமையாக பாடினர்" },
                { title: "நாடகம்", desc: "சமூக விழிப்புணர்வு நாடகங்கள் நடத்தப்பட்டன" },
                { title: "பரிசு வழங்கல்", desc: "சிறந்த நிகழ்ச்சிகளுக்கு பரிசுகளும் சான்றிதழ்களும் வழங்கப்பட்டன" },
              ].map((item, index) => (
                <div key={index} className="p-6 bg-card rounded-2xl border border-border hover:shadow-card transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Music className="w-5 h-5 text-white" />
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

export default AnnualDayEvent;
