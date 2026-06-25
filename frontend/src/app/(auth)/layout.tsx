export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-deepBlue flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-card rounded-xl shadow-2xl p-8 border border-white/10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emeraldSuccess to-purpleAccent bg-clip-text text-transparent">
            CareerTwin
          </h1>
          <p className="text-muted-foreground mt-2">Your AI Career Companion</p>
        </div>
        {children}
      </div>
    </div>
  );
}
