# ublock

uBlock Origin scriptlet that stops YouTube videos from autoplaying. A video stays paused until you click the player or press `k`, space or play/pause.

## Install

Requires full uBlock Origin (uBlock Origin Lite can't load custom scripts).

1. In the uBO dashboard, open **Settings**, tick **I am an advanced user** and click the gear icon next to it.
2. Set the following and apply:
   ```
   userResourcesLocation https://raw.githubusercontent.com/badger2k/ublock/main/yt-noautoplay.js
   ```
3. Add this line to **My filters** and apply:
   ```
   youtube.com##+js(yt-noautoplay)
   ```
4. Reload any open YouTube tabs.
