// Local inline logos (no remote images). Decorative; the button text names the service.
export function SupportIcon({ id }: { id: 'paypal' | 'bmc' }) {
    if (id === 'paypal') {
        return (
            <svg className="support-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path fill="#003087" d="M7.1 21.5H3.9a.5.5 0 0 1-.5-.6L6 3.6a.8.8 0 0 1 .8-.7h6.4c2.9 0 4.8 1.6 4.4 4.3-.5 3.3-2.8 5-6 5H9.3a.8.8 0 0 0-.8.7l-.9 5.9z" />
                <path fill="#009cde" d="M19.6 8.4c.5 2.6-1.1 5.8-5.1 5.8h-2a.8.8 0 0 0-.8.7l-.8 5a.5.5 0 0 0 .5.6h2.7a.7.7 0 0 0 .7-.6l.7-4.1a.7.7 0 0 1 .7-.6h1.2c3 0 4.9-1.5 5.4-4.4.2-1.2-.1-2.1-.8-2.8-.4-.4-1-.6-1.7-.7.1.5.1 1 .1 1.1z" />
            </svg>
        );
    }
    return (
        <svg className="support-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path fill="#FFDD00" stroke="#0d0c22" strokeWidth="1.2" strokeLinejoin="round" d="M5 8h13l-1.3 11.5a1.5 1.5 0 0 1-1.5 1.3H7.8a1.5 1.5 0 0 1-1.5-1.3L5 8z" />
            <path fill="none" stroke="#0d0c22" strokeWidth="1.2" strokeLinecap="round" d="M18 10h1.2a2 2 0 0 1 0 4H17.5" />
            <path fill="#0d0c22" d="M4 5.5h15a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z" />
        </svg>
    );
}
