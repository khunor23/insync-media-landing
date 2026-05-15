# INSYNC MEDIA Email Signature — Install Guide

## What's in this folder

- `signature.html` — the brand-styled signature template (photo placeholder)
- `build-signature.ps1` — script that embeds your photo + phone, outputs `signature-final.html`
- `INSTALL.md` — this file

---

## Step 1 — Build your signature

Open PowerShell in this folder and run:

```powershell
.\build-signature.ps1 -PhotoPath "C:\path\to\your-photo.jpg"
```

This creates `signature-final.html` with your photo embedded as base64. The INSYNC MEDIA phone (`+40 759 465 388`) and email (`info@insyncmedia.eu`) are already hardcoded in the template.

> If PowerShell blocks the script, run once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

---

## Step 2 — Install in Outlook

### Option A — Copy-paste (works for Outlook desktop & web)

1. Open `signature-final.html` in your browser (double-click the file)
2. Select everything: **Ctrl+A**, then **Ctrl+C**
3. In Outlook:
   - **File → Options → Mail → Signatures**
   - Click **New**, name it `INSYNC`
   - Click into the editor box, paste with **Ctrl+V**
   - Set it as default for **New messages** and **Replies/forwards**
   - **Save**

### Option B — File-based (if Option A breaks the photo in Outlook desktop)

Outlook desktop (Windows) sometimes strips base64 images. If that happens:

1. Copy your photo file to:
   `C:\Users\khuno\AppData\Roaming\Microsoft\Signatures\INSYNC_files\`
   (create the `INSYNC_files` folder if it doesn't exist)
2. In `signature-final.html`, replace the long `src="data:image/...base64,..."` with:
   `src="INSYNC_files/your-photo.jpg"`
3. Save the file as `INSYNC.htm` in `C:\Users\khuno\AppData\Roaming\Microsoft\Signatures\`
4. Restart Outlook — it will pick up the signature automatically

---

## Step 3 — Test it

Send yourself an email. Check that:

- The dark navy card renders (Outlook web & Apple Mail handle this perfectly)
- The lime accent bar shows at the top
- Photo loads, name is bold uppercase, title is blue/mono
- Links are clickable: insyncmedia.eu, IG, TikTok, email, phone

---

## Notes on email-client compatibility

| Client | Behavior |
|---|---|
| Outlook 365 (web) | Full fidelity — colors, fonts, layout all correct |
| Outlook Desktop (Windows) | Renders via Word — colors and table layout work; base64 images may need Option B above |
| Outlook (Mac) | Full fidelity |
| Apple Mail / iOS Mail | Full fidelity |
| Gmail web | Full fidelity |

The dark navy background is intentional — it matches the brand and the recipient sees the signature as a contained "card" inside their email, regardless of their light/dark mode setting.

---

## Customization

To change anything, edit `signature.html`:

- **Colors** — all hex values are inline. Brand palette:
  - Deep navy `#050810`
  - Brand blue `#1e40af` / accent `#3b82f6`
  - Lime accent `#CCFF00` (use sparingly)
- **Fonts** — Outlook can't load custom web fonts. The template uses `Arial Black` (Poppins fallback), `Segoe UI` (Inter fallback), `Consolas` (JetBrains Mono fallback)
- **Tagline** — currently *"Short-form, ami konvertál. / Short-form that converts."* — edit the line near `<!-- TAGLINE -->`

After edits, re-run `build-signature.ps1` to regenerate `signature-final.html`.
