
import Link from "next/link";
export default function Howto() {
    return (
        <section className="min-h-screen bg-black">
            <div className="flex justify-center items-center pt-20">
                <h1 className="text-4xl text-white uppercase mt-20">How to Avail</h1>s
            </div>
            
            <div className="flex flex-col justify-center items-center p-20">
                <h1 className="text-xl text-white uppercase">Thru Online</h1>
                <p className="text-sm text-white w-200 text-justify mt-10">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta quasi dignissimos ducimus laboriosam sint velit, inventore quae doloremque dolorum commodi ut perferendis nemo quaerat quidem necessitatibus nihil assumenda nisi ex?</p>
                <nav className="flex justify-between items-center cursor-pointer px-10 py-5">
                    <ul className="flex gap-8">
                <span className="text-lg text-white hover:text-gray-300 after:content-['_↗']"><Link href="/"></Link>TikTok</span>
                <span className="text-lg text-white hover:text-gray-300 after:content-['_↗']"><Link href="/">Facebok</Link></span>
            </ul>
                </nav>

                <h1 className="text-xl text-white uppercase mt-10">Walk-In</h1>
                <p className="text-sm text-white w-200 text-justify mt-10">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta quasi dignissimos ducimus laboriosam sint velit, inventore quae doloremque dolorum commodi ut perferendis nemo quaerat quidem necessitatibus nihil assumenda nisi ex?</p>
                <nav className="flex justify-between items-center cursor-pointer px-10 py-5">
                    <ul className="flex gap-8">
                <span className="text-lg text-white hover:text-gray-300 after:content-['_↗']"><Link href="/"></Link>Location</span>
            </ul>
                </nav>
            </div>
        </section>
    );
}   