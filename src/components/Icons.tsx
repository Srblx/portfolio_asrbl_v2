import {
  ArrowRight as arrowRight,
  ArrowUpRight as arrowUpRight,
  Command as command,
  GitFork as github,
  Moon as moon,
  ScanLine as scanLine,
  Sun as sun,
  X as close,
} from 'lucide'
import { createElement } from 'react'
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>
type IconNode = typeof arrowRight

function Icon({ icon, ...props }: IconProps & { icon: IconNode }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {icon.map(([tag, attributes], index) => createElement(tag, { ...attributes, key: index }))}
    </svg>
  )
}

export function ArrowUpRight(props: IconProps) {
  return <Icon icon={arrowUpRight} {...props} />
}

export function ArrowRight(props: IconProps) {
  return <Icon icon={arrowRight} {...props} />
}

export function Moon(props: IconProps) {
  return <Icon icon={moon} {...props} />
}

export function Sun(props: IconProps) {
  return <Icon icon={sun} {...props} />
}

export function Close(props: IconProps) {
  return <Icon icon={close} {...props} />
}

export function Command(props: IconProps) {
  return <Icon icon={command} {...props} />
}

export function ScanLine(props: IconProps) {
  return <Icon icon={scanLine} {...props} />
}

export function Github(props: IconProps) {
  return <Icon icon={github} {...props} />
}
