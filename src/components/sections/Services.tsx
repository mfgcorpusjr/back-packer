import Title from "@/components/Title";

import { services } from "@/data";

export default function Services() {
  return (
    <div className="bg-gray-100">
      <section id="services" className="section py-20">
        <Title title="Our" subTitle="Services" />

        <div className="flex flex-col md:flex-row gap-8">
          {services.map(({ id, icon: Icon, title, text }) => (
            <div key={id} className="flex items-center gap-4">
              <div className="p-3 bg-cyan-500 flex justify-center items-center">
                <Icon className="text-cyan-900 text-4xl" />
              </div>
              <div className="space-y-1">
                <div className="font-semibold">{title}</div>
                <div className="text-gray-400">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
