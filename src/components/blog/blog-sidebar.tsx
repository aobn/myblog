/**
 * 博客侧边栏组件
 * 
 * @author xxh
 * @date 2025-09-18
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { UserProfile } from './user-profile'
import { ArticleToc } from './article-toc'
import { useStickyToc } from '@/hooks/use-sticky-toc'

interface BlogSidebarProps {
  className?: string
  headings?: Array<{
    id: string;
    text: string;
    level: number;
  }>;
}

export function BlogSidebar({ className, headings }: BlogSidebarProps) {
  const userProfileRef = React.useRef<HTMLDivElement>(null)
  
  // 使用智能固定目录 Hook
  const { tocRef, isSticky, stickyStyle } = useStickyToc({
    userProfileRef,
    offset: 20
  })

  return (
    <aside className={cn("space-y-6", className)}>
      {/* 个人信息 */}
      <div ref={userProfileRef}>
        <UserProfile />
      </div>
      
      {/* 文章目录 - 智能固定定位 */}
      {headings && headings.length > 0 && (
        <div 
          ref={tocRef}
          style={stickyStyle}
          className={cn(
            "transition-all duration-300",
            isSticky && "shadow-lg"
          )}
        >
          <ArticleToc headings={headings} />
        </div>
      )}
    </aside>
  )
}