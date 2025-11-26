import Image from "next/image"
import Link from "next/link";
export default function Home() {
  return (
    <section className="w-full h-full">

  <div className="flex flex-col md:flex-row justify-between p-30 bg-black">
        
  <div className="flex flex-col items-start space-y-4 md:w-1/2">
    <h1 className="text-5xl text-white font-bold uppercase">pivot apparel</h1>
          <p className="text-xl text-gray-200">Adapting to new circumstances ✨</p>

          <div className="w-full border border-white"></div>

          <nav className="w-full flex justify-between items-center cursor-pointer">
      <ul className="flex gap-8 mt-2">
        <li><Link href="/shirt-page">
            <span className="border-white border-2 bg-black hover:bg-white text-white hover:text-black text-xl sm:text-2xl md:text-4xl lg:text-2xl p-3 inline-block">
              Boxy Crop Shirt
            </span>
          </Link>
              </li>
              
          <li><Link href="/how-page">
            <span className="border-white border-2 bg-black hover:bg-white text-white hover:text-black text-xl sm:text-2xl md:text-4xl lg:text-2xl p-3 inline-block">
              Get Yours Now
            </span>
          </Link>
        </li>
      </ul>
    </nav>
          <div className="md:w-1/2 flex flex-col justify-center md:mt-0">
            <div className="flex flex-col">
            <h1 className="text-6xl font-bold text-white uppercase mt-20 text-justify">A Boxy Cropped Shirt that can THRIVE.</h1>
            <Image 
                src="/images/pivot-cp.jpg"
                alt="pivot-cp"
                width={500}
                height={500}
              className="rounded-lg object-cover mt-20"
              />
          </div>
      </div>
  </div>

  
  <div className="md:w-1/2 flex justify-center md:mt-0">
    <Image 
      src="/images/pivot-main-bg.jpeg"
      alt="pivot-bg"
      width={1000}
      height={1000}
      className="drop-shadow-xl rounded-lg object-cover"
    />
  </div>
      </div>
      <div className="h-100 bg-black flex justify-center items-center gap-10">
        <div className="flex flex-col">
          <h1 className=" ml-10 text-7xl font-bold text-white uppercase">
              Pivot </h1>
          <p className="ml-10 text-2xl font-bold text-white uppercase mt-2 border-y border-white">
            Starting A Business
          </p>
        </div>
        
        <div className="flex flex-col">
          <h2 className="text-center text-white uppercase text-6xl">About us</h2>
          <p className="text-white text-center uppercase text-sm mt-5">
            We came up with Pivot Apparel brand name
          </p>
          <p className="text-white text-center uppercase text-sm mt-5">
            the word pivot signifies Adapting to a new circumstances.
          </p>
        </div>
      </div>
    </section>
  );
}