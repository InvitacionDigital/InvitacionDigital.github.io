const conAlfa = (variable) => `color-mix(in srgb, var(${variable}) calc(<alpha-value> * 100%), transparent)`

/** @type {import('tailwindcss').Config} */
// Los colores salen de variables CSS que main.jsx define a partir de "colores" del invitacion.json.
export default {
  content: ['./index.html', './invitacion.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        lg: '0 0 15px -1px color-mix(in srgb, var(--c-primario) 90%, transparent)',
        modal: '0 0 490px 7000px color-mix(in srgb, var(--c-claro) 90%, transparent)',
        btn: 'inset 0 1px 2px #ffffff30, 0 1px 2px var(--c-primario), 0 2px 4px var(--c-primario)',
      },
      fontFamily: {
        dance: ['Dancing Script', 'cursive'],
        sans: ['Montserrat', 'sans-serif'],
        pop: ['Poppins', 'sans-serif'],
        play: ['Playfair Display', 'serif'],
        corm: ['Cormorant Garamond', 'serif'],
        vibes: ['Great Vibes', 'cursive'],
        jost: ['Jost', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      // <alpha-value> permite usar opacidades (text-primary/70) con colores que vienen de variables CSS.
      colors: {
        primary: conAlfa('--c-primario'),
        'dark-primary': conAlfa('--c-oscuro'),
        secondary: conAlfa('--c-claro'),
        golden: conAlfa('--c-detalle'),
        footer: conAlfa('--c-pie'),
      },
    },
  },
}
