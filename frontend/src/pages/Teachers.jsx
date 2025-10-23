import React from 'react';
import { useTranslation } from 'react-i18next';
import { Award, BookOpen, GraduationCap } from 'lucide-react';

const Teachers = () => {
  const { t } = useTranslation();

  const teachers = [
    {
      id: 'mohamed_badry',
      name: t('teachers.mohamed_badry.name'),
      title: t('teachers.mohamed_badry.title'),
      experience: t('teachers.mohamed_badry.experience'),
      bio: t('teachers.mohamed_badry.bio'),
      specialties: t('teachers.mohamed_badry.specialties'),
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
    },
    {
      id: 'ali_abdelgawad',
      name: t('teachers.ali_abdelgawad.name'),
      title: t('teachers.ali_abdelgawad.title'),
      experience: t('teachers.ali_abdelgawad.experience'),
      bio: t('teachers.ali_abdelgawad.bio'),
      specialties: t('teachers.ali_abdelgawad.specialties'),
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('teachers.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('teachers.subtitle')}
          </p>
        </div>
      </div>

      {/* Teachers Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:w-3/5">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {teacher.name}
                      </h3>
                      <p className="text-primary font-semibold text-lg mb-2">
                        {teacher.title}
                      </p>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Award className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                        <span className="text-sm">{teacher.experience}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                      {teacher.bio}
                    </p>

                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                      <div className="flex items-start">
                        <BookOpen className="w-5 h-5 text-primary mr-2 rtl:ml-2 rtl:mr-0 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                            Specialties:
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {teacher.specialties}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn With Us Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Certified Experts
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                All our teachers hold certifications from prestigious Islamic institutions
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Personalized Approach
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Each student receives individualized attention and customized lesson plans
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Proven Results
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our students consistently show remarkable improvement in their studies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Learn with Our Expert Teachers?
          </h3>
          <p className="text-xl mb-8 text-white/90">
            Book your first trial lesson today and experience quality Islamic education
          </p>
          <button className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            {t('home.ctaButton')}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Teachers;
