import Image from "next/image";

export default function FountainFooter() {
  return (
    <div className="relative mx-auto mt-5 h-31.25 w-full max-w-60">
      <Image
        src="/images/fountain.png"
        alt="Decorative wedding garden fountain"
        fill
        sizes="240px"
        className="object-contain object-bottom"
      />
    </div>
  );
}
