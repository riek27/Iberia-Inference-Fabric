interface PricingFeature {
  text: string
  included: boolean
}

interface PricingCardProps {
  title: string
  description: string
  price: string
  period: string
  features: PricingFeature[]
  highlighted?: boolean
  ctaText: string
  ctaLink: string
}

export default function PricingCard({
  title,
  description,
  price,
  period,
  features,
  highlighted = false,
  ctaText,
  ctaLink
}: PricingCardProps) {
  return (
    <div className={`relative rounded-2xl p-8 ${
      highlighted 
        ? 'bg-blue-600 text-white ring-2 ring-blue-600 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 transform scale-105' 
        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700'
    }`}>
      
      {highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      
      <h3 className={`text-2xl font-bold mb-2 ${highlighted ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {title}
      </h3>
      <p className={`mb-6 ${highlighted ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
        {description}
      </p>
      
      <div className="mb-6">
        <span className={`text-4xl font-bold ${highlighted ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
          {price}
        </span>
        <span className={`ml-2 ${highlighted ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
          {period}
        </span>
      </div>
      
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <svg
              className={`w-5 h-5 mr-3 flex-shrink-0 ${
                feature.included
                  ? highlighted ? 'text-green-300' : 'text-green-500'
                  : highlighted ? 'text-blue-200' : 'text-gray-400'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {feature.included ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              )}
            </svg>
            <span className={highlighted ? 'text-blue-50' : 'text-gray-600 dark:text-gray-300'}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      
      <a
        href={ctaLink}
        className={`block text-center font-semibold py-3 px-6 rounded-lg transition-all duration-200 ${
          highlighted
            ? 'bg-white text-blue-600 hover:bg-gray-100'
            : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800'
        }`}
      >
        {ctaText}
      </a>
    </div>
  )
}