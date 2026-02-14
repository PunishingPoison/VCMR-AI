import { cn } from "@/lib/utils";

export const About = () => {
    return (
        <section id="about" className="py-24 bg-black border-t border-white/5">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-white mb-8">
                    Built for the builders.
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-12">
                    We believe that artificial intelligence should be accessible, transparent, and seamlessly integrated into every developer's workflow.
                    Our mission is to provide the most reliable, high-performance API access to the world's best open and closed-source models,
                    starting with NVIDIA's powerful NIM microservices.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <Stat label="Requests/sec" value="10k+" />
                    <Stat label="Uptime" value="99.9%" />
                    <Stat label="Team Members" value="12" />
                    <Stat label="Countries" value="35+" />
                </div>
            </div>
        </section>
    );
};

const Stat = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col items-center">
        <span className="text-3xl font-bold text-white mb-2">{value}</span>
        <span className="text-sm text-gray-500">{label}</span>
    </div>
)
