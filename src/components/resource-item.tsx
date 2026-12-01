"use client"

import * as React from "react"
import { ChevronRight } from 'lucide-react'
import { cn } from "@/lib/utils"
import { Resource } from "@/types/resource"
import { ResourceIcon } from "./resource-icon"

interface ResourceItemProps {
  resource: Resource
  level?: number
}

const rowClass = "flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-all duration-200"

export function ResourceItem({ resource, level = 0 }: ResourceItemProps) {
  const [isExpanded, setIsExpanded] = React.useState(false)
  const isFolder = resource.type === 'folder'
  const paddingLeft = `${level * 1.5 + 0.5}rem`

  const rowContent = (
    <>
      <ChevronRight
        className={cn(
          "w-4 h-4 shrink-0 transition-transform text-gray-400",
          isExpanded && "rotate-90",
          !isFolder && "invisible"
        )}
      />
      <div className="flex-shrink-0">
        <ResourceIcon type={resource.type} />
      </div>
      <span className="truncate text-gray-200 flex-1 min-w-0">{resource.name}</span>
    </>
  )

  return (
    <div className="select-none">
      {isFolder ? (
        <div
          className={cn(rowClass, "hover:bg-zinc-800")}
          style={{ paddingLeft }}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          {rowContent}
        </div>
      ) : (
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(rowClass, "hover:bg-zinc-800/50 hover:text-blue-400")}
          style={{ paddingLeft }}
        >
          {rowContent}
        </a>
      )}
      {/* Children are always rendered so every link is in the server HTML;
          collapsed folders just hide them. */}
      {resource.children && (
        <div className={cn("mt-1", !isExpanded && "hidden")}>
          {resource.children.map((child) => (
            <ResourceItem key={child.id} resource={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
