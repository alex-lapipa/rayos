import { LanguageProvider, useLang } from "@/context/LanguageContext";
import { PlanLine } from "@/components/PlanLine";
import { LangPlate } from "@/components/LangPlate";
import { Opening } from "@/components/Opening";
import { Interruption } from "@/components/Interruption";
import { MaterialsCollage } from "@/components/MaterialsCollage";
import { DayPlan } from "@/components/DayPlan";
import { Registry } from "@/components/Registry";
import { Footer } from "@/components/Footer";

function SkipLink() {
  const { t } = useLang();
  return (
    <a href="#main" className="skip-link">
      {t.skipLink}
    </a>
  );
}

function App() {
  return (
    <LanguageProvider>
      <SkipLink />
      <PlanLine />
      <LangPlate />
      <main id="main">
        <Opening />
        <Interruption />
        <MaterialsCollage />
        <DayPlan />
        <Registry />
      </main>
      <Footer />
    </LanguageProvider>
  );
}

export default App;
