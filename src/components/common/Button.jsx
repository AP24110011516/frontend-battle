export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm transition-all duration-200 focus:outline-none";
  
  const variants = {
    primary: "bg-[var(--color-forsythia)] text-[var(--color-oceanic-noir)] hover:bg-[#E5B401] hover:shadow-lg animate-glow",
    secondary: "bg-[var(--color-deep-saffron)] text-white hover:bg-[#E58A2D]",
    outline: "bg-transparent border-2 border-[var(--color-nocturnal-expedition)] text-[var(--color-nocturnal-expedition)] hover:bg-[var(--color-mystic-mint)]",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
