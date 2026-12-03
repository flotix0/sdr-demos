import { OrderBrandProduct } from "@/components/demo/order-brand-views";

export default async function ZefirProductPage({
  params,
}: PageProps<"/zefir/[id]">) {
  const { id } = await params;
  return <OrderBrandProduct brandId="zefir" productId={id} />;
}
