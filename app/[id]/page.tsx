import Image from "next/image";
import wondersImages, { WonderImage } from "../wonder";

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo: WonderImage = wondersImages.find((p) => p.id === id)!;
  return (
    <div className="container mx-auto my-10">
      <div className="w-1/2 mx-auto">
        <div>
          <h1 className="text-center text-3xl font-bold my-4">{photo.title}</h1>
        </div>
        <Image
          alt={photo.body}
          src={photo.src}
          className="w-full object-cover aspect-square "
        />

        <div className="bg-white py-4">
          <h3>{photo.title}</h3>
          <h3>{photo.body}</h3>
        </div>
      </div>
    </div>
  );
}