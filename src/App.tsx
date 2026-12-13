import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";

const HomePage = lazy(() =>
  import("./Pages/HomePage").then((m) => ({ default: m.HomePage }))
);
const ItemShopPage = lazy(() =>
  import("./Pages/ItemShopPage").then((m) => ({ default: m.ItemShopPage }))
);
const HobbiesHousePage = lazy(() =>
  import("./Pages/HobbiesHousePage").then((m) => ({ default: m.HobbiesHousePage }))
);
const ContactLabPage = lazy(() =>
  import("./Pages/ContactLabPage").then((m) => ({ default: m.ContactLabPage }))
);
const AIAgentsPage = lazy(() =>
  import("./Pages/AIAgentsPage").then((m) => ({ default: m.AIAgentsPage }))
);
const CookingPage = lazy(() =>
  import("./Pages/CookingPage").then((m) => ({ default: m.CookingPage }))
);
const GymmingPage = lazy(() =>
  import("./Pages/GymmingPage").then((m) => ({ default: m.GymmingPage }))
);
const ReligiousEducationPage = lazy(() =>
  import("./Pages/ReligiousEducationPage").then((m) => ({
    default: m.ReligiousEducationPage,
  }))
);
const AboutPage = lazy(() =>
  import("./Pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ContentDetailPage = lazy(() =>
  import("./Pages/ContentDetailPage").then((m) => ({ default: m.ContentDetailPage }))
);
const TermsPage = lazy(() =>
  import("./Pages/TermsPage").then((m) => ({ default: m.TermsPage }))
);

function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center font-pixel text-xs text-emerald-400">
          LOADING WFHUBBY TOWN...
        </div>
      }
    >
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ItemShopPage />} />
          <Route path="/hobbies" element={<HobbiesHousePage />} />
          <Route path="/contact" element={<ContactLabPage />} />
          <Route path="/ai-agents" element={<AIAgentsPage />} />
          <Route path="/cooking" element={<CookingPage />} />
          <Route path="/gymming" element={<GymmingPage />} />
          <Route path="/religious-education" element={<ReligiousEducationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/:category/:slug" element={<ContentDetailPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
