import TrainingPage from "../../pages/TrainingPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function TrainingPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <TrainingPage />
      <Footer />
    </ThemeProvider>
  );
}
