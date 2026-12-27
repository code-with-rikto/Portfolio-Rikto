# Mr. RIKTO Portfolio

## Run it
1. Unzip and open the `MR-RIKTO-PORTFOLIO` folder.
2. In a terminal there, run `python -m http.server 8000` (macOS/Linux: `python3`).
3. Visit http://localhost:8000. VS Code "Live Server" also works.

An internet connection is needed for fonts, GSAP and Lucide.

## Placeholders
| What | Where |
|---|---|
| Text, skill levels, resume, email | `index.html` (look for [brackets] and `you@example.com`) |
| Project links | `data-live` and `data-code` on each project in `index.html` |
| Project screenshots, photo, CV | `assets/images/`, `assets/cv/rikto-cv.pdf` |
| Social links, EmailJS keys, mascot image | top of `js/script.js` |

## Sofia Pro
Font files are not included; Figtree is the temporary fallback. Buy a web license, then add `SofiaPro-Regular.woff2`, `-Medium`, `-SemiBold`, `-Bold` and `-ExtraBold` to `assets/fonts/`.

## EmailJS with Gmail
1. Create an account at emailjs.com.
2. Email Services: add Gmail, connect your account, copy the Service ID.
3. Email Templates: use `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`; set Reply To to `{{from_email}}`; copy the Template ID.
4. Account: copy the Public Key. Paste all three into `js/script.js`. Never add a password or private key.
5. In the dashboard, restrict allowed domains if your plan offers it and check your sending quota. The built-in throttle and hidden field only stop casual abuse.
6. Send a test message.

## Credits
Logo files from Simple Icons 11.14.0, shown in one theme colour. Trademarks belong to their owners; check brand guidelines.
