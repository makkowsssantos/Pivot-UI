import Image from "next/image";
export default function Footer() {
    return (
        <footer className="bg-neutral-900 px-4 flex  p-5 justify-center">
            <div className="flex items-center flex-col">
                <Image 
                 src="/images/pivot-logo.jpeg"
                 alt="pivot-cp"
                 width={100}
                 height={100}
                 className="object-cover"
                />
                <h1 className="text-lg text-white">Pivot Apparel</h1>
                <p className="text-sm text-gray-400">All Rights Reserved | @2025</p>
            </div>
        </footer>
    );
}