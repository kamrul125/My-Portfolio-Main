export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at top, rgba(99, 102, 241, 0.16), transparent 30%), radial-gradient(circle at bottom right, rgba(236, 72, 153, 0.12), transparent 24%)',
      },
      colors: {
        shell: '#f8fafc',
      },
    },
  },
  plugins: [],
};
