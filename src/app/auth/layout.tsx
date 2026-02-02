export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        {/* You can add a common auth header or back button here if needed */}
      {children}
    </div>
  );
}
