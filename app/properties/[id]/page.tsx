import { notFound } from "next/navigation";
import { AssetDetailClient } from "@/components/AssetDetailClient";
import { PROPERTIES } from "@/data/properties";

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ id: property.id }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  return <AssetDetailClient property={property} />;
}
