export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10221c",
        moss: "#1f5f4a",
        sand: "#f5efe4",
        ember: "#ff7a59",
        sky: "#b8e1dd"
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Trebuchet MS", "sans-serif"]
      },
      boxShadow: {
        card: "0 18px 45px rgba(16, 34, 28, 0.12)"
      }
    }
  },
  plugins: []
};
