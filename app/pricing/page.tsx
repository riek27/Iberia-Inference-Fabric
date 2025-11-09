import PricingCard from '../components/PricingCard'

export default function Pricing() {
  const plans = [
    {
      title: "Starter",
      description: "Perfect for small teams and proof-of-concepts",
      price: "€499",
      period: "/month",
      features: [
        { text: "Up to 100K tokens per month", included: true },
        { text: "Standard latency", included: true },
        { text: "Basic model optimization", included: true },
        { text: "Email support", included: true },
        { text: "Custom model fine-tuning", included: false },
        { text: "Dedicated infrastructure", included: false },
        { text: "SLA guarantee", included: false },
      ],
      ctaText: "Start Free Trial",
      ctaLink: "/demo"
    },
    {
      title: "Enterprise",
      description: "For organizations with high-volume needs",
      price: "€1,999",
      period: "/month",
      features: [
        { text: "Up to 1M tokens per month", included: true },
        { text: "Low latency guarantees", included: true },
        { text: "Advanced model optimization", included: true },
        { text: "Priority support", included: true },
        { text: "Custom model fine-tuning", included: true },
        { text: "Dedicated infrastructure", included: false },
        { text: "SLA guarantee", included: true },
      ],
      highlighted: true,
      ctaText: "Get Started",
      ctaLink: "/demo"
    },
    {
      title: "Custom",
      description: "Tailored solutions for large deployments",
      price: "Custom",
      period: "",
      features: [
        { text: "Unlimited tokens", included: true },
        { text: "Ultra-low latency", included: true },
        { text: "Full model customization", included: true },
        { text: "24/7 dedicated support", included: true },
        { text: "Custom model fine-tuning", included: true },
        { text: "Dedicated infrastructure", included: true },
        { text: "SLA guarantee", included: true },
      ],
      ctaText: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Cost-effective LLM inference with no hidden fees. 
              <span className="font-semibold text-blue-600 dark:text-blue-400"> Save up to 70% </span>
              compared to traditional cloud providers.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard
                key={index}
                title={plan.title}
                description={plan.description}
                price={plan.price}
                period={plan.period}
                features={plan.features}
                highlighted={plan.highlighted}
                ctaText={plan.ctaText}
                ctaLink={plan.ctaLink}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cost Comparison */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Cost Comparison
            </h2>
            <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6 border-2 border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">70%</div>
                  <div className="text-gray-600 dark:text-gray-300">Average Savings</div>
                </div>
                <div className="p-6 border-2 border-blue-200 dark:border-blue-800 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">100%</div>
                  <div className="text-gray-600 dark:text-gray-300">GDPR Compliant</div>
                </div>
                <div className="p-6 border-2 border-purple-200 dark:border-purple-800 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">24/7</div>
                  <div className="text-gray-600 dark:text-gray-300">EU Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export const metadata = {
  title: 'Pricing - Iberia Inference Fabric',
  description: 'Transparent, cost-effective pricing for sovereign LLM inference. Save up to 70% compared to traditional cloud providers.',
}