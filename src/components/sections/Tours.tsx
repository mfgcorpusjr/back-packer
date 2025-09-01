import { IoLocation } from "react-icons/io5";

import Title from "@/components/Title";

import { tours } from "@/data";

export default function Tours() {
  return (
    <section id="tours" className="section py-20">
      <Title title="Featured" subTitle="Tours" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className="bg-gray-50 shadow transition-transform hover:scale-105 duration-500"
          >
            <div className="relative">
              <img src={tour.image} alt={tour.title} />
              <div className="absolute bottom-0 right-0 px-2 py-1  bg-cyan-500 text-sm">
                {tour.date}
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="font-semibold">{tour.title}</div>
              <div className="text-gray-400">{tour.text}</div>
              <div className="flex justify-between items-center text-sm text-cyan-500">
                <div className="flex items-center gap-1">
                  <IoLocation className="text-xl" />
                  {tour.location}
                </div>

                <div>{tour.days} days</div>

                <div>from ${tour.price}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
