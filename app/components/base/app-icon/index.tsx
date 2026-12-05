import type { FC } from 'react'
import classNames from 'classnames'
import style from './style.module.css'
import Image from 'next/image'
export interface AppIconProps {
  size?: 'xs' | 'tiny' | 'small' | 'medium' | 'large'
  rounded?: boolean
  icon?: string
  background?: string
  className?: string
}

const AppIcon: FC<AppIconProps> = ({
  size = 'medium',
  rounded = false,
  background,
  className,
}) => {
  return (
    <span
      className={classNames(
        style.appIcon,
        size !== 'medium' && style[size],
        rounded && style.rounded,
        className ?? '',
      )}
      style={{
        background,
      }}
    >
            <Image
        src="/777972A6-C0A4-4FB5-9CCC-D0FFD4CDA612.png"
        alt="Epixs"
        width={32}
        height={32}
        className="object-contain"
      />
    </span>
  )
}

export default AppIcon
