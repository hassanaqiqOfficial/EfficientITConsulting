import StaffingPage from "../../pages/StaffingPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function StaffingPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <StaffingPage />
      <Footer />
    </ThemeProvider>
  );
}
