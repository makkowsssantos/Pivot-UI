import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
    return (
        
        <nav className="flex justify-between items-center cursor-pointer p-2 ml-25">
            <Link href="/">
            <Image 
                    src="/images/pivot-logo.jpeg" 
                    alt="pivot-logo"
                    width={50}               
                    height={50}
                    className="drop-shadow-xl"  
                />
                </Link>
            <ul className="flex gap-10 mr-25">
                <span className="text-lg text-gray-900 hover:text-gray-300"><Link href="/featured-page">Socials</Link></span>
                <span className="text-lg text-gray-900 hover:text-gray-300"><Link href="/how-page">How to</Link></span>
            </ul>
            </nav>
    );
}