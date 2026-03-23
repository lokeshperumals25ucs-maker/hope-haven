import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Eye } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const VisitorCounter = () => {
  const [count, setCount] = useState<number | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    // Record this visit
    supabase.from("site_visits").insert({ page: "/" }).then(() => {});

    // Get total count
    const fetchCount = () => {
      supabase
        .from("site_visits")
        .select("id", { count: "exact", head: true })
        .then(({ count }) => {
          setCount(count ?? 0);
        });
    };

    fetchCount();

    // Subscribe to realtime inserts
    const channel = supabase
      .channel("site_visits_realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "site_visits" },
        () => {
          setCount((prev) => (prev !== null ? prev + 1 : 1));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (count === null) return null;

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
      <Eye className="w-4 h-4" />
      <span>
        {count.toLocaleString()} {t("visitor.count")}
      </span>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
      </span>
    </div>
  );
};

export default VisitorCounter;
