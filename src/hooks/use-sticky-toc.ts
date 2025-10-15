/**
 * 智能目录固定 Hook
 * 当个人信息卡片滚出视窗后，目录卡片固定在当前位置
 * 
 * @author xxh
 * @date 2025-09-28
 */

import { useState, useEffect, useRef } from 'react'

interface UseStickyTocOptions {
  /** 个人信息卡片的引用 */
  userProfileRef: React.RefObject<HTMLElement | null>
  /** 偏移量，用于调整固定位置 */
  offset?: number
}

export function useStickyToc({ userProfileRef, offset = 20 }: UseStickyTocOptions) {
  const [isSticky, setIsSticky] = useState(false)
  const [stickyTop, setStickyTop] = useState(0)
  const tocRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!userProfileRef.current || !tocRef.current) return

      const userProfileRect = userProfileRef.current.getBoundingClientRect()
      const tocRect = tocRef.current.getBoundingClientRect()
      
      // 当个人信息卡片完全滚出视窗顶部时，固定目录
      const shouldBeSticky = userProfileRect.bottom <= 0

      if (shouldBeSticky && !isSticky) {
        // 记录目录当前的位置，作为固定位置
        const currentTop = window.pageYOffset + tocRect.top
        setStickyTop(Math.max(offset, currentTop - window.pageYOffset))
        setIsSticky(true)
      } else if (!shouldBeSticky && isSticky) {
        // 个人信息卡片重新进入视窗，取消固定
        setIsSticky(false)
      }
    }

    // 监听滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // 初始检查
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [userProfileRef, isSticky, offset])

  return {
    tocRef,
    isSticky,
    stickyTop,
    stickyStyle: isSticky ? {
      position: 'fixed' as const,
      top: `${stickyTop}px`,
      width: tocRef.current?.offsetWidth || 'auto',
      zIndex: 10
    } : {}
  }
}