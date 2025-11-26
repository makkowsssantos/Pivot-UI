import Image from "next/image";
export default function Featured() {
    return (
      <section className="min-h-screen bg-black">
        <div className="text-center">
              <h1 className="text-7xl uppercase font-bold pt-20 text-white">Socials</h1>
        
        <div className="flex justify-center items-center gap-5">
                <Image 
                  src="/images/pivot-tiktok.jpg"
                  alt="pivot-cp"
                  width={300}
                  height={300}
                  className="rounded-lg object-cover mt-20"
            />
            <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">TikTok</span>
                  <Image 
                  src="/images/pivot-fb.jpg"
                  alt="pivot-cp"
                  width={300}
                  height={300}
                  className="rounded-lg object-cover mt-20"
          />
          <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">Facebook</span>
                  <Image 
                  src="/images/pivot-ig.jpg"
                  alt="pivot-cp"
                  width={300}
                  height={300}
                  className="rounded-lg object-cover mt-20"
            />
            <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">Instagram</span>
          </div>
          </div>
      </section>  
    );
}



<nav className="w-full flex justify-center items-center cursor-pointer">
              <ul className="flex gap-10 mt-2">
                <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">Facebook</span>
                <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">TikTok</span>
                <span className="cursor-pointer text-lg text-white hover:text-gray-500 after:content-['_↗']">Instagram</span>
              </ul>
            </nav>