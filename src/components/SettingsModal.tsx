import type { SettingsState } from '../Data/peekinData';

interface SettingsModalProps {
  settings: SettingsState;
  onChange: (settings: SettingsState) => void;
  onClose: () => void;
}

export function SettingsModal({ settings, onChange, onClose }: SettingsModalProps) {
  const setSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="Settings">
      <div className="sheet-panel">
        <div className="sheet-header">
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <h2 className="sheet-title">Settings</h2>
          <span className="sheet-spacer" />
        </div>

        <div className="field-group">
          <span className="field-label">DISCOVERY</span>
          <div className="menu-list">
            <div className="menu-row static-row">
              <span>Location</span>
              <span className="field-counter">
                {settings.simulateLocationDenied ? 'Denied' : 'Off'} ›
              </span>
            </div>
            <div className="menu-row static-row">
              <span>Background discovery</span>
              <span className="chevron">›</span>
            </div>
            <label className={`menu-row toggle-row ${settings.ghostMode ? 'is-ghost' : ''}`}>
              <span className="toggle-text">
                <span>Ghost mode</span>
                <span className="toggle-sub">
                  {settings.ghostMode
                    ? 'On · hidden from discovery'
                    : 'Hide your profile from crossings'}
                </span>
              </span>
              <input
                type="checkbox"
                checked={settings.ghostMode}
                onChange={(e) => setSetting('ghostMode', e.target.checked)}
              />
            </label>
            <label className="menu-row toggle-row">
              <span>Simulate location denied</span>
              <input
                type="checkbox"
                checked={settings.simulateLocationDenied}
                onChange={(e) => setSetting('simulateLocationDenied', e.target.checked)}
              />
            </label>
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">NOTIFICATIONS</span>
          <div className="menu-list">
            <label className="menu-row toggle-row">
              <span>New crossings</span>
              <input
                type="checkbox"
                checked={settings.newCrossings}
                onChange={(e) => setSetting('newCrossings', e.target.checked)}
              />
            </label>
            <label className="menu-row toggle-row">
              <span>Connection requests</span>
              <input
                type="checkbox"
                checked={settings.connectionRequests}
                onChange={(e) => setSetting('connectionRequests', e.target.checked)}
              />
            </label>
            <label className="menu-row toggle-row">
              <span>Messages</span>
              <input
                type="checkbox"
                checked={settings.messages}
                onChange={(e) => setSetting('messages', e.target.checked)}
              />
            </label>
            <label className="menu-row toggle-row">
              <span>Invite updates</span>
              <input
                type="checkbox"
                checked={settings.inviteUpdates}
                onChange={(e) => setSetting('inviteUpdates', e.target.checked)}
              />
            </label>
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">ACCOUNT</span>
          <div className="menu-list">
            <div className="menu-row static-row">
              <span>Phone</span>
              <span className="field-counter">+91 •••• 4321</span>
            </div>
            <div className="menu-row static-row">
              <span>Blocked people</span>
              <span className="chevron">›</span>
            </div>
            <div className="menu-row static-row">
              <span>Help &amp; safety</span>
              <span className="chevron">›</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
