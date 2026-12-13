# 🏁 Aeirryz Kai’s Photo Booth (v2)

Flow: Start → pili ng frame (8 designs) → isa-isang shots (3-2-1, real flash) → preview ng print → email (may attachment).

## A. Email na may attachment (Google Apps Script, libre)
1. Pumunta sa script.google.com → **New project**.
2. Burahin ang laman, i-paste ang `apps-script/Code.gs`, **Save**.
3. **Deploy → New deployment → Web app**. *Execute as:* **Me**. *Who has access:* **Anyone**. Deploy.
4. I-**Authorize** (Gmail permission). Kopyahin ang **Web app URL**.
5. Ilagay sa `config.js`: `GAS_URL: "https://script.google.com/macros/s/.../exec"`. Commit sa GitHub.
- Kapag nag-edit ng Code.gs: Deploy → Manage deployments → Edit → New version.
- Limit ng Gmail: mga 100 emails/araw.
- Kapag walang `GAS_URL`, babalik sa Cloudinary + EmailJS (link lang, hindi attachment).

## B. Real camera flash
Gumagana ang LED flash sa **Android Chrome, rear camera, https**. Sa iPhone/Safari, laptop webcam, o front camera, hindi ma-control ng browser ang LED, kaya screen flash ang fallback (nakasulat sa screen kung alin ang gamit).


Racing-theme photo booth: email → pili ng frame → 5s countdown + flash → auto-send sa email → reset para sa susunod.

## Paano i-publish (GitHub Pages)
1. Gumawa ng GitHub repo, i-upload ang **lahat ng files** dito (`index.html`, `config.js`, `assets/`).
2. Settings → Pages → Branch: `main` / root → Save.
3. Buksan ang `https://<username>.github.io/<repo>/` sa laptop (Chrome). Kailangan ang **https** para gumana ang camera.

## Camera
I-connect ang phone sa laptop gamit ang webcam app (Continuity Camera, DroidCam, Camo, Iriun, atbp.). Piliin ang phone sa dropdown sa camera screen. Live preview ang makikita sa laptop habang nagka-countdown.

## Auto-send sa email (libre, walang backend)
Naka-upload muna ang photo sa Cloudinary, tapos EmailJS ang nagpapadala ng email na may link at larawan.

**A. Cloudinary** (cloudinary.com)
1. Gumawa ng account → kopyahin ang **Cloud name**.
2. Settings → Upload → Add upload preset → Signing mode: **Unsigned** → Save → kopyahin ang preset name.

**B. EmailJS** (emailjs.com)
1. Email Services → Add service (Gmail) → kopyahin ang **Service ID**.
2. Email Templates → Create. Settings: **To Email** = `{{to_email}}`, Subject = `Your photo from {{event_name}} 🏁`. Content (HTML):
   ```html
   <h2>Thank you for celebrating with us!</h2>
   <p><a href="{{photo_url}}">Download your photo</a></p>
   <img src="{{photo_url}}" width="480">
   ```
   Kopyahin ang **Template ID**.
3. Account → **Public Key**. (Sa Security tab, i-limit sa domain mo.)

**C.** Ilagay lahat sa `config.js`. Kapag walang laman, hindi mag-sa-send; magse-save lang ng email at may Download button.

## Backup
- `AUTO_DOWNLOAD: true` sa `config.js` = auto-save ng bawat photo (JPEG) sa Downloads ng laptop.
- “Email list (CSV)” sa first screen (kanang baba) = lahat ng emails at status (sent / failed).

## Kapag gusto mag-edit
- Frames: `FRAMES` array sa `index.html`. Baby photos: `assets/`.
- Timer, reset time: `config.js`.
