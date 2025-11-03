export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MediMarketplace. All rights reserved.</p>
      </div>
    </footer>
  );
}
