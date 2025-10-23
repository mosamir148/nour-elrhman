import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Star } from 'lucide-react';
import EnrollButton from '../components/EnrollButton';

const Prices = () => {
  const { t } = useTranslation();

  const plans = [
    {
      id: 'basic',
      name: t('prices.basicTitle'),
      price: t('prices.basicPrice'),
      period: t('prices.basicPeriod'),
      popular: false,
      features: [
        t('prices.basicFeature1'),
        t('prices.basicFeature2'),
        t('prices.basicFeature3'),
        t('prices.basicFeature4'),
        t('prices.basicFeature5')
      ]
    },
    {
      id: 'standard',
      name: t('prices.standardTitle'),
      price: t('prices.standardPrice'),
      period: t('prices.standardPeriod'),
      popular: true,
      features: [
        t('prices.standardFeature1'),
        t('prices.standardFeature2'),
        t('prices.standardFeature3'),
        t('prices.standardFeature4'),
        t('prices.standardFeature5'),
        t('prices.standardFeature6')
      ]
    },
    {
      id: 'premium',
      name: t('prices.premiumTitle'),
      price: t('prices.premiumPrice'),
      period: t('prices.premiumPeriod'),
      popular: false,
      features: [
        t('prices.premiumFeature1'),
        t('prices.premiumFeature2'),
        t('prices.premiumFeature3'),
        t('prices.premiumFeature4'),
        t('prices.premiumFeature5'),
        t('prices.premiumFeature6'),
        t('prices.premiumFeature7'),
        t('prices.premiumFeature8')
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('prices.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('prices.subtitle')}
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow ${
                  plan.popular ? 'ring-4 ring-primary scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full flex items-center space-x-2 shadow-lg">
                      <Star className="w-4 h-4 fill-white" />
                      <span className="text-sm font-bold">{t('prices.popularBadge')}</span>
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline mb-6">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 ml-2 rtl:mr-2 rtl:ml-0">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mr-3 rtl:ml-3 rtl:mr-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <EnrollButton
                    planId={plan.id}
                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-primary hover:bg-primary-dark text-white'
                        : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
                    }`}
                  >
                    {t('prices.selectButton')}
                  </EnrollButton>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center space-y-4">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              {t('prices.trialNote')}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('prices.paymentMethods')}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Can I switch plans later?
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Yes! You can upgrade or downgrade your plan at any time. Changes will take effect at the start of your next billing cycle.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                What if I need to cancel?
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                You can cancel your subscription at any time with no penalties. You'll continue to have access until the end of your current billing period.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Do you offer family discounts?
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Yes! Families with multiple children receive special discounted rates. Contact us for more information about our family packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-xl mb-8 text-white/90">
            Choose your plan and begin your child's learning journey today
          </p>
          <button className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            {t('home.ctaButton')}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Prices;
