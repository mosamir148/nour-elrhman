import React from 'react';
import { useTranslation } from 'react-i18next';
import { Target, Eye, BookOpen, Heart, Lightbulb, Globe2, Users2, Sparkles } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const values = [
    { icon: Sparkles, text: t('about.value1') },
    { icon: Heart, text: t('about.value2') },
    { icon: Lightbulb, text: t('about.value3') },
    { icon: Globe2, text: t('about.value4') },
    { icon: BookOpen, text: t('about.value5') },
    { icon: Users2, text: t('about.value6') }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('about.title')}
          </h1>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mr-4 rtl:ml-4 rtl:mr-0">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {t('about.missionTitle')}
                </h2>
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {t('about.missionText')}
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
                  alt="Mission"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80"
                  alt="Vision"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mr-4 rtl:ml-4 rtl:mr-0">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {t('about.visionTitle')}
                </h2>
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {t('about.visionText')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('about.storyTitle')}
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {t('about.storyText')}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('about.valuesTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 rtl:ml-4 rtl:mr-0 flex-shrink-0">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {value.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">
            {t('home.ctaTitle')}
          </h3>
          <p className="text-xl mb-8 text-white/90">
            {t('home.ctaText')}
          </p>
          <button className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            {t('home.ctaButton')}
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
