import { ArrowLeft, Calendar, MapPin, Heart, Star, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import pongalCelebration from "@/assets/pongal-celebration.jpg";
import pongalCooking from "@/assets/pongal-cooking.jpg";
import pongalEvent from "@/assets/pongal-event.jpg";

const PongalEvent = () => {
  const eventImages = [
    {
      src: pongalCelebration,
      alt: "பொங்கல் கொண்டாட்டம்",
      caption: "பொங்கல் பண்டிகை விழா",
    },
    {
      src: pongalCooking,
      alt: "பொங்கல் சமைத்தல்",
      caption: "பாரம்பரிய பொங்கல் சமைத்தல்",
    },
    {
      src: pongalEvent,
      alt: "பொங்கல் நிகழ்வு",
      caption: "கலாச்சார நிகழ்ச்சிகள்",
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
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-orange-500 via-yellow-500 to-orange-600">
        <div className="absolute top-10 left-10 text-white/20 animate-float">
          <Sun className="w-16 h-16 fill-current" />
        </div>
        <div className="absolute bottom-10 right-10 text-white/20 animate-float animation-delay-200">
          <Star className="w-12 h-12 fill-current" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">ஜனவரி 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            பொங்கல் திருவிழா கொண்டாட்டம்
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            தமிழர்களின் அறுவடை திருநாள் ஆசிரமத்தில் சிறப்பாக கொண்டாடப்பட்டது
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Event Details */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600">
                <Calendar className="w-4 h-4" />
                <span>ஜனவரி 14-17, 2024</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-600">
                <MapPin className="w-4 h-4" />
                <span>Helping Hearts ஆசிரமம்</span>
              </div>
            </div>

            <div className="prose prose-lg mx-auto text-center">
              <p className="text-muted-foreground text-lg leading-relaxed">
                பொங்கல் திருநாள் தமிழர்களின் மிக முக்கியமான பண்டிகை. 
                எங்கள் ஆசிரமத்தில் இந்த திருநாளை மிகவும் சிறப்பாக கொண்டாடினோம். 
                குழந்தைகள் பாரம்பரிய உடையணிந்து, பொங்கல் சமைத்து, 
                கலாச்சார நிகழ்ச்சிகளில் பங்கேற்றனர். இது அவர்களுக்கு 
                மறக்க முடியாத அனுபவமாக அமைந்தது.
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
                  className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-orange-500/30 transition-all duration-300"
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
                { title: "பொங்கல் சமைத்தல்", desc: "குழந்தைகள் பாரம்பரிய முறையில் பொங்கல் சமைத்தனர்" },
                { title: "கோலம் போடுதல்", desc: "வண்ணமயமான கோலங்கள் போடப்பட்டன" },
                { title: "கலாச்சார நிகழ்ச்சிகள்", desc: "பாரம்பரிய நடனம், பாடல்கள் நிகழ்த்தப்பட்டன" },
                { title: "மாட்டு பொங்கல்", desc: "மாடுகளை அலங்கரித்து வணங்கினர்" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-card rounded-2xl border border-border hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center flex-shrink-0">
                      <Sun className="w-5 h-5 text-white" />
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

          {/* Cultural Significance */}
          <div className="max-w-4xl mx-auto mt-16 p-8 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-3xl border border-orange-200/30">
            <h2 className="text-2xl font-bold text-center text-foreground mb-6">
              பொங்கல் <span className="text-gradient">முக்கியத்துவம்</span>
            </h2>
            <p className="text-muted-foreground text-center leading-relaxed">
              பொங்கல் என்பது வளமான அறுவடைக்கு நன்றி செலுத்தும் திருநாள். 
              இது குழந்தைகளுக்கு நமது கலாச்சாரம் மற்றும் பாரம்பரியத்தை 
              கற்றுக்கொடுக்கும் சிறந்த வாய்ப்பாக அமைகிறது. 
              ஆசிரமத்தில் இந்த பண்டிகையை கொண்டாடுவது குழந்தைகளுக்கு 
              குடும்ப உணர்வை வழங்குகிறது.
            </p>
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
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white">
              <Heart className="w-5 h-5 mr-2" />
              தன்னார்வலராக சேருங்கள்
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PongalEvent;
