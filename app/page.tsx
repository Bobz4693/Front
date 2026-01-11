import Link from "next/link";
import Image from "next/image";
import wonders from "./wonder";


export default function Home() {
  return (
    <main className="container mx-auto px-4">
      <h1 className="text-center text-3xl font-bold my-4">
        New Hero of the world
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {wonders.map(({ id, src, body }) => (
          <Link key={id} href={`${id}`}>
            <Image
              src={src}
              alt={body}
              className="w-full aspect-square object-cover"
            />
          </Link>
        ))}
      </div>
    </main>
  );
}