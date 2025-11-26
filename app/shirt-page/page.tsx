import Link from "next/link";
import Image from "next/image";
export default function Shirt() {
  return (
    <section className="h-auto bg-black pb-20">
      <div className="flex items-center  justify-center gap-6">
        <span className="text-7xl text-white font-bold uppercase mt-20">adapt | Thrive </span>
        <nav className="flex justify-between items-center cursor-pointer p-5">
                <ul className="flex gap-8">
                <span className="text-lg text-gray-500 hover:text-gray-300"><Link href="/shirt-page/size-page"> | Size Guide</Link></span>
            </ul>
        </nav>
      </div>

      <div className="flex  gap-3 items-center justify-center">
              <div className="flex flex-col items-center">
          <Image 
                src="/images/pivot-brown.jpg"
                alt="pivot-brown"
                width={300}
                height={300}
                className="rounded-lg object-cover mt-20"
        />
        <h1 className="text-white text-lg">Brown</h1>
        <p className="text-gray-100 text-sm italic">548 pesos</p>
        </div>


                <div className="flex flex-col items-center">
          <Image 
                src="/images/pivot-black.jpg"
                alt="pivot-black"
                width={300}
                height={300}
                className="rounded-lg object-cover mt-20  hover:shadow-2xl"
        />
        <h1 className="text-white text-lg">Black</h1>
        <p className="text-gray-100 text-sm italic">548 pesos</p>
        </div>


                <div className="flex flex-col items-center">
          <Image 
                src="/images/pivot-khaki.jpg"
                alt="pivot-khaki"
                width={300}
                height={300}
                className="rounded-lg object-cover mt-20"
        />
        <h1 className="text-white text-lg">Khaki</h1>
        <p className="text-gray-100 text-sm italic">548 pesos</p>
        </div>
      </div>
    </section>
  );
}
