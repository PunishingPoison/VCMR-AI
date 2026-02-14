import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Spotlight } from "@/components/ui/Spotlight";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { TextReveal } from "@/components/ui/TextReveal";
import { Pricing } from "@/components/Pricing";
import { About } from "@/components/About";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Bot, Zap, Lock, Globe, Code, Cpu, ArrowRight } from "lucide-react";

export default function Home() {
  const testimonials = [
    {
      quote: "This AI platform has completely transformed how we handle customer support. It's incredibly fast and accurate.",
      name: "Sarah Chen",
      title: "CTO at TechFlow",
    },
    {
      quote: "The VCMR integration provides reasoning capabilities we couldn't find anywhere else.",
      name: "Michael Ross",
      title: "Lead Engineer",
    },
    {
      quote: "Beautiful interface and seamless API. The definitive way to build AI apps.",
      name: "Jessica Wu",
      title: "Product Manager",
    },
    {
      quote: "The streaming response time is basically instantaneous. Game changer.",
      name: "David Kim",
      title: "Founder, AI Labs",
    },
  ];

  const SkeletonOne = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 relative overflow-hidden group">
      <div className="absolute inset-0 bg-grid-white/[0.05]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Cpu className="h-20 w-20 text-white/10 group-hover:text-white/20 transition-colors" />
      </div>
    </div>
  );

  const SkeletonTwo = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-[50px] group-hover:bg-green-500/30 transition-colors" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[50px] group-hover:bg-blue-500/30 transition-colors" />
      <div className="h-full w-full flex items-center justify-center">
        <Zap className="h-10 w-10 text-white/20 group-hover:text-white/50 transition-colors animate-pulse" />
      </div>
    </div>
  );

  const SkeletonThree = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-white/[0.2]" />
      <div className="absolute left-0 top-0 h-full w-full bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="h-full w-full flex items-center justify-center relative z-10">
        <Lock className="h-12 w-12 text-white/20" />
      </div>
    </div>
  );

  const SkeletonFour = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 relative overflow-hidden">
      {/* Map-like abstract pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
        backgroundSize: "20px 20px"
      }}></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Globe className="h-20 w-20 text-white/5 animate-[spin_10s_linear_infinite]" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      <Navbar />

      {/* Hero Section with Spotlight */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center md:px-20">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white">
          {/* Abstract background shape for spotlight */}
          <div className="h-full w-full bg-black" />
        </Spotlight>

        <div className="z-10 max-w-5xl">
          <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-400 backdrop-blur-xl">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
            Powered by VCMR
          </div>
          <h1 className="mb-8 text-6xl font-bold tracking-tighter md:text-9xl bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent">
            Intelligence,<br /> Refined.
          </h1>
          <p className="mb-12 text-lg text-gray-400 md:text-2xl max-w-2xl mx-auto">
            Experience the next evolution of AI. <br className="hidden md:block" />
            Built for those who demand precision, speed, and elegance.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/chat">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full">
                Start Chatting <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5">
              Documentation
            </Button>
          </div>
        </div>

        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-black bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </section>

      {/* Text Reveal Section */}
      <section className="bg-black">
        <TextReveal text="Unleash the power of VCMR on your data." className="bg-black" />
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="py-24 bg-black px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-white mb-4">
            Everything you need.
          </h2>
          <p className="text-gray-400 text-lg">
            A complete suite of tools built for the modern AI workflow.
          </p>
        </div>
        <BentoGrid>
          <BentoGridItem
            title="VCMR Engine Powered"
            description="Leveraging state-of-the-art inference microservices."
            header={<SkeletonOne />}
            icon={<Cpu className="h-4 w-4 text-neutral-500" />}
            className="md:col-span-2"
          />
          <BentoGridItem
            title="Real-time Streaming"
            description="Low latency token streaming for instant feedback."
            header={<SkeletonTwo />}
            icon={<Zap className="h-4 w-4 text-neutral-500" />}
            className="md:col-span-1"
          />
          <BentoGridItem
            title="Secure & Private"
            description="Your data is encrypted and never used for training."
            header={<SkeletonThree />}
            icon={<Lock className="h-4 w-4 text-neutral-500" />}
            className="md:col-span-1"
          />
          <BentoGridItem
            title="Global Edge Network"
            description="Deployed across 35+ regions for maximum availability."
            header={<SkeletonFour />}
            icon={<Globe className="h-4 w-4 text-neutral-500" />}
            className="md:col-span-2"
          />
        </BentoGrid>
      </section>

      {/* Pricing Section */}
      <Pricing />

      {/* Infinite Marquee Testimonials */}
      <section className="py-20 bg-black overflow-hidden flex flex-col items-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-4xl text-white mb-10">
          Trusted by innovators.
        </h2>
        <InfiniteMarquee items={testimonials} direction="right" speed="slow" />
      </section>

      {/* About Section */}
      <About />

      {/* CTA Section */}
      <section className="py-32 bg-black text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-50" />
        <div className="relative z-10 container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Ready to build the future?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of developers building enterprise-grade AI applications today.
          </p>
          <Link href="/chat">
            <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-gray-200">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
