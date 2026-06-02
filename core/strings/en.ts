export const strings = {
  nav: {
    logo: 'Morpho',
    links: {
      features: 'Features',
      formats: 'Formats',
      howItWorks: 'How it works',
      faq: 'FAQ',
    },
    themeToggle: {
      toDark: 'Dark mode',
      toLight: 'Light mode',
    },
  },

  hero: {
    eyebrow: 'Free · Runs in your browser · No signup ever',
    titleStart: 'Convert',
    titleItalic: 'any',
    titleMiddle: 'image.',
    titleAccent: 'In under a second.',
    subtitle:
      'Drop your file, pick your format — done. Everything runs inside your browser. Your photos never leave your device.',
  },

  dropZone: {
    title: 'Drop your image here',
    hint: 'or',
    hintLink: 'click to browse',
    hintFormats: 'Any image format',
    dragActive: 'Drop to convert',
  },

  formatSelector: {
    fromLabel: 'From',
    toLabel: 'To',
    swapLabel: 'Swap formats',
    avifChecking: 'AVIF (Checking...)',
    convertButton: 'Convert Image →',
    convertingButton: 'Converting...',
  },

  converting: {
    title: 'Converting...',
    subtitle: 'Applying local transform',
  },

  success: {
    title: 'Conversion complete',
    subtitle: 'Your image is ready to download',
    downloadButton: 'Download',
    resetButton: 'Convert another image',
  },

  errors: {
    fileTooLarge: 'File is too large. Please select an image under 50MB.',
    invalidFileType: 'Invalid file type. Only images are supported.',
    alreadyTargetFormat: 'The image is already in the target format.',
    heicModuleLoad: 'Failed to load the HEIC decoder module. Check your connection.',
    heicDecode: 'Failed to decode HEIC/HEIF image. The file might be corrupted.',
    canvasInit: 'Failed to initialize rendering engine.',
    imageParse: 'Failed to parse the image data.',
    fileRead: 'Failed to read the file from disk.',
    unknownError: 'An unexpected error occurred.',
    unsupportedFormat: (label: string) =>
      `${label} encoding is not yet supported in-browser.`,
    browserNoSupport: (label: string) =>
      `Your browser does not support encoding to ${label}.`,
  },

  stats: {
    conversions: { value: '2M+', label: 'Conversions done' },
    speed: { value: '<1s', label: 'Average speed' },
    privacy: { value: '100%', label: 'Private & local' },
  },

  trust: {
    noUpload: 'No upload required',
    noQualityLoss: 'Zero quality loss',
    free: '100% free',
  },

  features: {
    eyebrow: 'Why Morpho',
    title: 'Built different, by design.',
    subtitle: 'Every choice we made puts you — and your privacy — first.',
    items: [
      {
        icon: '⚡',
        title: 'Lightning-fast processing',
        desc: "No server queues. Your browser's own engine converts images in milliseconds.",
      },
      {
        icon: '🔒',
        title: '100% private by architecture',
        desc: 'Files never leave your device. There is no server, no upload, no account.',
      },
      {
        icon: '✨',
        title: 'Pixel-perfect output',
        desc: 'Our algorithms map pixel data directly with no intermediate compression steps.',
      },
      {
        icon: '♾️',
        title: 'No limits, no account',
        desc: 'Convert unlimited files, any size, any time. No credit card, no email, no rate limits.',
      },
      {
        icon: '📱',
        title: 'HEIC for every device',
        desc: 'iPhone photos automatically saved as HEIC? Convert them to JPG or PNG in one click.',
      },
      {
        icon: '🌐',
        title: 'Works offline',
        desc: 'Load the page once and Morpho works without an internet connection.',
      },
    ],
  },

  formats: {
    eyebrow: 'Supported Conversions',
    title: 'Every format. Every direction.',
    subtitle:
      'Click any conversion below to jump straight to the converter, pre-configured and ready.',
  },

  howItWorks: {
    eyebrow: 'How it works',
    title: "Three steps. That's literally it.",
    steps: [
      {
        num: '01',
        title: 'Drop your image',
        desc: 'Drag and drop any image file onto the converter — or click to browse.',
      },
      {
        num: '02',
        title: 'Pick your format',
        desc: 'Select the output format from the dropdown. The source format is detected automatically.',
      },
      {
        num: '03',
        title: 'Download & done',
        desc: 'Click Convert. Watch the progress ring fill up. Then hit Download.',
      },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions answered.',
    items: [
      {
        q: 'Is Morpho actually free — no hidden costs?',
        a: 'Yes, completely free. Because all processing runs inside your browser, we have no server costs to pass on. There are no premium tiers, no file size limits, no watermarks, and no account required.',
      },
      {
        q: 'How is my privacy guaranteed?',
        a: 'Your images are processed entirely using the Web APIs built into your browser. No data is ever sent to any server. It is private at the architectural level, not just by policy.',
      },
      {
        q: 'How do I convert an iPhone HEIC photo to JPG?',
        a: 'Select your HEIC file using the upload area above. The format is auto-detected. Set the output to JPG using the dropdown, then click Convert.',
      },
      {
        q: 'Does converting WebP to PNG reduce quality?',
        a: 'No. When converting from any format to PNG (a lossless format), pixel data is mapped 1:1 with no recompression.',
      },
      {
        q: 'Why should I use WebP instead of JPG or PNG?',
        a: 'WebP offers significantly smaller file sizes than JPG or PNG at equivalent visual quality — typically 25–34% smaller.',
      },
      {
        q: 'Is there a file size or batch limit?',
        a: "There is no artificial limit. The practical limit is your device's available memory. Images up to 50MB process without issue on most modern devices.",
      },
    ],
  },

  cta: {
    title: 'Ready to convert?',
    titleAccent: 'It takes five seconds.',
    subtitle: 'No signup. No waiting. No nonsense.',
    button: 'Start Converting Free',
  },

  footer: {
    links: ['Privacy Policy', 'Terms of Service', 'About', 'Contact Us', 'GitHub'],
    copy: '© 2025 Morpho. All rights reserved. Built for speed and privacy. Zero server-side processing.',
  },

  cookie: {
    message:
      'We use cookies to improve your experience. Analytics help us understand how Morpho is used.',
    acceptAll: 'Accept All',
    necessaryOnly: 'Necessary Only',
    learnMore: 'Privacy Policy',
  },

  notFound: {
    title: '404 — Page not found',
    subtitle: 'The page you are looking for does not exist.',
    button: 'Back to Morpho',
  },

  error: {
    title: 'Something went wrong',
    subtitle: 'An unexpected error occurred. Please try again.',
    button: 'Try again',
  },

  about: {
    title: 'About Morpho',
    body: 'Morpho is a free, private, browser-based image converter. No uploads. No accounts. No nonsense.',
  },

  contact: {
    title: 'Contact',
    body: 'Have feedback or a bug to report? We would love to hear from you.',
  },

  privacy: {
    title: 'Privacy Policy',
  },

  terms: {
    title: 'Terms of Service',
  },
} as const;