'use client'

import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { FormEvent, Ref } from 'react'
import { collectionSearch } from '@/app/lib/collection-params'
import { goToSection } from './SectionLink'

type SearchFormProps = {
  /** Icon-only submit button inside the field, for the header row. */
  compact?: boolean
  inputRef?: Ref<HTMLInputElement>
  className?: string
  onSearch?: () => void
}

/** Puts the search term in the URL; the product section does the filtering. */
export default function SearchForm({
  compact = false,
  inputRef,
  className = '',
  onSearch,
}: SearchFormProps) {
  const router = useRouter()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const input = form.elements.namedItem('q') as HTMLInputElement
    const query = input.value.trim()
    if (!query) return

    // The product section shows the active term, so the field starts over.
    form.reset()
    input.blur()
    onSearch?.()

    const search = collectionSearch(null, 1, query)
    if (window.location.pathname === '/') goToSection('collection', search)
    else router.push(`/${search}#collection`)
  }

  return (
    <form
      role="search"
      action="/#collection"
      onSubmit={handleSubmit}
      className={`flex items-center gap-2 ${className}`}
    >
      <div className="relative min-w-0 flex-1">
        <input
          ref={inputRef}
          type="search"
          name="q"
          maxLength={60}
          enterKeyHint="search"
          aria-label="ค้นหาสินค้า"
          placeholder={compact ? 'ค้นหาหิน' : 'ค้นหาหิน เช่น หินกาบดำ'}
          className={`h-11 w-full appearance-none rounded-full border border-line bg-surface pl-4 text-ink placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong ${
            compact ? 'pr-11 text-sm' : 'pr-4 text-base'
          }`}
        />
        {compact && (
          <button
            type="submit"
            aria-label="ค้นหา"
            className="absolute right-0 top-0 flex size-11 items-center justify-center rounded-full text-ink-warm transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-strong"
          >
            <Search size={17} aria-hidden="true" />
          </button>
        )}
      </div>
      {!compact && (
        <button
          type="submit"
          className="h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
        >
          ค้นหา
        </button>
      )}
    </form>
  )
}
