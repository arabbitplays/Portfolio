"use client"

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"

type TimelineOverlapProps = {
    className?: string
    children: ReactNode
}

const useIsomorphicLayoutEffect =
    typeof window === "undefined" ? useEffect : useLayoutEffect

/**
 * Pulls each desktop timeline block up so it starts after two thirds of the
 * previous block's height. Consecutive entries overlap a little while staying
 * in opposite columns, which keeps the zigzag compact.
 */
export function TimelineOverlap({ className, children }: TimelineOverlapProps) {
    const listRef = useRef<HTMLOListElement>(null)

    useIsomorphicLayoutEffect(() => {
        const list = listRef.current
        if (!list) return

        const desktop = window.matchMedia("(min-width: 768px)")

        const items = () =>
            Array.from(list.querySelectorAll<HTMLLIElement>(":scope > li"))
        const cards = () =>
            items().map((item) => item.querySelector<HTMLElement>("[data-timeline-card]"))

        const apply = () => {
            const listItems = items()
            const cardItems = cards()

            listItems.forEach((item, index) => {
                const previous = listItems[index - 1]
                const previousCard = cardItems[index - 1]

                if (!desktop.matches || !previous || !previousCard) {
                    item.style.marginTop = ""
                    return
                }

                const overlap = previous.offsetHeight - (previousCard.offsetHeight * 2) / 3
                item.style.marginTop = `${-overlap}px`
            })
        }

        apply()

        const observer = new ResizeObserver(apply)
        cards().forEach((card) => {
            if (card) observer.observe(card)
        })
        desktop.addEventListener("change", apply)

        return () => {
            observer.disconnect()
            desktop.removeEventListener("change", apply)
            items().forEach((item) => {
                item.style.marginTop = ""
            })
        }
    }, [])

    return (
        <ol ref={listRef} className={className}>
            {children}
        </ol>
    )
}
