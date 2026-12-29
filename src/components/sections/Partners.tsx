
"use client";

import Image from "next/image";

const clients = [
 
  {
    name: "Mochive IT Solutions",
    src: "/assets/partners/mochive.png",
    width: 220,
    height: 180,
    className: "h-20 w-36 sm:h-24 sm:w-44",
  },
     {
    name: "Quantamard",
    src: "/assets/partners/quantumard-.webp",
    width: 200,
    height: 180,
    className: "h-26 w-36 sm:h-34 sm:w-44",
  },
  {
    name: "Amoha",
    src: "/assets/partners/amoha.webp",
    width: 300,
    height: 100,
    className: "h-12 w-44 sm:h-20 sm:w-52",
    dark: true,
  },
 
  {
    name: "Sitecraftix",
    src: "/assets/partners/sitecraftixs.png",
    width: 300,
    height: 100,
    className: "h-12 w-44 sm:h-44 sm:w-52",
  },
];

export default function Partners() {
  return (
    <section className=" px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:pb-0 lg:pt-15">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-8 lg:gap-10">
          {clients.map((client) => (
            <div
              key={client.name}
              className={`group flex h-24 items-center justify-center transition-transform duration-300 hover:scale-105 sm:h-28 ${
                client.dark ? "rounded-lg px-3" : ""
              }`}
            >
              <Image
                src={client.src}
                alt={client.name}
                width={client.width}
                height={client.height}
                className={`${client.className} object-contain grayscale transition-all  duration-500 ease-in-out group-hover:grayscale-0`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
