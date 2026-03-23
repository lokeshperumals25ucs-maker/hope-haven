import { ArrowLeft, Calendar, MapPin, Heart, Star, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import amusementPark from "@/assets/amusement-park-trip.jpg";
import blackThunder from "@/assets/black-thunder-trip.jpg";
import fieldTrip from "@/assets/field-trip.jpg";

const BlackThunderTrip = () => {
  const eventImages = [
    { src: blackThunder, alt: "பிளாக் தண்டர் பயணம்", caption: "வாட்டர் பார்க் மகிழ்ச்சி" },
    { src: amusementPark, alt: "பொழுதுபோக்கு பூங்கா", caption: "சவாரிகளில் குழந்தைகள்" },
    { src: fieldTrip, alt: "குழு புகைப்படம்", caption: "மறக்க முடியாத பயணம்" },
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

      <section className="relative py-16 md:py-24 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600">
        <div className="absolute top-10 left-10 text-white/20 animate-float">
          <Waves className="w-16 h-16" />
        </div>
        <div className="absolute bottom-10 right-10 text-white/20 animate-float animation-delay-200">
          <Star className="w-12 h-12 fill-current" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">டிசம்பர் 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            பிளாக் தண்டர் பொழுதுபோக்கு பூங்கா பயணம்
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            குழந்தைகள் பிளாக் தண்டர் வாட்டர் பார்க்கில் மறக்க முடியாத நாளை கழித்தனர்
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600">
                <Calendar className="w-4 h-4" />
                <span>டிசம்பர் 15, 2024</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-600">
                <MapPin className="w-4 h-4" />
                <span>பிளாக் தண்டர், மேட்டுப்பாளையம்</span>
              </div>
            </div>
            <div className="prose prose-lg mx-auto text-center">
              <p className="text-muted-foreground text-lg leading-relaxed">
                குழந்தைகளுக்கு மகிழ்ச்சியான அனுபவத்தை வழங்க, பிளாக் தண்டர் 
                வாட்டர் தீம் பார்க்கிற்கு சுற்றுலா சென்றோம். குழந்தைகள் 
                நீர் சவாரிகள், ஊஞ்சல்கள் மற்றும் பல பொழுதுபோக்கு 
                விளையாட்டுகளில் பங்கேற்று மகிழ்ந்தனர். இது அவர்களுக்கு 
                மறக்க முடியாத அனுபவமாக அமைந்தது.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
              பயண <span className="text-gradient">புகைப்படங்கள்</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventImages.map((image, index) => (
                <div key={index} className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-blue-500/30 transition-all duration-300">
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
              பயணத்தின் <span className="text-gradient">சிறப்பம்சங்கள்</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "நீர் சவாரிகள்", desc: "குழந்தைகள் பல்வேறு நீர் சவாரிகளில் மகிழ்ச்சியுடன் பங்கேற்றனர்" },
                { title: "குழு விளையாட்டுகள்", desc: "அனைவரும் சேர்ந்து குழு விளையாட்டுகள் விளையாடினர்" },
                { title: "சிறப்பு உணவு", desc: "குழந்தைகளுக்கு பிடித்த உணவுகள் வழங்கப்பட்டன" },
                { title: "மறக்க முடியாத நினைவுகள்", desc: "குழந்தைகள் நிறைய புகைப்படங்கள் எடுத்து மகிழ்ந்தனர்" },
              ].map((item, index) => (
                <div key={index} className="p-6 bg-card rounded-2xl border border-border hover:shadow-card transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0">
                      <Waves className="w-5 h-5 text-white" />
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
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
              <Heart className="w-5 h-5 mr-2" />
              தன்னார்வலராக சேருங்கள்
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BlackThunderTrip;
