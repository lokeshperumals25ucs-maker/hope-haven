import { useState } from "react";
import { Button } from "@/components/ui/button";
import { QrCode, IndianRupee, Copy, Check, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const predefinedAmounts = [100, 500, 1000, 2500, 5000, 10000];

const DonationScanner = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [amount, setAmount] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const upiId = "helpinghearts@upi";
  const upiName = "Helping Hearts Children Home";

  const generateUPILink = () => {
    const amt = amount || "0";
    return `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${amt}&cu=INR`;
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    toast({ title: t("upi.copied"), description: t("upi.copiedDesc") });
    setTimeout(() => setCopied(false), 2000);
  };

  const openUPIApp = () => {
    if (!amount) {
      toast({ title: t("upi.enterAmount"), description: t("upi.enterAmountDesc"), variant: "destructive" });
      return;
    }
    window.location.href = generateUPILink();
  };

  return (
    <section id="upi-donate" className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <QrCode className="w-4 h-4" />
              <span className="text-sm font-medium">{t("upi.badge")}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("upi.title1")} <span className="text-gradient">{t("upi.title2")}</span>
            </h2>
            <p className="text-muted-foreground text-lg">{t("upi.subtitle")}</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-card">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-background rounded-2xl border border-border shadow-soft">
                <div className="w-48 h-48 bg-muted rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="w-24 h-24 text-primary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">UPI QR Code</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-2">UPI ID</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-4 py-3 rounded-lg border border-border bg-muted/50 text-foreground font-mono">{upiId}</div>
                <Button variant="outline" size="icon" onClick={copyUpiId}>
                  {copied ? <Check className="w-4 h-4 text-secondary" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-3">{t("upi.selectAmount")}</label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {predefinedAmounts.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset.toString())}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      amount === preset.toString()
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-1 font-semibold">
                      <IndianRupee className="w-4 h-4" />
                      {preset.toLocaleString("en-IN")}
                    </span>
                  </button>
                ))}
              </div>

              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-border bg-background text-foreground text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder={t("upi.otherAmount")}
                  min="1"
                />
              </div>
            </div>

            <Button variant="hero" size="xl" className="w-full" onClick={openUPIApp}>
              <Smartphone className="w-5 h-5" />
              {t("upi.payButton")}
            </Button>

            <p className="text-center text-xs text-muted-foreground mt-4">{t("upi.appsNote")}</p>

            <div className="mt-8 pt-6 border-t border-border">
              <h4 className="font-semibold text-foreground mb-4 text-center">{t("upi.bankTransfer")}</h4>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("upi.accountName")}</span>
                  <span className="font-medium text-foreground">Helping Hearts Children Home</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("upi.bank")}</span>
                  <span className="font-medium text-foreground">State Bank of India</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("upi.accountNo")}</span>
                  <span className="font-medium text-foreground">1234567890</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IFSC:</span>
                  <span className="font-medium text-foreground">SBIN0001234</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationScanner;
