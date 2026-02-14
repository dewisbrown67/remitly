import { Button } from "@/components/ui/button"

export function AppDownloadSection() {
  return (
    <section className="bg-[hsl(var(--navy))] py-20 text-center">
      <div className="container">
        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Fast. Easy. Reliable.
        </h2>
        <p className="mt-4 text-xl font-semibold text-white">
          Download the app:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button
            variant="secondary"
            size="lg"
            className="h-14 rounded-lg bg-gray-900 px-6 text-white hover:bg-gray-800"
          >
            <span className="flex flex-col items-start text-left">
              <span className="text-xs">GET IT ON</span>
              <span className="font-semibold">Google Play</span>
            </span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="h-14 rounded-lg bg-gray-900 px-6 text-white hover:bg-gray-800"
          >
            <span className="flex flex-col items-start text-left">
              <span className="text-xs">Download on the</span>
              <span className="font-semibold">App Store</span>
            </span>
          </Button>
        </div>
        <p className="mt-6 text-sm text-white/80">
          Scan the code with your phone to get the app
        </p>
        <div className="mx-auto mt-4 flex size-32 items-center justify-center rounded-lg bg-white p-2">
          <div className="size-full bg-gray-200" aria-hidden />
        </div>
      </div>
    </section>
  )
}
