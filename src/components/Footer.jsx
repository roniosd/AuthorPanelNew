export default function Footer() {
  return (
    <footer className="fixed right-0 bottom-0 left-0 z-40 border-t border-border bg-background/90 px-4 py-1.5 backdrop-blur-md lg:left-64 lg:px-8">
      <div className="flex flex-col items-center justify-end gap-1 text-xs sm:flex-row sm:gap-30 sm:text-sm">
        <div className="text-center text-muted-foreground sm:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-foreground">Nobokothon Prokashoni</span>
          . All rights reserved.
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>Powered by</span>
          <a
            href="https://softbin.com.bd"
            className="rounded-md bg-blue-100 px-2 py-0.5 font-semibold text-blue-600 uppercase transition-colors hover:bg-blue-200 dark:bg-blue-500/15 dark:text-blue-400"
          >
            Softbin
          </a>
        </div>
      </div>
    </footer>
  );
}
