import RolesPage from "../../pages/RolesPage";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";

export default function RolesPageExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <RolesPage />
      <Footer />
    </ThemeProvider>
  );
}
