import { useState } from 'react';

export interface ProfileState {
  name: string;
  age: number;
  bio: string;
  interests: string[];
  invitesJoined: number;
  invitesTarget: number;
}

const MIN_INTERESTS = 5;

const SUGGESTED_INTERESTS = [
  'Indie films',
  'Running',
  'Specialty coffee',
  'Art galleries',
  'Vinyl records',
  'Trail walks',
  'Film photography',
  'Book clubs',
];

interface EditProfileModalProps {
  profile: ProfileState;
  onClose: () => void;
  onSave: (updated: ProfileState) => void;
}

export function EditProfileModal({
  profile,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [error, setError] = useState<string | null>(null);

  const toggleInterest = (item: string) => {
    setInterests((prev) => {
      const next = prev.includes(item)
        ? prev.filter((x) => x !== item)
        : [...prev, item];

      if (next.length >= MIN_INTERESTS) {
        setError(null);
      } else if (error) {
        const remaining = MIN_INTERESTS - next.length;
        setError(`Pick at least ${MIN_INTERESTS} interests (${remaining} more needed).`);
      }

      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (interests.length < MIN_INTERESTS) {
      const remaining = MIN_INTERESTS - interests.length;
      setError(`Pick at least ${MIN_INTERESTS} interests (${remaining} more needed).`);
      return;
    }

    setError(null);
    onSave({
      ...profile,
      name: name.trim() || profile.name,
      bio: bio.trim(),
      interests,
    });
  };

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="Edit profile">
      <form className="sheet-panel" onSubmit={handleSubmit}>
        <div className="sheet-header">
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <h2 className="sheet-title">Edit profile</h2>
          <span className="sheet-spacer" />
        </div>

        <div className="photo-grid">
          <div className="photo-slot main-slot">
            <span className="photo-emoji">🐶</span>
            <span className="photo-badge">Main</span>
          </div>
          <div className="photo-slot">
            <span className="photo-placeholder">✕</span>
          </div>
          <div className="photo-slot add-slot">
            <span>+</span>
          </div>
        </div>
        <p className="field-hint">Tap a photo to make it your main one.</p>

        <label className="field-group">
          <span className="field-label">NAME</span>
          <input
            type="text"
            className="field-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
          />
        </label>

        <label className="field-group">
          <span className="field-label">BIO</span>
          <textarea
            className="field-textarea"
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            maxLength={140}
          />
        </label>

        <div className="field-group">
          <div className="field-row">
            <span className="field-label">INTERESTS</span>
            <span
              className={`field-counter ${
                error && interests.length < MIN_INTERESTS ? 'is-error' : ''
              }`}
            >
              {interests.length}/12 · min {MIN_INTERESTS}
            </span>
          </div>
          <div className="chips-left">
            {SUGGESTED_INTERESTS.map((item) => {
              const active = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  className={`chip-btn ${active ? 'active' : ''}`}
                  onClick={() => toggleInterest(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <button type="submit" className="primary-btn">
          Save
        </button>
      </form>
    </div>
  );
}
