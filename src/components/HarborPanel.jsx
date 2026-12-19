import { useEffect } from 'react';

const number = value => Math.round(value || 0).toLocaleString('en-US');

function Meter({ value, total }) {
  const percent = Math.min(100, Math.round((value / total) * 100));
  return (
    <div className="harbor-meter" aria-label={value + ' of ' + total}>
      <span style={{ width: percent + '%' }} />
    </div>
  );
}

export default function HarborPanel({
  activePanel, onPanelChange, onClose, crew, sound, onSoundToggle,
  volume, onVolumeChange, theme, onThemeToggle,
}) {
  useEffect(() => {
    if (!activePanel) return undefined;
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePanel, onClose]);

  const missions = [
    { id: 'laugh', title: 'Hear the captain laugh', detail: 'Make Luffy laugh three times', value: Math.min(crew.laugh || 0, 3), total: 3, count: crew.laugh || 0 },
    { id: 'gust', title: 'Chase the sea breeze', detail: 'Trigger the legendary hat chase', value: Math.min(crew.gust || 0, 1), total: 1, count: crew.gust || 0 },
    { id: 'meat', title: 'Never skip the feast', detail: 'Share a piece of meat with him', value: Math.min(crew.meat || 0, 1), total: 1, count: crew.meat || 0 },
  ];
  const completed = missions.filter(item => item.value >= item.total).length;
  const totalActions = (crew.laugh || 0) + (crew.gust || 0) + (crew.meat || 0);

  if (!activePanel) return null;

  return (
    <section className="harbor-panel" role="dialog" aria-modal="false" aria-label="Crew and game settings">
      <div className="harbor-panel__topline">
        <div>
          <p className="harbor-panel__eyebrow">THOUSAND SUNNY · ONBOARD</p>
          <h2>{activePanel === 'crew' ? 'Captain’s log' : 'Ship settings'}</h2>
        </div>
        <button className="harbor-panel__close" type="button" onClick={onClose} aria-label="Close panel">×</button>
      </div>

      <div className="harbor-tabs" role="tablist" aria-label="Panel sections">
        <button type="button" role="tab" aria-selected={activePanel === 'crew'} className={activePanel === 'crew' ? 'is-active' : ''} onClick={() => onPanelChange('crew')}>Crew log</button>
        <button type="button" role="tab" aria-selected={activePanel === 'settings'} className={activePanel === 'settings' ? 'is-active' : ''} onClick={() => onPanelChange('settings')}>Settings</button>
      </div>

      {activePanel === 'crew' ? (
        <div className="harbor-panel__body">
          <div className="harbor-bounty">
            <div>
              <span className="harbor-label">CURRENT BOUNTY</span>
              <strong>฿ {number(crew.bounty)}</strong>
            </div>
            <div className="harbor-bounty__seal">WANTED</div>
          </div>
          <div className="harbor-progress-head">
            <span>FIRST VOYAGE CHALLENGES</span>
            <b>{completed}/3</b>
          </div>
          <Meter value={completed} total={3} />
          <div className="harbor-missions">
            {missions.map(item => {
              const done = item.value >= item.total;
              return (
                <div className={'harbor-mission' + (done ? ' is-complete' : '')} key={item.id}>
                  <span className="harbor-mission__icon">{done ? '✓' : '✦'}</span>
                  <div className="harbor-mission__copy">
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                    <Meter value={item.value} total={item.total} />
                  </div>
                  <span className="harbor-mission__count">{Math.min(item.count, item.total)}/{item.total}</span>
                </div>
              );
            })}
          </div>
          <div className="harbor-records">
            <div><strong>{number(totalActions)}</strong><span>Moments together</span></div>
            <div><strong>{number(crew.laugh || 0)}</strong><span>Laughs</span></div>
            <div><strong>{number(crew.gust || 0)}</strong><span>Hat chases</span></div>
          </div>
          <p className="harbor-note">Your voyage records stay on this device</p>
        </div>
      ) : (
        <div className="harbor-panel__body">
          <div className="harbor-setting">
            <div className="harbor-setting__copy">
              <strong>Ocean ambience</strong>
              <small>Waves and character sound effects</small>
            </div>
            <button type="button" className={'harbor-switch' + (sound ? ' is-on' : '')} role="switch" aria-checked={sound} onClick={onSoundToggle}><span /></button>
          </div>
          <label className="harbor-volume">
            <span><strong>Master volume</strong><b>{volume}%</b></span>
            <input type="range" min="0" max="100" step="1" value={volume} onChange={event => onVolumeChange(Number(event.target.value))} />
          </label>
          <div className="harbor-setting">
            <div className="harbor-setting__copy">
              <strong>Time of day</strong>
              <small>{theme === 'day' ? 'Sunlight over the Grand Line' : 'Moonlight over the Grand Line'}</small>
            </div>
            <button type="button" className="harbor-action" onClick={onThemeToggle}>{theme === 'day' ? 'Switch to night' : 'Switch to day'}</button>
          </div>
          <div className="harbor-shortcuts">
            <span className="harbor-label">QUICK CONTROLS</span>
            <div><kbd>L</kbd><span>Laugh</span><kbd>G</kbd><span>Gust</span></div>
            <div><kbd>F</kbd><span>Feed</span><kbd>T</kbd><span>Day / night</span></div>
            <div><kbd>M</kbd><span>Sound</span><kbd>ESC</kbd><span>Close panel</span></div>
          </div>
          <p className="harbor-note">On touch screens, drag across the sea to guide the boat and tap the scene to interact</p>
        </div>
      )}
    </section>
  );
}
