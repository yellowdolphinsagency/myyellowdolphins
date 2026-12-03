# my-yellowdolphins-app

Shared front-end bundle for **my.YellowDolphins**, the client portal at `yellowdolphins.io/app`.

Every `/app` page in Webflow loads one script from jsDelivr, pinned to a release tag and checked with an SRI hash:

```html
<script src="https://cdn.jsdelivr.net/gh/yellowdolphinsgit/my-yellowdolphins-app@vX.Y.Z/dist/app.min.js"
        integrity="sha384-..." crossorigin="anonymous"></script>
```

The page head keeps the meta tags and the CSS inline (no flash of unstyled content).

## Layout

- `src/app.js` shell, menu, session, files, profile, permissions
- `src/ydr.js` Results views, `src/yda.js` Approve views, `src/ydu.js` confirm-it's-you and remembered devices
- `src/style.html` CSS for the page head, `src/meta.html` meta tags
- `dist/app.min.js` the built bundle (this is what jsDelivr serves)
- `build.js` builds the bundle and prints the script tag with its SRI hash

## Release

1. Change `VER` in `src/app.js` (the login page shows the same version).
2. `npm install && npm run build`
3. Commit, tag `vX.Y.Z`, push the tag.
4. Paste the printed script tag into the footer of every `/app` page in Webflow, then publish.

A tag is never moved: a new change gets a new version, so the SRI hash on live pages always matches.

No secrets live here. The webhooks it calls check the session on the server.
