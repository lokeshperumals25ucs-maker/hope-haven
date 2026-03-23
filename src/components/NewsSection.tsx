import { Newspaper, ExternalLink, Calendar, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import independenceDay from "@/assets/independence-day.jpg";
import pongalCelebration from "@/assets/pongal-celebration.jpg";
import republicDay from "@/assets/republic-day.jpg";
import amusementPark from "@/assets/amusement-park-trip.jpg";
import annualDay from "@/assets/annual-day.jpg";
import sportsDay from "@/assets/sports-day.jpg";
import ashramDevdiscourse from "@/assets/ashram-devdiscourse.jpg";

const NewsSection = () => {
  const { t, language } = useLanguage();

  const newsItems = [
    {
      titleKey: "news.devdiscourse.title",
      source: "Devdiscourse",
      date: { ta: "ஜூன் 2024", en: "June 2024", hi: "जून 2024" },
      descKey: "news.devdiscourse.desc",
      link: "https://helpingheartstrust.org",
      featured: true,
      isExternal: true,
      image: ashramDevdiscourse,
    },
    {
      titleKey: "news.annualDay.title",
      source: null,
      date: { ta: "மார்ச் 2025", en: "March 2025", hi: "मार्च 2025" },
      descKey: "news.annualDay.desc",
      link: "/events/annual-day",
      featured: false,
      isExternal: false,
      image: annualDay,
    },
    {
      titleKey: "news.sportsDay.title",
      source: null,
      date: { ta: "பிப்ரவரி 2025", en: "February 2025", hi: "फरवरी 2025" },
      descKey: "news.sportsDay.desc",
      link: "/events/sports-day",
      featured: false,
      isExternal: false,
      image: sportsDay,
    },
    {
      titleKey: "news.republicDay.title",
      source: null,
      date: { ta: "ஜனவரி 2025", en: "January 2025", hi: "जनवरी 2025" },
      descKey: "news.republicDay.desc",
      link: "/events/republic-day",
      featured: false,
      isExternal: false,
      image: republicDay,
    },
    {
      titleKey: "news.blackThunder.title",
      source: null,
      date: { ta: "டிசம்பர் 2024", en: "December 2024", hi: "दिसम्बर 2024" },
      descKey: "news.blackThunder.desc",
      link: "/events/black-thunder-trip",
      featured: false,
      isExternal: false,
      image: amusementPark,
    },
    {
      titleKey: "news.childrensDay.title",
      source: null,
      date: { ta: "நவம்பர் 2024", en: "November 2024", hi: "नवम्बर 2024" },
      descKey: "news.childrensDay.desc",
      link: "/events/childrens-day",
      featured: false,
      isExternal: false,
      image: independenceDay,
    },
    {
      titleKey: "news.pongal.title",
      source: null,
      date: { ta: "ஜனவரி 2024", en: "January 2024", hi: "जनवरी 2024" },
      descKey: "news.pongal.desc",
      link: "/events/pongal",
      featured: false,
      isExternal: false,
      image: pongalCelebration,
    },
  ];

  return (
    <section id="news" className="py-20 relative overflow-hidden">
      <div className="absolute top-10 left-10 text-primary/20 animate-float">
        <Star className="w-16 h-16 fill-current" />
      </div>
      <div className="absolute top-20 right-20 text-secondary/20 animate-float animation-delay-200">
        <Sparkles className="w-12 h-12" />
      </div>
      <div className="absolute bottom-20 left-1/4 text-accent/20 animate-float animation-delay-400">
        <Star className="w-10 h-10 fill-current" />
      </div>
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Newspaper className="w-4 h-4" />
            <span className="text-sm font-medium">{t("news.badge")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("news.title1")}{" "}
            <span className="text-gradient">{t("news.title2")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("news.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
              <Card
                key={index} 
                className={`group overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-2 animate-fade-up border-2 ${
                  item.featured 
                    ? "border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5" 
                    : "border-border hover:border-primary/20"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={item.image} alt={t(item.titleKey)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>

                <CardContent className="p-6">
                  {item.featured && (
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-3">
                      <Sparkles className="w-3 h-3" />
                      {t("news.featured")}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date[language]}</span>
                    <span className="text-primary">•</span>
                    <span className="text-primary font-medium">{item.source || t("news.localNews")}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {t(item.titleKey)}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{t(item.descKey)}</p>
                  
                  {item.isExternal ? (
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                      <a href={item.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {t("news.readMore")}
                      </a>
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                      <Link to={item.link}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {t("news.readMore")}
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
