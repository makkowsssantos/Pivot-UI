import Image from "next/image";
export default function Size() {
    return (
        <section className="min-h-screen bg-black">
        <div className="w-full flex flex-col text-center">
          <h1 className="text-5xl font-bold text-white mt-20 uppercase">Size Guide</h1>
          <p className="text-xl text-red-500 uppercase mt-20">Disclaimer:</p>
          <p className="text-lg text-white">Measurements are provided as a general guide; actual fit may differ.</p>
        </div>
        
        <div className="flex justify-center items-center">
          <Image 
                          src="/images/pivot-sizing.webp"
                          alt="pivot-size"
                          width={400}
                          height={400}
                          className="rounded-lg object-cover mt-20"
                  />
        </div>
      </section>  
    );
}