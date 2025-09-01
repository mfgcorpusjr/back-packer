import Title from "@/components/Title";

import aboutImg from "@/assets/images/about.jpeg";

export default function About() {
  return (
    <section id="about" className="section py-20">
      <Title title="About" subTitle="Us" />

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
        <div className="flex-1 border-8 border-cyan-500">
          <img src={aboutImg} className="lg:translate-4" />
        </div>

        <div className="flex-1 space-y-4 pt-6">
          <h3 className="text-3xl font-semibold">Explore the Difference</h3>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-gray-400">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>

          <button className="px-4 py-2 bg-cyan-500  text-white tracking-wider cursor-pointer transition-colors hover:bg-cyan-600 duration-300">
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
}
