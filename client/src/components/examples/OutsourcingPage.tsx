import OutsourcingPage from "../../pages/OutsourcingPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function OutsourcingPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <OutsourcingPage />
      <Footer />
    </ThemeProvider>
  );
}
