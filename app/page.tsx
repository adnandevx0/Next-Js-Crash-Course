import Image from "next/image";
import image from "@/public/image/image1.jpg"

export default function Home() {
  return (
    <>
    <main>
      <h1 className="text-center text-green-900">Adnan</h1>
    <div className="w-110">
        <Image src={image} alt=" My Logo " quality={1} placeholder="blur" />
    </div>
    </main>
    </>
  );
}
