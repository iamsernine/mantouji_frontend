import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic, Noto_Serif } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { ConditionalChrome } from "@/components/layout/ConditionalChrome";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    title: t("title"),
    description: t("description"),
    icons: {
      icon: "/images/icon.svg",
      shortcut: "/images/icon.svg",
      apple: "/images/icon.svg",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${notoSerif.variable} ${inter.variable} ${notoArabic.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip">
            <AppProviders>
              <ConditionalChrome>{children}</ConditionalChrome>
            </AppProviders>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
