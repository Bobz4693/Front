import img1 from "./photos/image1.png";
import img2 from "./photos/image2.png";
import img3 from "./photos/image3.png";
import img4 from "./photos/image4.png";
import img5 from "./photos/image5.png";
import img6 from "./photos/image6.png";
import type { StaticImageData } from "next/image";

export type WonderImage = {
  id: string;
  title: string;
  body: string;
  src: StaticImageData;
};

export const wondersImages: WonderImage[] = [
  {
    id: "1",
    title: "image 1",
    body: "description 1",
    src: img1,
  },
  {
    id: "2",
    title: "image 2",
    body: "description 2",
    src: img2,
  },
  {
    id: "3",
    title: "image 3",
    body: "description 3",
    src: img3,
  },
  {
    id: "4",
    title: "image 4",
    body: "description 4",
    src: img4,
  },
  {
    id: "5",
    title: "image 5",
    body: "description 5",
    src: img5,
  },
  {
    id: "6",
    title: "image 6",
    body: "description 6",
    src: img6,
  },
];
export default wondersImages;
