import { Icon } from '@iconify-icon/react';

import { techIcons } from "@utils/techIcons"

const TechStack = ({ className = "" }) => {
  return (
    <div className="flex gap-5 items-center">
      {
        techIcons.map((item, i) => (
          <iconify-icon key={i} icon={item.icon} width="100%" height="100%" className={`size-13 rounded-xl nth-[2]:size-10.5 nth-[2]:bg-[#262B3B] nth-[2]:p-1.5 nth-[2]:box-content nth-[2]:-translate-y-8 nth-[3]:-translate-y-8 ${className}`}></iconify-icon>
        ))
      }
    </div>
  )
}

export default TechStack
