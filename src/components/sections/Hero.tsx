import heroImg from "@/assets/images/hero.jpg";

export default function Hero() {
  return (
    <div
      className="flex justify-center items-center h-screen bg-no-repeat bg-cover bg-center p-8"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="text-white text-5xl md:text-6xl text-center font-bold leading-16 mb-4">
          Your ultimate resource for seeing the world
        </h1>
        <p className="text-white text-xl text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
    </div>
  );
}
