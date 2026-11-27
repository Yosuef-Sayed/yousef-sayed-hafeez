import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Leadership from "@/components/sections/Leadership";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import Support from "@/components/sections/Support";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <>
      <Hero locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Work locale={locale} dict={dict} />
      <Skills locale={locale} dict={dict} />
      <Education locale={locale} dict={dict} />
      <Leadership locale={locale} dict={dict} />
      <Certificates locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
      <Support dict={dict} />
    </>
  );
}
