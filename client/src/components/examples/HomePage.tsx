import HomePage from "../../pages/HomePage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function HomePageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <HomePage />
      <Footer />
    </ThemeProvider>
  );
}
