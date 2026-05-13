import { NextResponse } from "next/server";

const footerData = {
  brand: {
    name: "Ioannis Lafiotis",
    tagline:
      "Full Stack Software Engineer building scalable backend systems, cloud-native platforms, and production observability.",
    socialLinks: [
      {
        icon: "/images/home/footerSocialIcon/linkedin.svg",
        dark_icon: "/images/home/footerSocialIcon/linkedin_dark.svg",
        link: "https://www.linkedin.com/in/jannis-lafiotis-819ba6169/",
      },
      {
        icon: "/images/home/footerSocialIcon/github.svg",
        dark_icon: "/images/home/footerSocialIcon/github_dark.svg",
        link: "https://github.com/ioannislafiotis",
      },
    ],
  },
  sitemap: {
    name: "Sitemap",
    links: [
      { name: "Contact me", url: "/contact" },
      { name: "About", url: "/#aboutme" },
      { name: "Projects", url: "/#projects" },
      { name: "Skills", url: "/#techstack" },
    ],
  },
  contactDetails: {
    name: "Contact Details",
    address: "Cologne, Germany",
    email: "jannis.lafiotis@gmail.com",
    phone: "+49 1573 4461897",
  },
  copyright: "©2026 Ioannis Lafiotis. All Rights Reserved",
};

export const GET = async () => {
  return NextResponse.json({
    footerData,
  });
};
