import Link from "next/link";
import { CinnamonBun, Hat, Waves } from "@/components/art";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-coral pb-[22rem] pt-16">
      <div className="wrap text-center">
        <h1 className="mx-auto max-w-[14ch] text-[clamp(3rem,7vw,6rem)]">Well, shoot. That page rode off.</h1>
        <p className="mx-auto mt-5 max-w-[36ch] text-xl">Into the sunset, by the looks of it. Breakfast is still right where you left it.</p>
        <Link href="/menu" className="btn-ink mt-8">See the menu</Link>
      </div>
      <div className="absolute -bottom-16 left-1/2 -z-10 w-72 -translate-x-1/2">
        <CinnamonBun id="lost" className="w-full" />
        <Hat className="absolute left-[13%] top-[-24%] w-[74%] -rotate-6" />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-28">
        <Waves color="#0B7A86" className="drift h-full w-[200%] max-w-none" />
      </div>
    </section>
  );
}
