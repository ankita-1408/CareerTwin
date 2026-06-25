export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col p-4">
      <div className="flex-1 max-w-4xl w-full mx-auto flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
}
