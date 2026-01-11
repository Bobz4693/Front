// app/photo-feed/@modal/(..)photo-feed/[id]/page.tsx

import Image from "next/image";
import { notFound } from "next/navigation";
import wondersImages, { WonderImage } from "@/app/wonder";
import Modal from "@/components/modal";


export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const photo:WonderImage = wondersImages.find((p) => p.id === id)!;

  if (!photo) {
    notFound();
    // or: return <div className="text-white">Photo not found</div>
  }

  return (
    <Modal>
      <Image
        alt={photo.body ?? "Wonderful place"}
        src={photo.src}
        className="w-full object-cover aspect-square"
        width={800}
        height={800}
        priority
      />

      <div className="bg-white p-5 rounded-b-lg">
        <h2 className="text-2xl font-bold">{photo.title}</h2>
        <p className="mt-2 text-gray-700">{photo.body}</p>
      </div>
    </Modal>
  );
}