import './globals.css';

export const metadata = {
  title: 'Dentist in Nerul, Navi Mumbai | Best Dental Clinic in Nerul - Ardent Smiles',
  description: 'Ardent Smiles is a premier dental clinic in Nerul, Navi Mumbai offering painless implants, root canal treatments, smile designing, and oral surgery.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased selection:bg-[#F5BF03]/30 selection:text-[#154367]">
        {children}
      </body>
    </html>
  );
}
