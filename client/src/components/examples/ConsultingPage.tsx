import ConsultingPage from "../../pages/ConsultingPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function ConsultingPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <ConsultingPage />
      <Footer />
    </ThemeProvider>
  );
}
