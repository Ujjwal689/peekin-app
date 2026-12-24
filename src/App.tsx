import { useState } from 'react';
import { INITIAL_PROFILE, INITIAL_SETTINGS } from './Data/peekinData';
import { EditProfileModal, type ProfileState } from './components/EditProfileModal';
import { SettingsModal } from './components/SettingsModal';
import { STORAGE_KEYS, usePersistentState } from './lib/storage';
import './index.css';

export function App() {
  const [profile, setProfile] = usePersistentState<ProfileState>(
    STORAGE_KEYS.profile,
    INITIAL_PROFILE,
  );
  const [settings, setSettings] = usePersistentState(STORAGE_KEYS.settings, INITIAL_SETTINGS);
  const [isEditing, setIsEditing] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { ghostMode } = settings;

  return (
    <main
      className={`phone-frame ${ghostMode ? 'is-ghost' : ''}`}
      aria-label="Profile screen"
    >
      <div className="topbar">
        {ghostMode && (
          <button
            type="button"
            className="ghost-pill"
            onClick={() => setIsSettingsOpen(true)}
            aria-label="Ghost mode is on. Open settings to change it."
          >
            <span className="ghost-pill-dot" aria-hidden="true" />
            <span aria-hidden="true">👻</span>
            Ghost mode
          </button>
        )}
        <button
          type="button"
          className="icon-btn"
          aria-label="Open settings"
          onClick={() => setIsSettingsOpen(true)}
        >
          ⚙
        </button>
      </div>

      <section className="hero">
        <div className="avatar-wrap">
          <div className="avatar-ring">
            <div className="avatar-inner" role="img" aria-label="Profile avatar">
              🐶
            </div>
          </div>
          {ghostMode && (
            <span className="avatar-ghost-badge" aria-hidden="true">
              👻
            </span>
          )}
        </div>
        <h1>
          {profile.name}, {profile.age}
        </h1>
        <p
          className={`status-line ${ghostMode ? 'is-ghost' : ''}`}
          role="status"
          aria-live="polite"
        >
          <span className="status-dot" aria-hidden="true" />
          {ghostMode ? 'Hidden · not visible in discovery' : 'Visible in discovery'}
        </p>
        <p className="bio">{profile.bio}</p>
        <button
          type="button"
          className="pill-btn"
          onClick={() => setIsEditing(true)}
        >
          Edit profile
        </button>

        <div className="chips">
          {profile.interests.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="promo-grid">
        <button type="button" className="promo-card invite">
          <span>🎁</span>
          <div>
            <div className="promo-title">Invite friends</div>
            <div className="promo-sub">
              {profile.invitesJoined}/{profile.invitesTarget} joined
            </div>
            <div
              className="invite-bars"
              role="progressbar"
              aria-label="Invite progress"
              aria-valuenow={profile.invitesJoined}
              aria-valuemin={0}
              aria-valuemax={profile.invitesTarget}
            >
              {Array.from({ length: profile.invitesTarget }, (_, idx) => (
                <span
                  key={idx}
                  className={`invite-bar ${idx < profile.invitesJoined ? 'is-filled' : ''}`}
                />
              ))}
            </div>
          </div>
        </button>

        <button type="button" className="promo-card premium">
          <span>✨</span>
          <div>
            <div className="promo-title">Premium</div>
            <div className="promo-sub">Unlock with invites</div>
          </div>
        </button>
      </section>

      <nav className="menu-list" aria-label="Profile actions">
        <button type="button" className="menu-row">
          <span className="menu-left">
            <span className="menu-icon" aria-hidden="true">🎨</span>
            <span>Themes</span>
          </span>
          <span className="chevron">›</span>
        </button>
        <button type="button" className="menu-row">
          <span className="menu-left">
            <span className="menu-icon" aria-hidden="true">▣</span>
            <span>My QR code</span>
          </span>
          <span className="chevron">›</span>
        </button>
        <button type="button" className="menu-row">
          <span className="menu-left">
            <span className="menu-icon" aria-hidden="true">🛡</span>
            <span>Help &amp; safety</span>
          </span>
          <span className="chevron">›</span>
        </button>
        <button
          type="button"
          className="menu-row"
          onClick={() => setIsSettingsOpen(true)}
        >
          <span className="menu-left">
            <span className="menu-icon" aria-hidden="true">⚙</span>
            <span>Settings</span>
          </span>
          <span className="menu-right">
            {ghostMode && <span className="menu-tag">Ghost on</span>}
            <span className="chevron">›</span>
          </span>
        </button>
      </nav>

      {isEditing && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditing(false)}
          onSave={(updated) => {
            setProfile(updated);
            setIsEditing(false);
          }}
        />
      )}

      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          onChange={setSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </main>
  );
}

export default App;
