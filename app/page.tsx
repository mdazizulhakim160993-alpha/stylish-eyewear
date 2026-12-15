
import Image from "next/image";
const WHATSAPP_NUMBER = "8801887202436"; // আপনার নম্বর, দেশের কোডসহ, + ছাড়া

const categories = ["Sunglasses", "Eyeglasses", "Blue-light glasses"];

const products = [
  { code: "D29", name: "Classic Black", price: "৳ ---", image: "/products/D29.jpeg" },
  { code: "B42", name: "Blush Pink", price: "৳ ---", image: "/products/B42.jpeg" },
  { code: "A01", name: "Aviator Gold", price: "৳ ---", image: "" },
  { code: "C07", name: "Cat-Eye Tortoise", price: "৳ ---", image: "" },
];

const steps = [
  { title: "1. Choose", text: "Pick your frames and add them to the cart." },
  { title: "2. Pay easily", text: "Pay with bKash, Nagad, Rocket or card." },
  { title: "3. We deliver", text: "Your order arrives at your door." },
];

export default function Home() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I want to know about your sunglasses."
  )}`;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#14213d]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#e2d9c6] px-6 py-5">
        <a href="#" className="font-serif text-xl font-bold tracking-widest">
          THE STYLISH EYEWEAR
        </a>
        <nav className="hidden gap-7 text-[15px] md:flex">
          <a href="#shop">Sunglasses</a>
          <a href="#shop">Eyeglasses</a>
          <a href="#shop">New in</a>
          <a href="#how">How to order</a>
        </nav>
        <a href="#" className="text-[15px]">Cart (0)</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[3px] text-[#8a6516]">NEW COLLECTION</p>
          <h1 className="font-serif text-5xl font-bold leading-tight md:text-6xl">See the world in style.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#4f5668]">
            Frames made to be noticed. Find the pair that fits your face and your story.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="inline-flex min-h-11 items-center bg-[#14213d] px-7 font-semibold text-[#faf7f2]">
              Shop the collection
            </a>
            <a href={wa} className="inline-flex min-h-11 items-center border-2 border-[#14213d] px-7 font-semibold">
              Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="flex aspect-[5/4] items-center justify-center bg-[#ece4d4] text-sm text-[#5a5446]">
          Hero photo
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-7 font-serif text-3xl font-bold">Shop by style</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {categories.map((c) => (
            <a key={c} href="#shop">
              <div className="flex aspect-[4/3] items-center justify-center bg-[#ece4d4] text-sm text-[#5a5446]">{c}</div>
              <h3 className="mt-3 font-serif text-xl font-bold">{c}</h3>
            </a>
          ))}
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-7 font-serif text-3xl font-bold">Best sellers</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                    {products.map((p) => (
            <a key={p.code} href="#">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#ece4d4] text-sm text-[#5a5446]">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover object-[50%_35%]"
                  />
                ) : (
                  <span>Code: {p.code}</span>
                )}
              </div>
              <p className="mt-3 font-semibold">{p.name}</p>
              <p className="text-[#4f5668]">{p.price}</p>
            </a>
          ))}
          
        </div>
      </section>

      <section id="how" className="bg-[#14213d] px-6 py-14 text-[#faf7f2]">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title}>
              <h3 className="mb-2 font-serif text-2xl font-bold text-[#e9cc72]">{s.title}</h3>
              <p className="leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-[#4f5668]">
        <span>© The Stylish Eyewear</span>
        <span>bKash · Nagad · Rocket · Card · WhatsApp</span>
      </footer>

      <a
        href={wa}
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0b6e4f] px-5 font-semibold text-white shadow-lg hover:bg-[#095a41]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
        Chat on WhatsApp
      </a>
    </div>
  );
}