import "./globals.css";

export const metadata = {
  title: "اكاديمية ابوستروفي التعليمية",
  description: "أكاديمية أبوستروفي تأسست عام 2019 لتقديم باقة مميزة من الخدمات التعليمية والمبادرات فائقة الجودة",
  keywords: ["تعليم", "اكادمية", "أبوستروفي"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      >
        {children}
      </body>
    </html>
  );
}
