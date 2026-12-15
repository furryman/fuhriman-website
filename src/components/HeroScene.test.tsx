import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import HeroScene from './HeroScene'

describe('HeroScene', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('observes visibility and disconnects on unmount', () => {
    let callback: IntersectionObserverCallback | undefined
    const disconnect = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(function (this: IntersectionObserver, cb: IntersectionObserverCallback) {
        callback = cb
        return { observe: vi.fn(), disconnect, unobserve: vi.fn(), takeRecords: () => [] }
      })
    )
    const { unmount } = render(<HeroScene />)
    expect(callback).toBeDefined()
    act(() => {
      callback?.(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    })
    expect(screen.getByRole('img')).toBeInTheDocument()
    unmount()
    expect(disconnect).toHaveBeenCalled()
  })

  it('renders without crashing', () => {
    const { container } = render(<HeroScene />)
    expect(container).toBeInTheDocument()
  })

  it('has an accessible label and role', () => {
    render(<HeroScene />)
    expect(screen.getByLabelText(/k8s cluster/i)).toBeInTheDocument()
    expect(screen.getByRole('img')).toBeInTheDocument()
  })
})
