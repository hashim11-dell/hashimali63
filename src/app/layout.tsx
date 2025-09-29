import "./globals.css";

export const metadata = {
  title: "Police Department",
  description: "Official Police Department Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <header className="bg-blue-800 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🚔 Police Department</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-800 text-white text-center p-4 mt-8">
          © {new Date().getFullYear()} Police Department. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
