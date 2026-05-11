const colors = {
  primary:    "#4f46e5",
  danger:     "#e53e3e",
  success:    "#38a169",
  purple:     "#805ad5",
  dark:       "#1a202c",
  gray:       "#718096",
  lightGray:  "#e2e8f0",
  background: "#f0f4f8",
  white:      "#ffffff",
} as const;

export type ColorKey = keyof typeof colors;
export default colors;