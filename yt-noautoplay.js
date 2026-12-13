/// yt-noautoplay.js
    // No blank lines below: uBO treats a blank line as the end of a scriptlet.
    const videoKey = ( ) => {
        const v = new URLSearchParams(location.search).get('v');
        return v || location.pathname;
    };
    let allowed = null;
    // A click or key press on the player permits playback of the current video.
    const allow = ( ) => { allowed = videoKey(); };
    document.addEventListener('pointerdown', ev => {
        if ( ev.isTrusted === false ) { return; }
        if ( ev.target.closest?.('.html5-video-player') ) { allow(); }
    }, true);
    document.addEventListener('keydown', ev => {
        if ( ev.isTrusted === false ) { return; }
        if ( ev.ctrlKey || ev.metaKey || ev.altKey ) { return; }
        const t = ev.target;
        if ( t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) ) { return; }
        const isPlayKey = ev.key === 'k' || ev.key === 'K' || ev.key === 'MediaPlayPause';
        const isSpaceOnPlayer = ev.key === ' ' &&
            (t === document.body || Boolean(t.closest?.('.html5-video-player')));
        if ( isPlayKey || isSpaceOnPlayer ) { allow(); }
    }, true);
    // Leaving a page withdraws permission, even if you later come back to it.
    document.addEventListener('yt-navigate-start', ( ) => { allowed = null; }, true);
    // Turn off the "Autoplay next video" switch in the player.
    const disableAutonav = ( ) => {
        const toggle = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]');
        toggle?.closest('button')?.click();
    };
    const guard = ev => {
        const media = ev.target;
        if ( media instanceof HTMLMediaElement === false ) { return; }
        disableAutonav();
        if ( allowed !== videoKey() ) { media.pause(); }
    };
    // Media events do not bubble, so listen in the capture phase.
    document.addEventListener('play', guard, true);
    document.addEventListener('playing', guard, true);
