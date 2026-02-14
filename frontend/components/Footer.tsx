import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="border-t border-white/5 bg-background py-12">
            <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-20">
                <div className="text-sm text-gray-500">
                    © {new Date().getFullYear()} AI SaaS Platform. All rights reserved.
                </div>
                <div className="flex gap-6">
                    <Link href="#" className="text-sm text-gray-500 hover:text-white">
                        Privacy
                    </Link>
                    <Link href="#" className="text-sm text-gray-500 hover:text-white">
                        Terms
                    </Link>
                    <Link href="#" className="text-sm text-gray-500 hover:text-white">
                        Twitter
                    </Link>
                </div>
            </div>
        </footer>
    );
};
