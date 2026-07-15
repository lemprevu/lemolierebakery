import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import PatisserieGallery from "@/components/site/PatisserieGallery";
import { patisserie } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "Pâtisserie",
  description:
    "French croissants, viennoiserie, tarts and cakes — Le Molière's daily pâtisserie in Palm Beach Gardens.",
};

const items: { asset: (typeof patisserie)[number]; title: string; category: "Viennoiseries" | "Pâtisseries" | "Tarts" | "Cakes" }[] = [
  { asset: patisserie[0], title: "Mixed Berry Tart", category: "Tarts" },
  { asset: patisserie[1], title: "Mille-Feuille aux Fruits Rouges", category: "Pâtisseries" },
  { asset: patisserie[2], title: "Berry Mousse Cake", category: "Cakes" },
  { asset: patisserie[3], title: "Berry Cream Cake", category: "Cakes" },
  { asset: patisserie[4], title: "Galette des Rois", category: "Cakes" },
  { asset: patisserie[5], title: "Coconut Choux", category: "Viennoiseries" },
  { asset: patisserie[6], title: "From the Display Case", category: "Pâtisseries" },
  { asset: patisserie[7], title: "Lemon & Herb", category: "Pâtisseries" },
];

export default function PatisseriePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <PageIntro
        label="Notre Pâtisserie"
        title="First with the eyes. Then comes the first bite."
        phrase="D'abord avec les yeux. Puis vient la première bouchée."
      />
      <div className="mt-16">
        <PatisserieGallery items={items} />
      </div>
    </div>
  );
}
