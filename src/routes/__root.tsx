import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground loovi-canvas">
      <div className="max-w-md text-center">
        <h1 className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle-foreground">
          404 · stage not found
        </h1>
        <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight">
          This isn't part of the loop
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or hasn't been generated yet.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Why Loovi
          </Link>
          <Link
            to="/home"
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:bg-surface-hover"
          >
            Your projects
          </Link>
          <Link
            to="/workspace"
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:bg-surface-hover"
          >
            Open workspace
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Loovi — AI that grows your YouTube" },
      {
        name: "description",
        content:
          "Make, package, test, learn — AI that grows your YouTube. The closed-loop studio for creators.",
      },
      { name: "author", content: "Loovi" },
      { name: "color-scheme", content: "light" },
      { property: "og:title", content: "Loovi — AI that grows your YouTube" },
      {
        property: "og:description",
        content:
          "Make, package, test, learn — AI that grows your YouTube. Set up → make → titles & thumbs → viewer test → results.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/loovi-mark.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: "/loovi-mark.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/loovi-mark.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
