import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Experience from './Experience'

describe('Experience', () => {
  it('renders the heading and all three roles', () => {
    const { container } = render(<Experience />)
    expect(screen.getByRole('heading', { name: 'Experience', level: 2 })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'DevOps Engineer' })).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Senior DevOps Engineer' })).toBeInTheDocument()
    expect(screen.getByText('CapitalROCK')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'IT Support Specialist' })).toBeInTheDocument()
    expect(screen.getByText('MasterControl')).toBeInTheDocument()
    expect(screen.getAllByText('ACD Direct')).toHaveLength(2)
    expect(screen.getByText('Nov 2021 - Nov 2025')).toBeInTheDocument()
    expect(container.querySelector('section#experience')).toBeInTheDocument()
  })

  it('renders highlight bullets for each role', () => {
    render(<Experience />)
    expect(screen.getByText(/multi-region AWS EKS clusters/i)).toBeInTheDocument()
    expect(screen.getByText(/Jenkins CI\/CD pipelines/i)).toBeInTheDocument()
    expect(screen.getByText(/Maintained and patched Windows servers/i)).toBeInTheDocument()
  })
})
