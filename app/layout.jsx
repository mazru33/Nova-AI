import "./globals.css";

export const metadata = {
  title: "Nova AI",
  description: "Futuristic AI Assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-wrapper">
          {/* particles container */}
          <div className="particles" aria-hidden="true"></div>

          {/* Nova logo center */}
          <div className="nova-logo" role="img" aria-label="Nova AI logo"></div>

          {/* page content */}
          {children}
        </div>
      </body>
    </html>
  );
}
