"use client"

export default function MainWrapper({ children }) {
  return (
    <div className="antialiased">
      {children}
    </div>
  );
}
