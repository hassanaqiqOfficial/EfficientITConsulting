import ContactPage from "../../pages/ContactPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function ContactPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <ContactPage />
      <Footer />
    </ThemeProvider>
  );
}
