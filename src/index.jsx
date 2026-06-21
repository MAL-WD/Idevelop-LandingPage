import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "./screens/LandingPage";
import { ContactPage } from "./screens/ContactPage";
import { ChannelsPage } from "./screens/ChannelsPage";

export const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/join" element={<ContactPage />} />
      <Route path="/channels" element={<ChannelsPage />} />
    </Routes>
  </Router>
);

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
