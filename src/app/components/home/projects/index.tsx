"use client";
import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function Projects() {
  const [projectsList, setprojectsList] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/page-data");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setprojectsList(data?.projectsList);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <section id="projects">
      <div className="2xl:py-20 py-11">
        <div className="container">
          <div className="flex flex-col justify-center items-center gap-10 md:gap-20">
            <div className="max-w-xl text-center">
              <h2>
                My
                <span className="instrument-font italic font-normal dark:text-white/70">
                  {" "}
                  Projects
                </span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-x-6 gap-y-8">
              {projectsList?.map((items: any, index: any) => {
                return (
                  <div
                    key={index}
                    className="group flex flex-col gap-6 cursor-pointer"
                  >
                    <div className="relative ">
                      {/* Overlay div */}
                      <Link
                        href={items.link || "mailto:jannis.lafiotis@gmail.com"}
                        target={
                          items.link?.startsWith("http") ? "_blank" : undefined
                        }
                        className="absolute top-0 left-0 bg-black/50 w-full h-full rounded-2xl hidden group-hover:flex"
                      >
                        <span className="flex justify-end p-5 w-full">
                          <Icon
                            icon="icon-park-solid:circle-right-up"
                            width="20"
                            height="20"
                            style={{ color: "black" }}
                          />
                        </span>
                      </Link>
                    </div>

                    <div className="flex flex-col items-start gap-4">
                      <h5 className="group-hover:text-purple_blue">
                        {items.title}
                      </h5>
                      <div className="flex gap-3">
                        {items.tag?.map((tag: any, index: number) => (
                          <p
                            key={index}
                            className="text-sm border border-dark_black/10 dark:border-white/50 w-fit py-1.5 px-4 rounded-full hover:bg-dark_black hover:text-white"
                          >
                            {tag}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
