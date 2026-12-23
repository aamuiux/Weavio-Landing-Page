import type { Metadata } from "next";
import { NavV2, HeroV2, StickyBar } from "@/components/v2/Top";
import { Chase, CredibilityV2, OrderStory, Pains } from "@/components/v2/Story";
import { BangladeshV2, Customize, Ecosystem, Interface, ModulesV2 } from "@/components/v2/Platform";
import { PricingV2, ValueCalc } from "@/components/v2/Numbers";
import { FaqV2, StartV2 } from "@/components/v2/Start";
import { FinaleV2, FooterV2, StoriesV2 } from "@/components/v2/Commercial";
import { ScrollEngine } from "@/components/Interactive";

// Version 2 of the homepage, built from the V2 content strategy.
// It sits beside version 1 (at /) for review, so search engines are asked not to index it.
export const metadata: Metadata = {
  title: "Weavio | কারখানা চলবে আপনার নিয়মে। ERP-ও তাই।",
  description:
    "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি ERP। মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-রোল এক জায়গায়। সম্পূর্ণ ERP মাত্র ৳১২,০০০/মাস থেকে।",
  robots: { index: false, follow: false },
};

export default function HomeV2() {
  return (
    <>
      <NavV2 />
      <main>
        <HeroV2 />
        <CredibilityV2 />
        <Chase />
        <Pains />
        <OrderStory />
        <Ecosystem />
        <Customize />
        <ModulesV2 />
        <Interface />
        <BangladeshV2 />
        <ValueCalc />
        <PricingV2 />
        <StoriesV2 />
        <StartV2 />
        <FaqV2 />
        <FinaleV2 />
      </main>
      <FooterV2 />
      <StickyBar />
      <ScrollEngine />
    </>
  );
}
