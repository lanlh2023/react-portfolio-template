import "./PortfolioSearchBar.scss"
import React, { useId, useRef } from 'react'

/**
 * Search input shown between the category filter and the portfolio grid.
 *
 * Controlled component: parent owns the query string and feeds the debounced value
 * to the filter. Includes a clear button that empties the field and restores focus,
 * plus aria-controls / aria-label wiring so screen readers can announce updates.
 *
 * @param {string} value - current input value (controlled)
 * @param {(next: string) => void} onChange
 * @param {string} placeholder
 * @param {string} ariaLabel
 * @param {string} resultsRegionId - id of the live region the input controls
 * @param {string} clearLabel
 * @returns {JSX.Element}
 */
function PortfolioSearchBar({
    value,
    onChange,
    placeholder = "Search by title, tag, or description...",
    ariaLabel = "Search portfolio projects",
    resultsRegionId,
    clearLabel = "Clear search",
}) {
    const inputId = useId()
    const inputRef = useRef(null)

    const handleClear = () => {
        onChange("")
        inputRef.current?.focus()
    }

    return (
        <div className="portfolio-search-bar">
            <label htmlFor={inputId} className="portfolio-search-bar-label visually-hidden">
                {ariaLabel}
            </label>
            <div className="portfolio-search-bar-control">
                <span className="portfolio-search-bar-icon" aria-hidden="true">
                    <i className="fa-solid fa-magnifying-glass"/>
                </span>
                <input
                    ref={inputRef}
                    id={inputId}
                    type="search"
                    className="portfolio-search-bar-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    aria-controls={resultsRegionId}
                    autoComplete="off"
                    spellCheck="false"
                />
                {value && (
                    <button
                        type="button"
                        className="portfolio-search-bar-clear"
                        aria-label={clearLabel}
                        onClick={handleClear}
                    >
                        <i className="fa-solid fa-xmark" aria-hidden="true"/>
                    </button>
                )}
            </div>
        </div>
    )
}

export default PortfolioSearchBar
