'use client'

import { Search, TextAlignJustify, X } from 'lucide-react'
import Link from 'next/link'
import { type MouseEvent, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import SearchForm from './SearchForm'
import { scrollToSection } from './SectionLink'
import { useActiveSection } from './useActiveSection'

const sectionLinks = [
  { id: 'collection', label: 'สินค้า' },
  { id: 'projects', label: 'ผลงาน' },
  { id: 'location', label: 'แวะมาหาเรา' },
  { id: 'faq', label: 'คำถามที่พบบ่อย' },
  { id: 'contact', label: 'ติดต่อ' },
] as const

const sectionIds = sectionLinks.map(({ id }) => id)

const Header = () => {
  const [openPanel, setOpenPanel] = useState<'menu' | 'search' | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const searchButtonRef = useRef<HTMLButtonElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const activeSection = useActiveSection(sectionIds)
  const isMenuOpen = openPanel === 'menu'
  const isSearchOpen = openPanel === 'search'

  const closePanel = () => setOpenPanel(null)

  const toggleSearch = () => {
    // Focus inside the tap itself, or iOS will not open the keyboard.
    flushSync(() => setOpenPanel(isSearchOpen ? null : 'search'))
    searchInputRef.current?.focus()
  }

  useEffect(() => {
    if (!openPanel) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenPanel(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [openPanel])

  const handleSectionLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    closePanel()
    scrollToSection(event, sectionId)
  }

  return (
    <header
      ref={headerRef}
      className="relative mx-auto max-w-7xl px-3 py-3 sm:px-8 sm:py-5 lg:px-10"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && openPanel) {
          const opener = isMenuOpen ? menuButtonRef : searchButtonRef
          closePanel()
          opener.current?.focus()
        }
      }}
    >
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          aria-label="โชควาสนา หินจัดสวนกาญฯ"
          className="group flex shrink-0 flex-col items-center text-ink-warm transition-colors hover:text-accent-strong"
        >
          <span className="font-serif text-[1.2rem] font-bold leading-none text-accent transition-colors group-hover:text-accent-hover sm:text-[1.6rem]">
            โชควาสนา
          </span>
          <span className="mt-1 flex items-center gap-1 whitespace-nowrap text-[11px] font-medium leading-none text-ink-soft sm:gap-2">
            <span aria-hidden="true" className="h-px w-4 bg-rule sm:w-7" />
            หินจัดสวนกาญฯ
            <span aria-hidden="true" className="h-px w-4 bg-rule sm:w-7" />
          </span>
        </Link>

        <nav aria-label="เมนูหลัก" className="hidden items-center gap-5 text-sm text-ink-soft lg:flex xl:gap-8">
          {sectionLinks.map(({ id, label }) => {
            const isActive = activeSection === id
            return (
              <Link
                key={id}
                href={`/#${id}`}
                onClick={(event) => handleSectionLinkClick(event, id)}
                aria-current={isActive ? 'location' : undefined}
                className={`border-b-2 pb-0.5 transition-colors hover:text-ink ${
                  isActive
                    ? 'border-accent-strong font-semibold text-ink'
                    : 'border-transparent'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <SearchForm compact className="hidden w-44 lg:flex xl:w-60" />
          <button
            ref={searchButtonRef}
            type="button"
            aria-label={isSearchOpen ? 'ปิดช่องค้นหา' : 'เปิดช่องค้นหา'}
            aria-expanded={isSearchOpen}
            aria-controls="mobile-search"
            onClick={toggleSearch}
            className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-warm transition-colors before:absolute before:-inset-1 hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong lg:hidden"
          >
            {isSearchOpen ? <X size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
          </button>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full bg-ink px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong sm:px-4"
          >
            สอบถามสินค้า
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenPanel(isMenuOpen ? null : 'menu')}
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-warm transition-colors hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong lg:hidden"
          >
           {!isMenuOpen ? <TextAlignJustify /> :<X/>}
          </button>
        </div>
      </div>

      <div
        id="mobile-search"
        className={`${isSearchOpen ? 'block' : 'hidden'} absolute left-3 right-3 top-[calc(100%-0.25rem)] z-50 rounded-lg border border-line bg-canvas p-2 shadow-lg sm:left-auto sm:right-8 sm:w-80 lg:hidden`}
      >
        <SearchForm inputRef={searchInputRef} onSearch={closePanel} />
      </div>

      <nav
        id="mobile-navigation"
        aria-label="เมนูหลักบนมือถือ"
        className={`${isMenuOpen ? 'grid' : 'hidden'} absolute left-3 right-3 top-[calc(100%-0.25rem)] z-50 gap-1 rounded-lg border border-line bg-canvas p-2 text-sm text-ink-soft shadow-lg sm:left-auto sm:right-8 sm:w-64 lg:hidden`}
      >
        {sectionLinks.map(({ id, label }) => (
          <Link
            key={id}
            href={`/#${id}`}
            onClick={(event) => handleSectionLinkClick(event, id)}
            aria-current={activeSection === id ? 'location' : undefined}
            className={`rounded-md px-3 py-3 transition-colors hover:bg-sand hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-strong ${
              activeSection === id ? 'bg-sand font-semibold text-ink' : ''
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header
