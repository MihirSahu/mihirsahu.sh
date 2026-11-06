# Troupe information pages

The public URLs are `/troupe/privacy` and `/troupe/support`. They are unlisted:
there are no links from the portfolio navigation or sitemap, and Next.js sends
`X-Robots-Tag: noindex, nofollow` for `/troupe` and all paths beneath it. They
remain publicly accessible by URL for App Store review and users. This is not
access control.

`next.config.ts` rewrites the clean URLs to standalone HTML in
`public/troupe/{privacy,support}/index.html`. These documents bypass the React
layout, use no JavaScript or external assets, and include a restrictive content
security policy. The two Troupe pages link to one another and to support email.
The underlying `.html` URLs receive the same noindex header.

## Updating the content

The reviewed source lives in the sibling `personal-server-automations` checkout:

- Policy: `apps/personal-bots/Sources/PersonalBots/Resources/PrivacyPolicy.txt`
- Support: `apps/personal-bots/Publishing/support.txt`
- Generator: `apps/personal-bots/scripts/prepare-publishing.py`

After editing the canonical text, run that generator, then copy its
`Publishing/troupe/privacy/index.html` and `Publishing/troupe/support/index.html`
into this site's corresponding `public/troupe/` directories. Copy only the two
public HTML documents; do not publish the app's internal checklist or reports.
The `troupe-source-sha256` metadata records each canonical text's digest.

## Publication

Local integration does not publish the URLs. Deploy the website separately when
authorized, then verify both clean URLs and their noindex headers over HTTPS.
Check hosting request logs, cookies, and retention before treating the hosting
privacy review as complete. Keep the App Store URLs and native-app links marked
unpublished until that live check passes.
