import Footer from "../Footer";

export default function FooterExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold">Footer Example</h1>
        <p className="text-muted-foreground mt-2">Scroll down to see the footer</p>
      </div>
      <Footer />
    </div>
  );
}
