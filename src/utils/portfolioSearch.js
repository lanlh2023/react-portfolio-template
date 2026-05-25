/**
 * Filter portfolio item wrappers by a free-text query against title, tags, and description.
 *
 * The function reads each item's localized fields via `itemWrapper.locales`
 * ({ title, text, tags }), matching how `ArticleItemDataWrapper` exposes data
 * to the Portfolio components. Matching is case-insensitive and substring-based.
 *
 * @param {Array<{locales: {title?: string, text?: string, tags?: string[]}}>} items
 * @param {string} query
 * @returns {Array} items that match the query (returns the input list unchanged when query is blank)
 */
export function filterItemsByQuery(items, query) {
    if (!Array.isArray(items)) return []
    const normalized = typeof query === 'string' ? query.trim().toLowerCase() : ''
    if (!normalized) return items

    return items.filter((item) => {
        const locales = item?.locales || {}
        const title = (locales.title || '').toLowerCase()
        const text = (locales.text || '').toLowerCase()
        const tags = Array.isArray(locales.tags) ? locales.tags.join(' ').toLowerCase() : ''
        return title.includes(normalized) || text.includes(normalized) || tags.includes(normalized)
    })
}
