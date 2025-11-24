import React from 'react'

export const NavBar = () => {
  return (
    <header>
        <nav>
            <img src="/logo.svg" alt="Apple logo" />

            <ul>
                {[
                    { label: 'Store'},
                    { label: 'Mac'},
                    { label: 'iPhone'},
                    { label: 'Watch'},
                    { label: 'Vision'},
                    { label: 'Airpods'},
                ].map((link) => (
                    <li key={link.label}>
                        <a href={link.label}>{link.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    </header>
  )
}
