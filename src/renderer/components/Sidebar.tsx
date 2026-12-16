import './Sidebar.css';
import { SUPPORT_LINKS } from '../lib/support';
import { SupportIcon } from '../lib/SupportIcon';

type View = 'daily' | 'bible' | 'search' | 'favorites' | 'plans' | 'studies' | 'settings';

interface SidebarProps {
    currentView: View;
    onNavigate: (view: View) => void;
}

const navItems: { view: View; label: string; icon: string }[] = [
    { view: 'daily', label: 'Today', icon: '☀️' },
    { view: 'bible', label: 'Bible', icon: '📖' },
    { view: 'favorites', label: 'Favorites', icon: '⭐' },
    { view: 'search', label: 'Search', icon: '🔍' },
    { view: 'plans', label: 'Plans', icon: '📚' },
    { view: 'studies', label: 'Studies', icon: '📝' },
    { view: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function Sidebar({ currentView, onNavigate }: SidebarProps) {
    return (
        <nav className="sidebar">
            <div className="sidebar-header">
                <h1 className="app-title">Bible App</h1>
            </div>
            <ul className="nav-list">
                {navItems.map((item) => (
                    <li key={item.view}>
                        <button
                            className={`nav-item ${currentView === item.view ? 'active' : ''}`}
                            onClick={() => onNavigate(item.view)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <div className="sidebar-support">
                <p className="sidebar-support-title" id="sidebar-support-title">Partner with the Bible App</p>
                <div className="sidebar-support-links" role="group" aria-labelledby="sidebar-support-title">
                    {SUPPORT_LINKS.map((l) => (
                        <button
                            key={l.id}
                            type="button"
                            className="sidebar-support-btn"
                            aria-label={`${l.label} (opens in your browser)`}
                            onClick={() => void window.electronAPI.openExternal(l.url)}
                        >
                            <SupportIcon id={l.id} />
                            <span>{l.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}
