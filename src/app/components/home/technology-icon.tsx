import type { IconType } from 'react-icons'
import { FaGithub, FaJava } from 'react-icons/fa'
import {
  SiAmazonwebservices,
  SiApachekafka,
  SiDocker,
  SiGooglecloud,
  SiGrafana,
  SiJavascript,
  SiKubernetes,
  SiNextdotjs,
  SiOpentelemetry,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si'

const technologyIcons: Record<string, { Icon: IconType; color: string }> = {
  AWS: { Icon: SiAmazonwebservices, color: '#FF9900' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  GitHub: { Icon: FaGithub, color: '#181717' },
  'Google Cloud': { Icon: SiGooglecloud, color: '#4285F4' },
  Grafana: { Icon: SiGrafana, color: '#F46800' },
  Java: { Icon: FaJava, color: '#E76F00' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  Kafka: { Icon: SiApachekafka, color: '#231F20' },
  Kubernetes: { Icon: SiKubernetes, color: '#326CE5' },
  'Next.js': { Icon: SiNextdotjs, color: '#000000' },
  OpenTelemetry: { Icon: SiOpentelemetry, color: '#000000' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  React: { Icon: SiReact, color: '#61DAFB' },
  Redis: { Icon: SiRedis, color: '#FF4438' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  Terraform: { Icon: SiTerraform, color: '#844FBA' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
}

type TechnologyIconProps = {
  title: string
  className?: string
}

const TechnologyIcon = ({ title, className = 'size-12' }: TechnologyIconProps) => {
  const match = technologyIcons[title]

  if (!match) {
    return (
      <span className={`${className} grid place-items-center rounded-full bg-dark_black text-white text-sm font-semibold`}>
        {title.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  const { Icon, color } = match

  return <Icon aria-hidden='true' className={className} style={{ color }} />
}

export default TechnologyIcon
