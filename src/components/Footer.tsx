export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} 92lr · Built from Gorakhpur, India 🇮🇳
        </p>
      </div>
    </footer>
  );
}
