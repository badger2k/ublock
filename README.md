# ublock

uBlock Origin scriptlet that stops YouTube videos from autoplaying. A video stays paused until you click the player or press `k`, space or play/pause.

It also includes a port of [YouTube Anti Translate](https://github.com/zpix1/yt-anti-translate), which restores original titles, descriptions, chapters, audio tracks, thumbnails, channel names and notifications. Subtitles stay off until you turn them on for a video.

## Install

Requires full uBlock Origin (uBlock Origin Lite can't load custom scripts).

1. In the uBO dashboard, open **Settings**, tick **I am an advanced user** and click the gear icon next to it.
2. Set the following and apply:
   ```
   userResourcesLocation https://raw.githubusercontent.com/badger2k/ublock/main/yt-noautoplay.js
   ```
3. Add these lines to **My filters** and apply. Each one works on its own, so leave out what you don't want:
   ```
   youtube.com##+js(yt-noautoplay)
   youtube.com,youtube-nocookie.com##+js(yt-anti-translate)
   ```
4. Reload any open YouTube tabs.

If you installed an earlier version, open **Filter lists**, click **Purge all caches** and then **Update now** to fetch the new script.

## Anti-translate settings

To change settings, add `name, value` pairs to the filter. Use a single filter line for all of them:

```
youtube.com,youtube-nocookie.com##+js(yt-anti-translate, untranslateThumbnail, false, whiteListUntranslateAudio, @handle1 @handle2)
```

| Setting | Default | |
| --- | --- | --- |
| `untranslateTitle` | `true` | Video and Shorts titles |
| `untranslateDescription` | `true` | Descriptions |
| `untranslateChapters` | `true` | Chapters |
| `untranslateAudio` | `true` | Dubbed audio |
| `untranslateAudioOnlyAI` | `false` | Only replace AI dubs |
| `untranslateThumbnail` | `true` | Thumbnails |
| `untranslateChannelBranding` | `true` | Channel names, headers and descriptions |
| `untranslateNotification` | `true` | Titles in the notification menu |
| `subtitlesEnabled` | `true` | Control subtitles. `false` leaves them to YouTube |
| `subtitlesLanguage` | `disabled` | `disabled` keeps subtitles off. `original` or a language code such as `en` selects them when a page loads |
| `youtubeDataApiKey` | | Optional [API key](https://github.com/zpix1/yt-anti-translate/blob/main/YOUTUBE_DATA_API_KEY.md) for more reliable channel pages |

To keep translations for some channels, list their handles separated by spaces in `whiteListUntranslateTitle`, `whiteListUntranslateDescription`, `whiteListUntranslateChapters`, `whiteListUntranslateAudio`, `whiteListUntranslateThumbnail` or `whiteListUntranslateChannelBranding`.

### Audio on m.youtube.com

The mobile site needs these extra filters. They remove the separate audio and video streams, so the player falls back to the combined stream. Expect lower video quality.

```
m.youtube.com##+js(set, ytInitialPlayerResponse.streamingData.adaptiveFormats, [])
m.youtube.com##+js(json-prune-fetch-response, streamingData.adaptiveFormats, , propsToMatch, /\/youtubei\/v1\/player/)
```

### Updating

The `yt-anti-translate` part of `yt-noautoplay.js` is generated. To pull in a newer version of the extension:

```
git clone https://github.com/zpix1/yt-anti-translate
node tools/build-anti-translate.js yt-anti-translate
```
