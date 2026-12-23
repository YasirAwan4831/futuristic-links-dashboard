"use client"

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="antialiased">
      {children}
    </div>
  );
}
EOF