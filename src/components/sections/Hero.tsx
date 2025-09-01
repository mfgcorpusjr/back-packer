import heroImg from "@/assets/images/hero.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex justify-center items-center bg-no-repeat bg-cover bg-center p-8"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-cyan-100 text-5xl md:text-6xl font-bold leading-16 mb-4">
          Your ultimate resource for seeing the world
        </h1>
        <p className="text-white text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
    </section>
  );
}
