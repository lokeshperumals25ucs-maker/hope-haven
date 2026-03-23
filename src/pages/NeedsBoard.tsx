import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AlertTriangle, Heart, Search, Filter, Loader2, Package } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface UrgentNeed {
  id: string; title: string; description: string; category: string; quantity_needed: number;
  quantity_fulfilled: number; priority: string; status: string; created_at: string; orphanage_id: string;
}

const priorityColors: Record<string, string> = {
  critical: "bg-destructive/10 text-destructive", high: "bg-orange-100 text-orange-800",
  medium: "bg-yellow-100 text-yellow-800", low: "bg-green-100 text-green-800",
};
const categoryIcons: Record<string, string> = {
  food: "🍚", clothes: "👕", books: "📚", medical: "💊", toys: "🧸", education: "📖", other: "📦",
};

const NeedsBoard = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [needs, setNeeds] = useState<UrgentNeed[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  useEffect(() => { fetchNeeds(); }, []);

  const fetchNeeds = async () => {
    setIsLoading(true);
    const { data, error } = await supabase.from("urgent_needs").select("*").eq("status", "active").order("priority", { ascending: true }).order("created_at", { ascending: false });
    if (!error) setNeeds(data || []);
    setIsLoading(false);
  };

  const handleDonate = async (need: UrgentNeed) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) {
      toast({ title: t("needs.loginRequired"), description: t("needs.loginRequiredDesc"), variant: "destructive" });
      window.location.href = "/login";
      return;
    }
    const { error } = await supabase.from("donations").insert({
      donor_name: session.user.user_metadata?.full_name || session.user.email,
      donor_phone: session.user.user_metadata?.phone || "",
      donor_email: session.user.email,
      donor_user_id: session.user.id,
      donation_type: need.category,
      items_description: need.title,
      need_id: need.id,
      orphanage_id: need.orphanage_id,
      status: "pledged",
    });
    if (!error) toast({ title: t("donor.pledgeSuccess"), description: t("donor.pledgeSuccessDesc") });
  };

  const filteredNeeds = needs.filter((n) => {
    const s = search.toLowerCase();
    return (n.title.toLowerCase().includes(s) || n.description.toLowerCase().includes(s)) &&
      (categoryFilter === "all" || n.category === categoryFilter) &&
      (priorityFilter === "all" || n.priority === priorityFilter);
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 pt-20 sm:pt-24 max-w-4xl">
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-destructive/10 text-destructive mb-3 sm:mb-4">
            <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm font-medium">{t("needs.badge")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 sm:mb-3">
            {t("needs.title1")} <span className="text-gradient">{t("needs.title2")}</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">{t("needs.subtitle")}</p>
        </div>

        {/* Filters - stack on mobile */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder={t("needs.searchPlaceholder")} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 h-10" />
          </div>
          <div className="flex gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="flex-1 sm:w-[150px] h-10"><Filter className="w-4 h-4 mr-1" /><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("needs.allCategories")}</SelectItem>
                {Object.keys(categoryIcons).map((cat) => (
                  <SelectItem key={cat} value={cat}>{categoryIcons[cat]} {t(`needs.cat.${cat}`)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="flex-1 sm:w-[150px] h-10"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("needs.allPriorities")}</SelectItem>
                <SelectItem value="critical">{t("donor.priority.critical")}</SelectItem>
                <SelectItem value="high">{t("donor.priority.high")}</SelectItem>
                <SelectItem value="medium">{t("donor.priority.medium")}</SelectItem>
                <SelectItem value="low">{t("donor.priority.low")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" /></div>
        ) : filteredNeeds.length === 0 ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-8 text-center">
            <Package className="w-10 h-10 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">{t("needs.noNeeds")}</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
            {filteredNeeds.map((need) => (
              <div key={need.id} className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-5 hover:shadow-card transition-all">
                <div className="flex items-start gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
                  <span className="text-xl sm:text-2xl">{categoryIcons[need.category] || "📦"}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-foreground text-sm sm:text-base">{need.title}</h3>
                      <span className={`px-2 py-0.5 text-[10px] sm:text-xs rounded-full ${priorityColors[need.priority]}`}>
                        {t(`donor.priority.${need.priority}`)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{need.description}</p>
                  </div>
                </div>
                <div className="mb-2.5 sm:mb-3">
                  <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
                    <span>{t("donor.dashboard.fulfilled")}</span>
                    <span>{need.quantity_fulfilled}/{need.quantity_needed}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5 sm:h-2">
                    <div className="bg-primary rounded-full h-1.5 sm:h-2 transition-all" style={{ width: `${Math.min((need.quantity_fulfilled / need.quantity_needed) * 100, 100)}%` }} />
                  </div>
                </div>
                <Button size="sm" variant="hero" className="w-full h-9 text-xs sm:text-sm" onClick={() => handleDonate(need)}>
                  <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1" /> {t("donor.dashboard.fulfillBtn")}
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default NeedsBoard;
