import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { LogisticsPanel } from "./components/LogisticsPanel";
import { CodeverseLab } from "./components/CodeverseLab";
import { TravelJournal } from "./components/TravelJournal";
import { OriginsFooter } from "./components/OriginsFooter";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <Hero />
      <div id="logistics">
        <LogisticsPanel />
      </div>
      <div id="codeverse">
        <CodeverseLab />
      </div>
      <div id="travel">
        <TravelJournal />
      </div>
      <div id="origins">
        <OriginsFooter />
      </div>
    </div>
  );
}

export default App;
