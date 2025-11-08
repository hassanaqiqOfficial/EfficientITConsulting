import Navigation from "../Navigation";
import { ThemeProvider } from "../ThemeProvider";

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-20 p-8">
          <h1 className="text-2xl font-bold">Navigation Example</h1>
          <p className="text-muted-foreground mt-2">Scroll to see navigation effects</p>
          <div className="mt-4 space-y-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <p key={i}>Sample content to enable scrolling...</p>
            ))}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
