import DemoForm from '../components/DemoForm'

export default function Demo() {
  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Request a Demo
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              See how Iberia Inference Fabric can reduce your AI costs by up to 70% 
              while ensuring full GDPR compliance. Get a personalized demo and 
              free trial tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <DemoForm />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Why Choose Iberia Inference Fabric?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Cost Savings",
                  description: "Reduce your LLM inference costs by up to 70% with our advanced optimization techniques."
                },
                {
                  title: "Data Sovereignty",
                  description: "All data processed and stored in EU data centers with full GDPR compliance."
                },
                {
                  title: "Enterprise Ready",
                  description: "Plug-and-play API integration with support for your existing workflows."
                },
                {
                  title: "Expert Support",
                  description: "Dedicated European support team with deep AI infrastructure expertise."
                }
              ].map((benefit, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export const metadata = {
  title: 'Request Demo - Iberia Inference Fabric',
  description: 'Get a personalized demo of our sovereign AI infrastructure. See how you can reduce LLM inference costs by up to 70% with GDPR compliance.',
}