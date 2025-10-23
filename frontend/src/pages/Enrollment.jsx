import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { User, Mail, MapPin, Calendar, BookOpen, CreditCard, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Enrollment = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    age: '',
    country: '',
    phone: '',
    preferredSchedule: 'morning',
    courseId: location.state?.selectedPlan || 'standard',
    paymentMethod: 'stripe'
  });

  const courses = [
    {
      id: 'basic',
      name: t('prices.basicTitle'),
      price: '$50',
      period: t('prices.basicPeriod'),
      features: [
        t('prices.basicFeature1'),
        t('prices.basicFeature2'),
        t('prices.basicFeature3')
      ]
    },
    {
      id: 'standard',
      name: t('prices.standardTitle'),
      price: '$80',
      period: t('prices.standardPeriod'),
      features: [
        t('prices.standardFeature1'),
        t('prices.standardFeature2'),
        t('prices.standardFeature3')
      ]
    },
    {
      id: 'premium',
      name: t('prices.premiumTitle'),
      price: '$120',
      period: t('prices.premiumPeriod'),
      features: [
        t('prices.premiumFeature1'),
        t('prices.premiumFeature2'),
        t('prices.premiumFeature3')
      ]
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      // Process payment and enrollment
      handlePayment();
    }
  };

  const handlePayment = () => {
    // In production, integrate with Stripe/PayPal
    console.log('Processing payment:', formData);
    setStep(4); // Success screen
    
    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const selectedCourse = courses.find(c => c.id === formData.courseId);

  if (!user) {
    navigate('/login', { state: { from: '/enrollment' } });
    return null;
  }

  if (step === 4) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Enrollment Successful! 🎉
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Welcome to Noor Al-Rahman Academy! Your journey to learning the Qur'an and Arabic begins now.
            </p>
            <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Course:</strong> {selectedCourse?.name}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Amount:</strong> {selectedCourse?.price}{selectedCourse?.period}
              </p>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Check your email for confirmation and next steps...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step >= s ? 'bg-primary text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`w-20 h-1 ${
                    step > s ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step >= 1 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Personal Info
            </span>
            <span className={step >= 2 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Select Course
            </span>
            <span className={step >= 3 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Payment
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {step === 1 && 'Personal Information'}
            {step === 2 && 'Choose Your Course'}
            {step === 3 && 'Payment Details'}
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Age
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="5"
                        max="18"
                        className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Country
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred Schedule
                  </label>
                  <select
                    name="preferredSchedule"
                    value={formData.preferredSchedule}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="morning">Morning (8 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="evening">Evening (5 PM - 9 PM)</option>
                    <option value="weekend">Weekend</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Course Selection */}
            {step === 2 && (
              <div className="space-y-4">
                {courses.map((course) => (
                  <label
                    key={course.id}
                    className={`block p-6 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.courseId === course.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start">
                      <input
                        type="radio"
                        name="courseId"
                        value={course.id}
                        checked={formData.courseId === course.id}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-primary"
                      />
                      <div className="ml-4 rtl:mr-4 rtl:ml-0 flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {course.name}
                          </h3>
                          <span className="text-2xl font-bold text-primary">
                            {course.price}
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {course.period}
                            </span>
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                              <BookOpen className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-primary" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Order Summary
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Course:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {selectedCourse?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Student:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {formData.fullName}
                      </span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Total:</span>
                        <span className="text-lg font-bold text-primary">
                          {selectedCourse?.price}{selectedCourse?.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    <label className={`block p-4 border-2 rounded-lg cursor-pointer ${
                      formData.paymentMethod === 'stripe'
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}>
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="stripe"
                          checked={formData.paymentMethod === 'stripe'}
                          onChange={handleChange}
                          className="w-5 h-5 text-primary"
                        />
                        <CreditCard className="w-6 h-6 mx-3 text-gray-600 dark:text-gray-400" />
                        <span className="font-medium text-gray-900 dark:text-white">
                          Credit/Debit Card (Stripe)
                        </span>
                      </div>
                    </label>

                    <label className={`block p-4 border-2 rounded-lg cursor-pointer ${
                      formData.paymentMethod === 'paypal'
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}>
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paypal"
                          checked={formData.paymentMethod === 'paypal'}
                          onChange={handleChange}
                          className="w-5 h-5 text-primary"
                        />
                        <div className="w-6 h-6 mx-3 bg-blue-600 rounded flex items-center justify-center">
                          <span className="text-white text-xs font-bold">P</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          PayPal
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  🔒 Your payment information is secure and encrypted. By completing this purchase, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                className="ml-auto px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors"
              >
                {step < 3 ? 'Continue' : 'Complete Payment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Enrollment;
