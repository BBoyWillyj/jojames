import Image from "next/image";
import Link from "next/link";
import React from "react";

const projects = [
  { id: 1, image: "/projects/project-1.jpeg", href: "/projects/1" },
  { id: 2, image: "/projects/project-2.jpeg", href: "/projects/2" },
  { id: 3, image: "/projects/project-3.jpeg", href: "/projects/3" },
  { id: 4, image: "/projects/project-4.jpeg", href: "/projects/4" },
];

export default function ProjectGrid() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((p) => (
          <Link key={p.id} href={p.href} className="group block overflow-hidden rounded shadow">
            <div className="relative w-full h-56">
              <Image
                src={p.image}
                alt="title"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            {/* <div className="p-4 bg-white">
              <h3 className="font-bold text-sm uppercase">{p.title}</h3>
            </div> */}
          </Link>
        ))}
      </div>
    </section>
  );
}