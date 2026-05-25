import { describe, expect, it } from 'vitest'
import { filterItemsByQuery } from '../portfolioSearch.js'

const items = [
    {
        id: 1,
        categoryId: 'category_apps',
        locales: {
            title: 'BrainPulse',
            text: 'A RESTful API backend built with Node.js for real-time event handling.',
            tags: ['API', 'REST', 'Backend'],
        },
    },
    {
        id: 2,
        categoryId: 'category_apps',
        locales: {
            title: 'MailM8',
            text: 'A cross-platform email client built with Flutter.',
            tags: ['Flutter', 'E-mail', 'Communication'],
        },
    },
    {
        id: 3,
        categoryId: 'category_web',
        locales: {
            title: 'SmartCash',
            text: 'A finance dashboard built using Next.js for budget tracking.',
            tags: ['Next.js', 'Finance', 'Money'],
        },
    },
]

describe('filterItemsByQuery', () => {
    it('returns all items when query is empty', () => {
        expect(filterItemsByQuery(items, '')).toHaveLength(3)
        expect(filterItemsByQuery(items, '   ')).toHaveLength(3)
    })

    it('matches by title (case-insensitive)', () => {
        const result = filterItemsByQuery(items, 'brainpulse')
        expect(result).toHaveLength(1)
        expect(result[0].id).toBe(1)
    })

    it('matches by tag', () => {
        const result = filterItemsByQuery(items, 'Flutter')
        expect(result).toHaveLength(1)
        expect(result[0].id).toBe(2)
    })

    it('matches by description text', () => {
        const result = filterItemsByQuery(items, 'budget')
        expect(result).toHaveLength(1)
        expect(result[0].id).toBe(3)
    })

    it('returns an empty array when nothing matches', () => {
        expect(filterItemsByQuery(items, 'nope-zz-xx')).toEqual([])
    })

    it('handles missing locale fields without throwing', () => {
        const sparse = [{ id: 99, locales: {} }, { id: 100 }]
        expect(filterItemsByQuery(sparse, 'anything')).toEqual([])
        expect(filterItemsByQuery(sparse, '')).toHaveLength(2)
    })
})
