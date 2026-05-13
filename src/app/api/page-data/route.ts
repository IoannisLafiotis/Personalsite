import { NextResponse } from "next/server";
import {
  techIcon,
  expertise,
  projects,
  insightTag,
  techStack,
} from "@/app/types/menu";

const techIconList: techIcon[] = [
  {
    image: "/images/home/techIcons/typescript.svg",
    darkImg: "/images/home/techIcons/typescript-darkicon.svg",
    title: "TypeScript",
  },
  {
    image: "/images/home/techIcons/nextjs.svg",
    darkImg: "/images/home/techIcons/nextjs-darkicon.svg",
    title: "Next.js",
  },
  {
    image: "/images/home/techIcons/javascript.svg",
    darkImg: "/images/home/techIcons/javascript-darkicon.svg",
    title: "JavaScript",
  },
  {
    image: "/images/home/techIcons/reactjs.svg",
    darkImg: "/images/home/techIcons/reactjs-darkicon.svg",
    title: "React",
  },
  {
    image: "/images/home/techIcons/javascript.svg",
    darkImg: "/images/home/techIcons/javascript-darkicon.svg",
    title: "Kubernetes",
  },
  {
    image: "/images/home/techIcons/typescript.svg",
    darkImg: "/images/home/techIcons/typescript-darkicon.svg",
    title: "Spring Boot",
  },
  {
    image: "/images/home/techIcons/github.svg",
    darkImg: "/images/home/techIcons/github-darkicon.svg",
    title: "GitHub",
  },
  {
    image: "/images/home/techIcons/aws.svg",
    darkImg: "/images/home/techIcons/aws-darkicon.svg",
    title: "AWS",
  },
  {
    image: "/images/home/techIcons/html.svg",
    darkImg: "/images/home/techIcons/html-darkicon.svg",
    title: "PostgreSQL",
  },
  {
    image: "/images/home/techIcons/css.svg",
    darkImg: "/images/home/techIcons/css-darkicon.svg",
    title: "Docker",
  },
  {
    image: "/images/home/techIcons/shopify.svg",
    darkImg: "/images/home/techIcons/shopify-darkicon.svg",
    title: "Terraform",
  },
  {
    image: "/images/home/techIcons/wordpress.svg",
    darkImg: "/images/home/techIcons/wordpress-darkicon.svg",
    title: "Grafana",
  },
];

const expertiseList: expertise[] = [
  {
    image: "/images/home/innovation/brand.svg",
    title: "Backend\nArchitecture",
    bg_color: "bg-purple/20",
    txt_color: "text-purple",
  },
  {
    image: "/images/home/innovation/digitalmarketing.svg",
    title: "Cloud Native\nPlatforms",
    bg_color: "bg-blue/20",
    txt_color: "text-blue",
  },
  {
    image: "/images/home/innovation/uiux.svg",
    title: "Microservices\nDesign",
    bg_color: "bg-orange/20",
    txt_color: "text-orange",
  },
  {
    image: "/images/home/innovation/analitics.svg",
    title: "Performance &\nOptimization",
    bg_color: "bg-green/20",
    txt_color: "text-green",
  },
  {
    image: "/images/home/innovation/webdevp.svg",
    title: "Observability &\nAutomation",
    bg_color: "bg-pink/20",
    txt_color: "text-pink",
  },
];

const projectsList: projects[] = [
  {
    image: "/images/home/onlinePresence/online_img_1.png",
    title: "GIS Platform for Optical Fiber Networks",
    tag: ["Geospatial APIs", "Network Planning"],
    link: "mailto:jannis.lafiotis@gmail.com",
  },
  {
    image: "/images/home/onlinePresence/online_img_2.jpg",
    title: "Large-scale eCommerce Platform",
    tag: ["Java 17", "AWS & PostgreSQL"],
    link: "mailto:jannis.lafiotis@gmail.com",
  },
  {
    image: "/images/home/onlinePresence/online_img_3.png",
    title: "Virtual Identity Platform",
    tag: ["Spring Boot", "Kubernetes"],
    link: "mailto:jannis.lafiotis@gmail.com",
  },
  {
    image: "/images/home/onlinePresence/online_img_4.png",
    title: "Shopizer Microservices Migration",
    tag: ["OpenTelemetry", "Terraform"],
    link: "mailto:jannis.lafiotis@gmail.com",
  },
];

const insightTagList: insightTag[] = [
  {
    image: "/images/home/result/creativity.svg",
    name: "Clean Architecture",
    bg_color: "bg-purple/20",
    txt_color: "text-purple",
  },
  {
    image: "/images/home/result/innovation.svg",
    name: "Automation",
    bg_color: "bg-blue/20",
    txt_color: "text-blue",
  },
  {
    image: "/images/home/result/strategy.svg",
    name: "System Design",
    bg_color: "bg-orange/20",
    txt_color: "text-orange",
  },
];

const techStackList: techStack[] = [
  {
    image: "/images/home/techStack/reactjs.svg",
    darkImg: "/images/home/techStack/reactjs-darkicon.svg",
    title: "React",
  },
  {
    image: "/images/home/techStack/nextjs.svg",
    darkImg: "/images/home/techStack/nextjs-darkicon.svg",
    title: "Next.js",
  },
  {
    image: "/images/home/techStack/php.svg",
    darkImg: "/images/home/techStack/php-darkicon.svg",
    title: "Java",
  },
  {
    image: "/images/home/techStack/tailwind.svg",
    darkImg: "/images/home/techStack/tailwind-darkicon.svg",
    title: "Spring Boot",
  },
  {
    image: "/images/home/techStack/javascript.svg",
    darkImg: "/images/home/techStack/javascript-darkicon.svg",
    title: "JavaScript",
  },
  {
    image: "/images/home/techStack/typescript.svg",
    darkImg: "/images/home/techStack/typescript-darkicon.svg",
    title: "TypeScript",
  },
  {
    image: "/images/home/techStack/github.svg",
    darkImg: "/images/home/techStack/github-darkicon.svg",
    title: "GitHub",
  },
  {
    image: "/images/home/techStack/aws.svg",
    darkImg: "/images/home/techStack/aws-darkicon.svg",
    title: "AWS",
  },
  {
    image: "/images/home/techStack/html.svg",
    darkImg: "/images/home/techStack/html-darkicon.svg",
    title: "PostgreSQL",
  },
  {
    image: "/images/home/techStack/css.svg",
    darkImg: "/images/home/techStack/css-darkicon.svg",
    title: "Docker",
  },
  {
    image: "/images/home/techStack/googlecloud.svg",
    darkImg: "/images/home/techStack/googlecloud-darkicon.svg",
    title: "Google Cloud",
  },
  {
    image: "/images/home/techStack/vscode.svg",
    darkImg: "/images/home/techStack/vscode-darkicon.svg",
    title: "Kubernetes",
  },
  {
    image: "/images/home/techStack/firebase.svg",
    darkImg: "/images/home/techStack/firebase-darkicon.svg",
    title: "Terraform",
  },
  {
    image: "/images/home/techStack/postmanapi.svg",
    darkImg: "/images/home/techStack/postmanapi-darkicon.svg",
    title: "Redis",
  },
  {
    image: "/images/home/techStack/graphql.svg",
    darkImg: "/images/home/techStack/graphql-darkicon.svg",
    title: "Kafka",
  },
  {
    image: "/images/home/techStack/shopify.svg",
    darkImg: "/images/home/techStack/shopify-darkicon.svg",
    title: "Grafana",
  },
  {
    image: "/images/home/techStack/wordpress.svg",
    darkImg: "/images/home/techStack/wordpress-darkicon.svg",
    title: "OpenTelemetry",
  },
];

export const GET = async () => {
  return NextResponse.json({
    techIconList,
    expertiseList,
    projectsList,
    insightTagList,
    techStackList,
  });
};
