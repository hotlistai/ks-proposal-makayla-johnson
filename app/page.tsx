import type { Metadata } from "next";
import { MakaylaJohnsonProposalPage } from "@/components/knox/makayla-johnson-proposal-page";

export const metadata: Metadata = {
  title: "Knox Signature - Makayla & Johnson Proposal",
  description:
    "A Knox Signature wedding proposal for Makayla and Johnson covering ceremony, cocktail hour, reception, production, and planning coordination.",
  openGraph: {
    title: "Knox Signature - Makayla & Johnson Proposal",
    description: "Ceremony, cocktail hour, and reception atmosphere designed for Makayla and Johnson.",
    images: ["/ks-social-cover.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Knox Signature - Makayla & Johnson Proposal",
    description: "Ceremony, cocktail hour, and reception atmosphere designed for Makayla and Johnson.",
    images: ["/ks-social-cover.png"],
  },
};

export default function Page() {
  return (
    <main>
      <MakaylaJohnsonProposalPage />
    </main>
  );
}
