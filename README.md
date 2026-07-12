<table align="center">
  <tr>
    <td align="center" style="padding-right: 20px;">
      <img src="frontend/public/UI/logo.svg" alt="Sinew & Reason Logo" width="200" height="200" />
    </td>
    <td align="center">
      <a href="https://www.star-history.com/#MdxShad/sinew-reason&type=date&legend=top-left&theme=dark">
        <img src="https://api.star-history.com/svg?repos=MdxShad/sinew-reason&type=date&legend=top-left&theme=dark" alt="Star History Chart" width="500" />
      </a>
    </td>
  </tr>
</table>



## Official Website

https://sinew-reason.vercel.app


## UI Screenshots
<div align="center">
  <img src="./frontend/public/images/misc/1.avif" alt="UI Screenshot 1" />
</div>

<div align="center">
  <img src="./frontend/public/images/misc/2.avif" alt="UI Screenshot 2" />
</div>

<div align="center">
  <img src="./frontend/public/images/misc/3.avif" alt="UI Screenshot 3" />
</div>

<div align="center">
  <img src="./frontend/public/images/misc/4.avif" alt="UI Screenshot 4" />
</div>

<div align="center">
  <img src="./frontend/public/images/misc/5.avif" alt="UI Screenshot 5" />
</div>

<div align="center">
  <img src="./frontend/public/images/misc/6.avif" alt="UI Screenshot 6" />
</div>


## Official Deployment

Sinew & Reason has one canonical hosted instance:

- **Canonical domain:** https://sinew-reason.vercel.app

Deployments on any other domain are **unofficial**. Unofficial deployments may be modified and may not follow the same security practices. Do not assume an unofficial deployment is trustworthy with any credentials.


## Attribution & License

Sinew & Reason is a modified and rebranded derivative of [LiftShift](https://github.com/aree6/LiftShift).
The project remains distributed under the **AGPL-3.0-only** license.

Public deployments must provide the Corresponding Source for the exact version running, as required by AGPL section 13.

Project links:

- **Live site:** https://sinew-reason.vercel.app
- **Source:** https://github.com/MdxShad/sinew-reason
- **Upstream:** https://github.com/aree6/LiftShift


---

## Quick Start

<div align="center">
  <img src="./frontend/public/images/steps/Step1.avif" alt="Export data from Hevy app" width="200" />
  <img src="./frontend/public/images/steps/Step2.avif" alt="Upload CSV to Sinew & Reason" width="200" />
  <img src="./frontend/public/images/steps/Step3.avif" alt="Explore analytics dashboard" width="200" />
  <img src="./frontend/public/images/steps/Step4.avif" alt="Get real-time feedback and filter data" width="200" />
</div>


1. **Select your platform** (Hevy / Strong)  
2. **Hevy**: Choose your **body type** + **weight unit**, then **Continue** to login/sync (email+password or Pro API key), or import CSV. / **Strong**: Choose body type + unit, then import CSV  
3. **Explore** your analytics across Dashboard, Exercises, and History tabs  
4. **Get insights** with real-time feedback and flexible filtering  

 Strong CSV imports support common export variants, including:
 - Semicolon-delimited (`;`) files with quoted fields
 - Unit-suffixed headers like `Weight (kg)` and `Distance (meters)`

---

## Troubleshooting

If you see this error:

> "We detected a Hevy workout CSV, but couldn't parse the workout dates. This usually happens when the Hevy export language isn't English. Please switch Hevy app language to English, export again, and re-upload."

Do the following:

1. Switch your Hevy app language to **English**
2. Export your workout CSV again
3. Re-upload it to Sinew & Reason

<div align="center">
  <img src="./frontend/public/images/steps/step5.avif" alt="Set Hevy export language to English" width="260" />
</div>

---

## Features

- **Dashboard Analytics** - Volume trends, workout distribution, key metrics
- **Exercise Tracking** - Personal records, 1RM estimates, performance trends
- **Trend Confidence** - Trend insights include confidence and short evidence notes to reduce noisy recommendations
- **History Visualization** - Detailed workout logs with date filtering
- **Set-by-Set Feedback** - Real-time feedback on your performance (including rolling, fatigue-aware expected rep ranges)
- **Session Goal Detection** - Detects whether a session was Strength/Hypertrophy/Endurance/Mixed based on rep-zone distribution
- **Local Storage** - Data saved in your browser
- **Theme Modes** - Day (light), Medium dark, Midnight dark, Pure black, and Texture

## PR Definitions

- **PR**: Best-ever **weight** for an exercise (shown with **absolute** change).
- **Volume PR**: Best-ever **single-set volume** for an exercise (`weight × reps`, across all history; shown with **percent** change).

---

## Local Development

This is intended for local development and contributor workflows. It is not a production deployment guide.

```bash
git clone https://github.com/MdxShad/sinew-reason.git
cd sinew-reason
npm install
npm run dev

```

---

## Maintainer

- **GitHub repo**: https://github.com/MdxShad/sinew-reason
- **GitHub profile**: https://github.com/MdxShad
- **Email**: mohammadar336@gmail.com

---

## Support

If you find this project helpful, you can support it here:

- **Buy Me a Coffee**: https://www.buymeacoffee.com/MdxShad
- **Ko-fi**: https://ko-fi.com/MdxShad

---

## Security Notice

- The only official deployment is https://sinew-reason.vercel.app.
- Any other domain is unofficial. Do not enter credentials into an unofficial deployment.
- Sinew & Reason stores sync credentials locally in your browser (auth tokens, API keys, and login inputs). Passwords are encrypted at rest when the browser supports WebCrypto + IndexedDB.
