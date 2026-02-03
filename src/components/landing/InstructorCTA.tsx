import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function InstructorCTA() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="relative isolate overflow-hidden bg-slate-900 px-6 py-24 shadow-2xl rounded-3xl sm:px-24 xl:py-32">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="max-w-xl">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Become an Expert Instructor
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        Share your professional expertise and empower the next generation of Ethiopian talent. Earn by contributing to career advancement.
                    </p>
                    <div className="mt-10 flex items-
                    center gap-x-6">
                        <Link href="/teach"><Button className="bg-[#4ADE80] text-slate-900 hover:bg-[#4ADE80]/90 font-semibold h-12 px-8">
                            Apply to Teach
                        </Button>
                        </Link>
                        
                    </div>
                </div>
                
                <div className="relative">
                   {/* Placeholder for the image card in the design */}
                   <div className="relative mx-auto rounded-xl bg-orange-100 p-6 shadow-xl transform rotate-2 lg:max-w-md">
                        <div className="aspect-[4/3] bg-teal-800 rounded-lg mb-4 opacity-80"></div>
                        <p className="font-bold text-slate-900 text-lg">"Teaching on EthioStudy allowed me to impact thousands of careers across Ethiopia."</p>
                        <p className="text-sm font-medium text-emerald-600 mt-2">- Marta, Lead Data Scientist</p>
                   </div>
                </div>
            </div>

             {/* Background decoration */}
            <svg
                viewBox="0 0 1024 1024"
                className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
                aria-hidden="true"
            >
                <circle cx={512} cy={512} r={512} fill="url(#gradient-id)" fillOpacity="0.15" />
                <defs>
                <radialGradient id="gradient-id">
                    <stop stopColor="#4ADE80" />
                    <stop offset={1} stopColor="#4ADE80" />
                </radialGradient>
                </defs>
            </svg>
        </div>
    </div>
  )
}
