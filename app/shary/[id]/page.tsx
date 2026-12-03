import { OrderBrandProduct } from "@/components/demo/order-brand-views";

export default async function SharyProductPage({
  params,
}: PageProps<"/shary/[id]">) {
  const { id } = await params;
  return <OrderBrandProduct brandId="shary" productId={id} />;
}
