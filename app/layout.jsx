import "./globals.css";

export const metadata = {
  title: "Soltrix Solutions",
  description: "Enterprise IT Consulting & ServiceNow Digital Solutions",
  icons: {
    icon: [{ url: "/Soltrix_Logo.png", type: "image/png" }],
    shortcut: "/Soltrix_Logo.png",
    apple: "/Soltrix_Logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/Soltrix_Logo.png" type="image/png" />
        <link rel="shortcut icon" href="/Soltrix_Logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/Soltrix_Logo.png" />
      </head>
      <body
        className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-955 text-zinc-900 dark:text-zinc-100"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
