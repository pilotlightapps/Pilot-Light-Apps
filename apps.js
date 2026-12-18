/*
  ADDING A NEW APP
  ----------------
  1. Copy an app object below and give it a unique slug and pageUrl.
  2. Add a small HTML shell for that page using an existing app page as the template.
  3. Change the copy, features, image, setup notes, and version-specific links.
  4. Put the new app image inside assets. Run node scripts/build-product-pages.cjs after edits to refresh the static detail pages.
*/
window.PILOT_LIGHT_APPS = [
  {
    slug: "wallpaper-pilot",
    pageUrl: "wallpaper-pilot.html",
    name: "Wallpaper Pilot",
    status: "Available",
    statusTone: "stable",
    platform: "Windows desktop",
    version: "1.0.2",
    tagline: "A smarter way to rotate the wallpaper collection you already own.",
    description: "Wallpaper Pilot keeps large local wallpaper libraries moving without quickly repeating the same familiar images.",
    homeHighlights: ["Anti-repeat memory", "Folders + subfolders", "Local and private"],
    features: [
      "Automatic wallpaper rotation with custom intervals",
      "Folder and subfolder support",
      "Persistent anti-repeat history across restarts",
      "Balanced rotation between main folders",
      "1080p, 2K and 4K preferences",
      "Favorites, dislikes, history and quick apply",
      "System-tray controls and optional Start with Windows",
      "Installation and updates through Microsoft Store"
    ],
    installSteps: [
      "Open the Microsoft Store listing and choose the 7-day free trial or $1.99 USD one-time purchase.",
      "Install Wallpaper Pilot through Microsoft Store, then open it from the Start menu.",
      "Choose the top-level folder that holds your wallpapers and include subfolders if needed.",
      "Set your rotation preferences, then leave the app open or minimize it to the system tray."
    ],
    goodToKnow: [
      "The Microsoft Store edition offers a 7-day free trial, then a $1.99 USD one-time purchase. There is no subscription.",
      "Wallpaper Pilot runs locally and does not upload your image library or require a Pilot Light Apps account. Microsoft Store handles the Store edition installation and license.",
      "It asks Windows to apply one wallpaper; version 1.0.2 does not choose a different image or folder for each monitor.",
      "Uninstall can preserve or remove Wallpaper Pilot's saved data and never deletes your original wallpaper files."
    ],
    guides: [
      {
        title: "Windows wallpaper switcher for a local collection",
        description: "Compare the built-in Windows slideshow with a local switcher that remembers recent images.",
        url: "windows-wallpaper-switcher.html"
      },
      {
        title: "Stop Windows wallpaper from repeating",
        description: "Practical checks and an anti-repeat option for collections that keep showing the same pictures.",
        url: "stop-windows-wallpaper-repeating.html"
      },
      {
        title: "Shuffle wallpaper folders and subfolders",
        description: "Keep an organized collection intact while rotating images from nested folders.",
        url: "shuffle-wallpaper-subfolders-windows.html"
      }
    ],
    image: "assets/wallpaper-pilot-screenshot.png",
    imageWidth: 2611,
    imageHeight: 1707,
    imageAlt: "Wallpaper Pilot application window with local-folder, shuffle, history, favorites, and tray controls",
    storeUrl: "https://apps.microsoft.com/detail/9NBKPH45G9RM",
    storeLabel: "Get it from Microsoft Store",
    storeTerms: "Microsoft Store: 7-day free trial, then $1.99 USD once. No subscription.",
    downloadNotice: {
      title: "Download through Microsoft Store",
      text: "Microsoft Store handles installation, updates, the 7-day free trial, and the $1.99 USD one-time purchase. No subscription is required.",
      detailsLabel: "Get installation help",
      detailsUrl: "https://pilotlightapps.com/support.html"
    }
  },
  {
    slug: "display-audio-switcher",
    pageUrl: "display-audio-switcher.html",
    name: "Display / Audio Switcher",
    status: "Available",
    statusTone: "stable",
    platform: "Windows 10/11 (x64)",
    version: "1.0.2",
    tagline: "One click changes the way Windows displays and plays sound.",
    description: "Save practical PC, TV, or dual-screen profiles and switch the Windows display action and playback output together from one window or the system tray.",
    homeHighlights: ["Display + sound profiles", "Window or tray switching", "Optional Voicemeeter launch"],
    features: [
      "Detects attached displays and Windows playback outputs",
      "Three editable PC, TV, or dual-screen profiles",
      "PC-only, second-screen, duplicate, and extend actions",
      "Switches display action and playback output together",
      "Runs profiles from the settings window or system tray",
      "Optional Start with Windows",
      "Automatic Voicemeeter launch when its output is selected",
      "Installation and updates through Microsoft Store"
    ],
    installSteps: [
      "Choose Free trial or buy the app in Microsoft Store. Install it and open Display / Audio Switcher from Start.",
      "Connect your monitor or TV, then refresh the devices in the app.",
      "Pick a display mode and a playback device for each profile. For example, pair Second screen only with your TV speakers.",
      "Save your profiles. Run one from the window or the system tray to switch the screen and sound together."
    ],
    goodToKnow: [
      "Try all features free for 7 days. A one-time purchase costs $1.99 USD. Regional prices may vary. There is no subscription.",
      "Profiles stay on your PC. The app changes the Windows display mode and playback output. It does not set monitor positions, resolutions, microphone inputs or per-app sound settings.",
      "Voicemeeter is optional and must be installed separately. You can enable Start with Windows in the app.",
      "The screenshot shows the portable edition. The Microsoft Store edition omits the donation button."
    ],
    guides: [
      {
        title: "Windows display and audio switcher",
        description: "Why Win+P only solves half the job and how a saved profile can change display and sound together.",
        url: "windows-display-audio-switcher.html"
      },
      {
        title: "Switch a PC between a monitor and TV",
        description: "A repeatable monitor-to-TV setup for the screen mode and playback device you want.",
        url: "switch-pc-monitor-tv-audio.html"
      },
      {
        title: "Save Windows display and audio profiles",
        description: "Turn a repeated multi-step setup into named profiles available from the system tray.",
        url: "save-display-audio-profiles-windows.html"
      }
    ],
    image: "assets/display-audio-switcher-screenshot.png",
    imageWidth: 2240,
    imageHeight: 1520,
    imageAlt: "Display and Audio Switcher showing connected displays, audio outputs, and three saved switching profiles",
    storeUrl: "https://apps.microsoft.com/detail/9PFR9ZWS6C5Q",
    storeLabel: "Get it from Microsoft Store",
    storeTerms: "7-day free trial, then $1.99 USD once. No subscription.",
    downloadNotice: {
      title: "Install through Microsoft Store",
      text: "Microsoft Store handles installation, updates and licensing. You need a 64-bit Windows 10 or 11 PC with displays and audio devices that Windows can detect.",
      detailsLabel: "Get installation help",
      detailsUrl: "https://pilotlightapps.com/support.html"
    }
  },
  {
    slug: "picture-pilot",
    pageUrl: "picture-pilot.html",
    name: "Picture Pilot Sorter",
    status: "Available",
    statusTone: "stable",
    platform: "Windows desktop",
    version: "0.5.1",
    tagline: "Turn a large photo collection into useful, verified folders.",
    description: "Picture Pilot helps you review local photo collections, account for every physical file, inspect exact duplicates, create your own tags, revisit focused sorting passes, and build organized folders without changing the originals.",
    homeHighlights: ["Custom layered tags", "HEIC + common photos", "Full scan accounting"],
    features: [
      "Custom tags with numbered keyboard shortcuts",
      "Normal, Shift-click, and Ctrl-click multi-photo selection",
      "Layer several tags onto the same photo",
      "Standard similarity groups and optional local Smart Groups",
      "All-photo, untagged-photo, and tag-filtered sorting passes",
      "Tag browsing, Undo, and point-centered photo zoom",
      "HEIC/HEIF and common photo formats, with a bundled local decoder for Apple images",
      "Scan report totals for photos, videos, unsupported formats, other files, prior work, unreadable files, and exact duplicates",
      "Browse every excluded video, unsupported image, or other file by path and extension",
      "Side-by-side exact duplicate review with a fresh SHA-256 confirmation",
      "New dated output folders with verified copies and one exported file per exact image per tag",
      "Local backup, restore, and guarded uninstall tools",
      "Built-in safety guide, tutorial, and feedback shortcut"
    ],
    installSteps: [
      "Open the Microsoft Store listing and choose the 7-day free trial or $1.99 USD one-time purchase.",
      "Install Picture Pilot Sorter through Microsoft Store.",
      "Open Picture Pilot Sorter from the Start menu and allow its first launch to finish.",
      "Follow the first-run guide, then choose a copied or non-critical photo folder to learn the workflow."
    ],
    goodToKnow: [
      "Back up irreplaceable photos first and begin with a copied or non-critical folder.",
      "Do not delete original photos after building folders until you have independently checked the Scan report and completed output.",
      "Picture Pilot stores settings and sorting history locally under your Windows Local AppData folder.",
      "Original photos are read but never moved, renamed, edited, overwritten, or deleted.",
      "Smart Groups runs locally and never assigns a tag without you.",
      "Only byte-for-byte exact duplicate images are consolidated during folder building; visually similar photos are never treated as duplicates.",
      "Videos are detected, counted, and listed so folder totals reconcile, but this app remains photo-only.",
      "HEIC/HEIF support includes a bundled local decoder and does not require Microsoft's optional photo codecs. Damaged or unsupported variations are listed as unreadable and left untouched.",
      "Use the in-app Feedback button to report unexpected file counts, unreadable photos, duplicate mistakes, crashes, or incorrect output.",
      "Microsoft Store handles installation, updates, and licensing. The 7-day free trial is followed by a $1.99 USD one-time purchase, with no subscription.",
      "Photo processing stays on your computer and does not require a Pilot Light Apps account."
    ],
    guides: [
      {
        title: "Sort a large photo collection on Windows",
        description: "Build a safe workflow for reviewing, tagging, and organizing a large local photo library without changing the originals.",
        url: "sort-large-photo-collection-windows.html"
      },
      {
        title: "Organize AI-generated images on Windows",
        description: "Turn export folders and repeated variations into useful, layered categories with manual control.",
        url: "organize-ai-generated-images-windows.html"
      },
      {
        title: "Find exact duplicate photos safely",
        description: "Understand byte-for-byte duplicates, visual similarity, and why a backup-first review matters.",
        url: "find-exact-duplicate-photos-windows.html"
      },
      {
        title: "Sort HEIC photos into folders on Windows",
        description: "Review Apple HEIC and HEIF photos locally and build organized folders without replacing the source files.",
        url: "sort-heic-photos-into-folders-windows.html"
      }
    ],
    feedback: {
      title: "Your feedback makes Picture Pilot better.",
      intro: "Found a problem or have a suggestion? Email",
      email: "support@pilotlightapps.com",
      subject: "Picture Pilot feedback",
      request: "with as clear a description as you can. Tell us what you were trying to do, what happened, and what you expected instead. Include the app version, Windows version, and steps to reproduce the issue if possible.",
      privacy: "Screenshots are welcome when they help explain it. Please leave out private photos and personal information. You can also use the app's Feedback button. Thanks for helping us make Picture Pilot better!"
    },
    image: "assets/picture-pilot-screenshot.jpg",
    imageWidth: 2946,
    imageHeight: 1907,
    imageAlt: "Picture Pilot Sorter window with folder controls, sorting passes, photo workspace, custom tags, Smart Groups, and verified folder building",
    storeUrl: "https://apps.microsoft.com/detail/9PDCPW31CW5G",
    storeLabel: "Get it from Microsoft Store",
    storeTerms: "Microsoft Store: 7-day free trial, then $1.99 USD once. No subscription.",
    downloadNotice: {
      title: "Install through Microsoft Store; keep your originals",
      text: "Picture Pilot Sorter 0.5.1 is available for Windows 10/11 (64-bit) through Microsoft Store, with a 7-day free trial and $1.99 USD one-time purchase. Back up irreplaceable photos and begin with a copied or non-critical folder. Do not delete originals until you have independently checked the Scan report and completed output.",
      detailsLabel: "Get installation help or send feedback",
      detailsUrl: "https://pilotlightapps.com/support.html"
    }
  },
  {
    "slug": "video-pilot",
    "pageUrl": "video-pilot.html",
    "name": "Video Pilot",
    "status": "Public test — not final",
    "statusTone": "testing",
    "platform": "Windows 10/11 x64",
    "version": "0.1.0-beta.8",
    "tagline": "Prepare video for VEGAS, or upscale it with local AI.",
    "description": "Convert MP4 and MKV videos to editing-friendly H.264/AAC, or upscale with local AI while keeping the original proportions. Compare aligned views, review result details, and keep the originals.",
    "homeHighlights": [
      "H.264/AAC for editing",
      "1080p + 4K upscaling",
      "Local queue + resume"
    ],
    "features": [
      "Compatibility-only mode keeps source size and frame timing, with AI enhancement off",
      "1080p and 4K size limits preserve source proportions; clean upscales add no padding",
      "Smooth Motion (M1) and Fine Detail (M3) with adjustable blending strength",
      "Aligned split-screen comparisons with full-view, centre-detail and full-screen playback",
      "Selected result shows input format, output location and source/output durations; processing time is separate",
      "Drag and drop files or folders, then edit each queued video separately",
      "Visible destinations and separate output files; originals stay in place",
      "NVIDIA encoding, AMD encoding in beta, and CPU fallback",
      "Local progress, safe pause and saved checkpoints for resuming",
      "Website and optional donation links; no account or subscription required"
    ],
    "installSteps": [
      "Download VideoPilot-Windows-0.1.0-beta.8.zip.",
      "Choose Extract All into a new folder and keep every extracted file and folder together. Pause and exit an older version before updating.",
      "Open Video Pilot.exe. Start with a short copied or non-critical test clip.",
      "Select a queued video, choose its task and destination, and wait for Saved or click Save options.",
      "Press Start / resume. Review the finished video before relying on it in an edit."
    ],
    "goodToKnow": [
      "This is a public test build. Keep the originals and begin with a short test clip.",
      "Windows 10/11 x64, .NET Framework 4.8 and Microsoft Visual C++ x64 Redistributable are required. AI upscaling also needs a Vulkan-capable graphics driver.",
      "Compatibility-only mode converts format without AI smoothing or upscaling. The combined task upscales and exports H.264/AAC in one job.",
      "For new upscales, 1080p and 4K set size limits. The source proportions determine the actual output dimensions; clean exports add no bars.",
      "Existing queued recipes and finished files are preserved. Re-add the original clip or save changed render options to use the new upscale behavior.",
      "Split comparisons show aligned original and processed sections in one frame. A 4K comparison also includes a 1080p view of the processed result.",
      "AMD encoding is included in beta but has not yet been verified on an AMD graphics card.",
      "This build supports common SDR, progressive, square-pixel footage. HDR, interlaced and anamorphic inputs are held for separate treatment.",
      "AI and comparison jobs require constant frame timing. Clean compatibility conversion can preserve variable frame timing.",
      "An unfinished AI checkpoint may repeat after resuming; a whole-file compatibility encode restarts if interrupted.",
      "The app is unsigned. Windows may show an unknown-publisher or reputation warning. Download only through the official links.",
      "Actual VEGAS import/render, restarting and resuming on another Windows computer, and AMD hardware testing are part of this test round.",
      "Report problems through the Pilot Light Apps support page or GitHub issues. Include the app version, Windows version, graphics card, chosen options and the error text; avoid posting private videos or personal paths."
    ],
    "guides": [
      {
        "title": "Microsoft runtime setup",
        "description": "Install the supported Microsoft Visual C++ x64 Redistributable from Microsoft if the app reports that its processing runtime is missing.",
        "url": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist"
      }
    ],
    "image": "assets/video-pilot-screenshot-beta8.png",
    "imageWidth": 2386,
    "imageHeight": 1871,
    "imageAlt": "Video Pilot beta.8 interface with a sample video queue, per-video render options, destinations and the selected-result summary",
    "downloadLabel": "Download Video Pilot public test",
    "shortDownloadLabel": "Download public test",
    "downloadUrl": "https://github.com/pilotlightapps/Pilot-Light-Apps/releases/download/video-pilot-v0.1.0-beta.8-public-test/VideoPilot-Windows-0.1.0-beta.8.zip",
    "downloadNotice": {
      "title": "Public test and unsigned-app notice",
      "text": "Video Pilot 0.1.0-beta.8 is a testing build. Begin with a short copied clip and keep the original. AI upscaling needs a Vulkan-capable GPU. AMD hardware and separate-computer VEGAS checks are still part of testing. The portable app is unsigned; read the release notes and verify the ZIP checksum before running it.",
      "detailsLabel": "View test notes, licenses and SHA-256 checksum",
      "detailsUrl": "https://github.com/pilotlightapps/Pilot-Light-Apps/releases/tag/video-pilot-v0.1.0-beta.8-public-test"
    }
  },
  {
    "slug": "rgb-pilot",
    "pageUrl": "rgb-pilot.html",
    "name": "RGB Pilot",
    "status": "Public beta",
    "statusTone": "testing",
    "platform": "Windows 10/11 x64",
    "version": "0.1.0-beta.4",
    "tagline": "Give your PC lights a bedtime.",
    "description": "Set quiet hours for your PC lights. RGB Pilot runs in the Windows tray and turns compatible MSI Mystic Light LEDs off at night. In the morning it restores your saved effect.",
    "homeHighlights": [
      "Daily RGB schedule",
      "Manual on and off",
      "Free to test"
    ],
    "features": [
      "Start with lights on at 9 AM and off at 8 PM, or choose your own hours.",
      "Save your daytime effect from Mystic Light and restore it each morning.",
      "Turn lights on or off until the next scheduled change. Select Automatic to return sooner.",
      "Apply the current schedule at Windows sign-in and after waking from sleep.",
      "Retry automatically if MSI takes a little longer to respond at startup.",
      "Pause the schedule and keep your current lighting while you try a new effect."
    ],
    "installSteps": [
      "In MSI Center, confirm that Mystic Light controls your LEDs and that Off darkens the areas you want to schedule.",
      "Check the installer checksum in the release notes. Run setup from your Windows administrator account.",
      "Updating from beta 2 or 3? Choose Exit in the tray menu, then select Update RGB Pilot in setup. Your schedule and saved effect carry over.",
      "For a new installation, choose Use existing & install when setup finds a verified copy. Otherwise browse for the SDK ZIP or x64 DLL, or choose Get from MSI & install. Approve setup with the same Windows account.",
      "Set a built-in daytime effect in Mystic Light. In RGB Pilot, choose your hours and select Save & enable.",
      "Try Lights off, then Lights on. Confirm the LEDs change, select Automatic and enable Start when I sign in to Windows if desired.",
      "Close the window to keep the schedule running. Choose Exit in the tray menu to stop the app."
    ],
    "goodToKnow": [
      "Requires 64-bit Windows 10 or 11, .NET Framework 4.8, an administrator account and compatible MSI hardware. Keep MSI Center and Mystic Light installed.",
      "Only lighting areas that the MSI software exposes with an Off effect can be scheduled. Live per-LED effects are outside this beta.",
      "Lighting can come on during boot. The optional startup task runs after you sign in and MSI becomes available.",
      "Avoid running a second RGB scheduler. Pause RGB Pilot before changing your daytime effect in Mystic Light.",
      "To remove it, choose Exit in the tray, then uninstall RGB Pilot from Windows Settings. Your MSI software stays installed.",
      "RGB Pilot is an independent Pilot Light Apps utility. MSI has not endorsed it."
    ],
    "guides": [
      {
        "title": "MSI Mystic Light downloads",
        "description": "Find MSI Center and the Mystic Light SDK on the MSI website. Setup also accepts the original SDK 1.0.0.08 ZIP.",
        "url": "https://www.msi.com/Landing/mystic-light-rgb-gaming-pc/download"
      }
    ],
    "feedback": {
      "title": "Does your MSI lighting follow the schedule?",
      "intro": "We’re looking for testers with a 64-bit Windows 10 or 11 PC and working MSI Mystic Light. If you already have the beta, try a short off and on schedule while your PC is awake. Check whether the saved effect returns. Then try sleep and wake, or check after your next sign-in. Email",
      "email": "support@pilotlightapps.com",
      "subject": "RGB Pilot beta 4 test",
      "request": "with your MSI model, Windows version, which lights you tried, the times you chose and what happened. Successful tests help us confirm which hardware works, too.",
      "privacy": "For an issue, include the steps and a screenshot if useful. Hide personal information, serial numbers and private file paths. Restore your usual hours when you finish."
    },
    "image": "assets/rgb-pilot-screenshot-beta4.png",
    "imageWidth": 592,
    "imageHeight": 704,
    "imageAlt": "RGB Pilot preview showing the daily schedule, temporary lighting controls and Windows sign-in option",
    "downloadLabel": "Download the free beta",
    "shortDownloadLabel": "Download beta",
    "downloadUrl": "https://github.com/pilotlightapps/Pilot-Light-Apps/releases/download/rgb-pilot-v0.1.0-beta.4-public-test/RGBPilot-Setup-0.1.0-beta.4-x64.exe",
    "downloadNotice": {
      "title": "Unsigned Windows beta for MSI Mystic Light",
      "testerInvite": true,
      "text": "This build requires administrator approval. Windows may show an unknown publisher warning. Verify the SHA-256 checksum before running it. Setup can reuse a verified local MSI library or download one directly from MSI. Need help with setup?",
      "detailsLabel": "Release notes and checksum",
      "detailsUrl": "https://github.com/pilotlightapps/Pilot-Light-Apps/releases/tag/rgb-pilot-v0.1.0-beta.4-public-test"
    }
  }
];
