/** Fastlink Technology: brand settings. Change a colour, font or screen size here and it changes everywhere. */
module.exports = {
  content: ['./public/**/*.html', './public/js/*.js'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    // max-sm: phones · max-md: large phones · max-lg: tablets · max-xl: small laptops · max-2xl: menu button instead of menu
    screens: { sm: '561px', md: '701px', lg: '861px', tab: '901px', xl: '1001px', '2xl': '1180px' },
    extend: {
      colors: {
        navy: 'var(--plum)',   // dark sections, dark buttons
        ember: 'var(--ember)', // logo orange: buttons and choices only
        page: 'var(--bg)',
        ink: 'var(--ink)',     // main text
        mute: 'var(--mute)',   // quiet text
        line: 'var(--line)',   // borders
        soft: 'var(--soft)',   // light section background
        card: 'var(--card)',
      },
      fontFamily: {
        head: ['Gabarito', '"Trebuchet MS"', 'system-ui', 'sans-serif'],
        body: ['Instrument', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
}
