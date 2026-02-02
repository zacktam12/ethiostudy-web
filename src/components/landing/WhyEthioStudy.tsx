import { BadgeCheck, Layout, Users } from 'lucide-react';

export default function WhyEthioStudy() {
    const features = [
        {
          name: 'Industry-Recognized Certifications',
          description:
            'Earn credentials that validate your skills and boost your employability in the competitive job market.',
          icon: BadgeCheck,
        },
        {
          name: 'Flexible Learning Paths',
          description:
            'Access online courses anytime, anywhere, designed to fit the busy schedules of working professionals.',
          icon: Layout,
        },
        {
          name: 'Expert-Led Instruction',
          description:
            'Learn from top industry experts and educators with practical experience and local relevance.',
          icon: Users,
        },
      ]

  return (
    <div className="bg-white py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Why EthioStudy for Your Career Growth?</h2>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          We provide a clear pathway for skill acquisition and career advancement, tailored for the Ethiopian professional landscape.
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-gray-50 border border-gray-100">
                <feature.icon className="h-8 w-8 text-gray-900" aria-hidden="true" />
              </div>
              <dt className="text-xl font-semibold leading-7 text-gray-900">
                {feature.name}
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto max-w-xs mx-auto text-sm text-balance">{feature.description}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </div>
  )
}
