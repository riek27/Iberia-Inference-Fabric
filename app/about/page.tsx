export default function About() {
  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About Iberia Inference Fabric
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              We&apos;re building Europe&apos;s sovereign AI infrastructure—combining cutting-edge 
              optimization techniques with strict data sovereignty to empower European 
              enterprises in the age of AI.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                To democratize access to large language models for European organizations 
                by providing cost-effective, sovereign, and compliant AI infrastructure 
                that respects data privacy and European values.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                We believe that European enterprises shouldn&apos;t have to choose between 
                innovation and compliance, or between performance and sovereignty.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Madrid?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Strategic data center hub with excellent connectivity
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Access to top engineering talent
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Strong data protection regulations aligned with EU standards
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Growing AI and tech ecosystem
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sovereignty First",
                description: "All infrastructure and data remain within EU borders, ensuring compliance with European regulations and values."
              },
              {
                title: "Cost Efficiency",
                description: "We leverage advanced optimization techniques to make AI accessible without compromising on performance."
              },
              {
                title: "Transparency",
                description: "Clear pricing, open communication about data handling, and straightforward terms of service."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export const metadata = {
  title: 'About Us - Iberia Inference Fabric',
  description: 'Learn about our mission to provide sovereign, cost-effective AI infrastructure for European enterprises from our Madrid headquarters.',
}