import RegistrationPage from "../../pages/RegistrationPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function RegistrationPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <RegistrationPage />
      <Footer />
    </ThemeProvider>
  );
}
