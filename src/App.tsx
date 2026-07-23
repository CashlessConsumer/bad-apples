import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";
import HomePage from "@/pages/HomePage";
import JurisdictionPage from "@/pages/JurisdictionPage";
import OfficerPage from "@/pages/OfficerPage";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/:slug" element={<JurisdictionPage />} />
            <Route path="/:slug/:officerSlug" element={<OfficerPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
