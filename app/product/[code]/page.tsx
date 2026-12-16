import Image from "next/image";
import { notFound } from "next/navigation";
import { products, WHATSAPP_NUMBER } from "../../products";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const product = products.find((p) => p.code === code);
  if (!product) notFound();

  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, I want to order ${product.name} (Code: ${product.code}).`
  )}`;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#14213d]">
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b border-[#e2d9c6] px-6 py-5">
        <a href="/" className="font-serif text-xl font-bold tracking-widest">
          THE STYLISH EYEWEAR
        </a>
        <a href="/" className="text-[15px]">← Back to shop</a>
      </header>

      <main className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-2">
        <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#ece4d4] text-sm text-[#5a5446]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : (
            <span>Code: {product.code}</span>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold tracking-[3px] text-[#8a6516]">
            SUNGLASSES · CODE {product.code}
          </p>
          <h1 className="font-serif text-4xl font-bold md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold">{product.price}</p>
          <p className="mt-6 max-w-md leading-relaxed text-[#4f5668]">{product.description}</p>

          <a
            href={wa}
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#0b6e4f] px-7 font-semibold text-white hover:bg-[#095a41]"
          >
            Order on WhatsApp
          </a>
          <p className="mt-4 text-sm text-[#4f5668]">Pay with bKash, Nagad, Rocket or card.</p>
        </div>
      </main>
    </div>
  );
}