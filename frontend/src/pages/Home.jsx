import React from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Users, Clock, TrendingUp, Star } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import EnrollButton from '../components/EnrollButton';

const Home = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Users,
      title: t('home.feature1Title'),
      description: t('home.feature1Text')
    },
    {
      icon: BookOpen,
      title: t('home.feature2Title'),
      description: t('home.feature2Text')
    },
    {
      icon: Clock,
      title: t('home.feature3Title'),
      description: t('home.feature3Text')
    },
    {
      icon: TrendingUp,
      title: t('home.feature4Title'),
      description: t('home.feature4Text')
    }
  ];

  const testimonials = [
    {
      text: t('home.testimonial1'),
      author: t('home.testimonial1Author')
    },
    {
      text: t('home.testimonial2'),
      author: t('home.testimonial2Author')
    },
    {
      text: t('home.testimonial3'),
      author: t('home.testimonial3Author')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <HeroSlider />

      {/* Welcome Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('home.welcomeTitle')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('home.welcomeText')}
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('home.whyChooseUs')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('home.testimonialsTitle')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="text-sm font-semibold text-primary">
                  — {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            {t('home.ctaTitle')}
          </h3>
          <p className="text-xl mb-8 text-white/90">
            {t('home.ctaText')}
          </p>
          <EnrollButton>
            {t('home.ctaButton')}
          </EnrollButton>
        </div>
      </section>
    </div>
  );
};

export default Home;
