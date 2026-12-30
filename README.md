# JobPilot AI 2.5.0

**[Download JobPilot AI for Mac or Windows →](https://hardcoder404.github.io/homebrew-jobpilot/)**

Check a job against your profile, draft a message and keep the receipt in one place. Guided mode is free. It runs without a subscription, API key or browser extension. Submit applications yourself on each job site.

| Free beta | Download | Compatibility |
| --- | --- | --- |
| macOS | [Download the DMG](https://github.com/HardCoder404/homebrew-jobpilot/releases/download/v2.5.0/JobPilot-AI-2.5.0-arm64.dmg) · 128 MiB | Apple silicon, M series |
| Windows | [Download the installer](https://github.com/HardCoder404/homebrew-jobpilot/releases/download/v2.5.0/JobPilot-AI-2.5.0-x64-Setup.exe) · 154 MiB | x64, experimental |

[Release files](https://github.com/HardCoder404/homebrew-jobpilot/releases/tag/v2.5.0) · [SHA-256 checksums](https://github.com/HardCoder404/homebrew-jobpilot/releases/download/v2.5.0/SHA256SUMS)

**Before installing** — The Mac build has an ad hoc signature and is not notarized. The Windows installer is unsigned. Your operating system may warn or block installation. Keep security protections enabled. If your device blocks the app, stop and wait for a trusted build. The installers include the desktop runtime.

### Install

- **Mac** — Open the DMG and drag JobPilot AI into Applications. Launch it from Applications. Quit an older copy first.
- **Homebrew on Apple silicon** — Use the fully qualified cask below. Review the [cask](https://github.com/HardCoder404/homebrew-jobpilot/blob/main/Casks/jobpilot-ai.rb) before installing. Pick either the DMG or Homebrew for the same Mac.
- **Windows x64** — Run the installer under your own Windows account, then open JobPilot AI from Start. Leave it open for at least 20 seconds on first launch. Forcing it to quit while Windows saves the profile can prevent the next launch.

```sh
brew install --cask hardcoder404/jobpilot/jobpilot-ai
```

### First application

1. Enter your details or import your PDF résumé. Check your contact details, experience, links, salary, roles and locations. Select platforms and daily limits. You can finish without pairing Chrome.
2. In **Jobs**, choose a platform and open it in your default browser. Sign in there. Copy the listing details into **Check a job listing**. Use the original date and the direct vacancy URL.
3. Open the match in **Applications**. Review your draft. Before submitting on the site, check your account and choose **Save manual slot**. This records a local hold and sends nothing.
4. Submit once on the website. Wait for any undo period to end. Enter the listing URL, account email and job or receipt reference in JobPilot. Leave an uncertain submission on hold.

The eight guided platforms are Wellfound, Naukri, Instahyre, Cutshort, Hirist, Foundit, Weekday and Indeed. Unattended activity is off by default. Chrome automation is a separate developer test feature.

### Data and removal

Use a separate operating system account for each applicant. Profile data, drafts and application history are stored locally. Opening a link sends the search or vacancy address to your browser and the chosen job site. The receiving website handles information you enter there. Optional AI features require separate setup. Keep exported data private.

To remove saved data, use **Settings → AI & data** before uninstalling. Keep your original résumé and separate exports secure. Remove the app from Applications, use `brew uninstall --cask jobpilot-ai` for a Homebrew install, or use Windows Installed apps. Uninstalling alone preserves your workspace.

This repository contains the download page, installation instructions and Homebrew cask. Report issues without including résumés, application messages, account details or credentials.
