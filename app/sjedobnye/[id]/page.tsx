import { OrderBrandProduct } from "@/components/demo/order-brand-views";

export default async function SjedobnyeProductPage({
  params,
}: PageProps<"/sjedobnye/[id]">) {
  const { id } = await params;
  return <OrderBrandProduct brandId="sjedobnye" productId={id} />;
}
