import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Check, AlertCircle, Loader } from 'lucide-react';

export default function SchoolRegister() {
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedAuth, setSelectedAuth] = useState(null);
    const totalSteps = 4;

    const { data, setData, post, processing, errors } = useForm({
        // Step 1: Account
        admin_name: '',
        admin_email: '',
        password: '',
        password_confirmation: '',
        auth_method: 'email',

        // Step 2: School Info
        school_name: '',
        school_type: 'high_school',
        email_domain: '',
        country: 'India',
        state: '',
        student_count: '100-500',
        teacher_count: '10-50',
        school_logo: null,

        // Step 3: Verification
        verification_method: 'email',
        official_email: '',

        // Step 4: Setup
        subscription_plan: 'free',
        academic_year: new Date().getFullYear(),
        teacher_join_method: 'domain',
        student_join_method: 'invitation',
    });

    const authProviders = [
        {
            id: 'google',
            name: 'Google',
            logo: '/images/googlelogo.svg',
            description: 'Google Workspace Integration',
        },
        {
            id: 'microsoft',
            name: 'Microsoft',
            logo: '/images/microsoftlogo.svg',
            description: 'Microsoft 365 Education',
        },
    ];

    const schoolTypes = [
        { value: 'elementary', label: 'Elementary School' },
        { value: 'middle', label: 'Middle School' },
        { value: 'high_school', label: 'High School' },
        { value: 'college', label: 'College/University' },
        { value: 'other', label: 'Other Educational Institute' },
    ];

    const verificationMethods = [
        { id: 'email', label: 'Official Email Verification', description: 'Quickest - Verify principal/admin email' },
        { id: 'domain', label: 'Domain TXT Record', description: 'Technical - Add DNS TXT record' },
        { id: 'document', label: 'Document Upload', description: 'Most Secure - Upload school certificate' },
    ];

    const subscriptionPlans = [
        {
            value: 'free',
            label: 'Free',
            price: '₹0',
            features: ['3 Quizzes', '30 Students per Quiz', 'Basic Analytics'],
        },
        {
            value: 'pro',
            label: 'School Pro',
            price: '₹999/month',
            features: ['25 Quizzes', '100 Students', 'AI Generation (100 Q/mo)', 'Advanced Analytics'],
            popular: true,
        },
        {
            value: 'enterprise',
            label: 'Enterprise',
            price: 'Custom',
            features: ['Unlimited Everything', 'Dedicated Support', 'Custom Integration'],
        },
    ];

    const teacherJoinMethods = [
        { value: 'domain', label: 'Domain Auto-Join', description: 'Anyone with @school.edu auto-joins' },
        { value: 'invite_link', label: 'Invite Link', description: 'Share unique link with teachers' },
        { value: 'approval', label: 'Approval Required', description: 'Review each teacher request' },
    ];

    const handleAuthProvider = (providerId) => {
        setSelectedAuth(providerId);
        setData('auth_method', providerId);
    };

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('school_logo', file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/school-register', {
            onSuccess: () => {
                // Will redirect to verification page
            },
        });
    };

    const isStep1Valid = data.admin_name && data.admin_email && data.password && data.password === data.password_confirmation;
    const isStep2Valid = data.school_name && data.email_domain && data.state;
    const isStep3Valid = data.verification_method && (data.verification_method === 'email' ? data.official_email : true);
    const isStep4Valid = data.subscription_plan && data.academic_year;

    const stepValidations = [isStep1Valid, isStep2Valid, isStep3Valid, isStep4Valid];

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
            <Head title="Register Your School - Nexus Quiz" />

            {/* Background Decorations */}
            <div className="absolute top-10 right-10 w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>

            <div className="w-full max-w-2xl relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-3 group mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-pink-500/50 group-hover:scale-110 transition-transform">
                            N
                        </div>
                        <span className="text-3xl font-bold text-white">Nexus Quiz</span>
                    </Link>
                    <h1 className="text-3xl font-bold text-white mb-2">Register Your School</h1>
                    <p className="text-pink-200">Step {currentStep} of {totalSteps}: {['Account Setup', 'School Information', 'Verification', 'Configuration'][currentStep - 1]}</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex gap-2">
                        {Array.from({ length: totalSteps }).map((_, i) => (
                            <div
                                key={i}
                                className={`flex-1 h-2 rounded-full transition-all ${i < currentStep
                                    ? 'bg-gradient-to-r from-pink-500 to-purple-500'
                                    : i === currentStep - 1
                                        ? 'bg-pink-400'
                                        : 'bg-white/20'
                                }`}
                            ></div>
                        ))}
                    </div>
                </div>

                {/* Main Card */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* STEP 1: Account Creation */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-fadeIn">
                                <h2 className="text-2xl font-bold text-white">Create Your Account</h2>
                                <p className="text-pink-200">You'll be the school administrator</p>

                                {/* Auth Method Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-pink-200 mb-4">
                                        Choose Sign-up Method
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {authProviders.map((provider) => (
                                            <button
                                                key={provider.id}
                                                type="button"
                                                onClick={() => handleAuthProvider(provider.id)}
                                                className={`p-4 rounded-xl border-2 transition-all ${selectedAuth === provider.id
                                                    ? 'border-pink-500 bg-pink-500/20'
                                                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                                                }`}
                                            >
                                                <img src={provider.logo} alt={provider.name} className="h-6 mx-auto mb-2" />
                                                <div className="font-medium text-white">{provider.name}</div>
                                                <div className="text-xs text-pink-200">{provider.description}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Email Method */}
                                <div>
                                    <label htmlFor="admin_name" className="block text-sm font-medium text-pink-200 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        id="admin_name"
                                        type="text"
                                        value={data.admin_name}
                                        onChange={(e) => setData('admin_name', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        placeholder="John Doe"
                                    />
                                    {errors.admin_name && <p className="mt-1 text-sm text-red-400">{errors.admin_name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="admin_email" className="block text-sm font-medium text-pink-200 mb-2">
                                        School Email Address
                                    </label>
                                    <input
                                        id="admin_email"
                                        type="email"
                                        value={data.admin_email}
                                        onChange={(e) => setData('admin_email', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        placeholder="admin@school.edu"
                                    />
                                    {errors.admin_email && <p className="mt-1 text-sm text-red-400">{errors.admin_email}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="password" className="block text-sm font-medium text-pink-200 mb-2">
                                            Password
                                        </label>
                                        <input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                            placeholder="••••••••"
                                        />
                                        {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="password_confirmation" className="block text-sm font-medium text-pink-200 mb-2">
                                            Confirm Password
                                        </label>
                                        <input
                                            id="password_confirmation"
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: School Information */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-fadeIn">
                                <h2 className="text-2xl font-bold text-white">School Information</h2>
                                <p className="text-pink-200">Help us understand your institution better</p>

                                <div>
                                    <label htmlFor="school_name" className="block text-sm font-medium text-pink-200 mb-2">
                                        School/College Name
                                    </label>
                                    <input
                                        id="school_name"
                                        type="text"
                                        value={data.school_name}
                                        onChange={(e) => setData('school_name', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        placeholder="e.g., Greenwood High School"
                                    />
                                    {errors.school_name && <p className="mt-1 text-sm text-red-400">{errors.school_name}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="school_type" className="block text-sm font-medium text-pink-200 mb-2">
                                            Institution Type
                                        </label>
                                        <select
                                            id="school_type"
                                            value={data.school_type}
                                            onChange={(e) => setData('school_type', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        >
                                            {schoolTypes.map((type) => (
                                                <option key={type.value} value={type.value}>
                                                    {type.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="email_domain" className="block text-sm font-medium text-pink-200 mb-2">
                                            Email Domain
                                        </label>
                                        <div className="flex items-center">
                                            <span className="text-white pr-2">@</span>
                                            <input
                                                id="email_domain"
                                                type="text"
                                                value={data.email_domain}
                                                onChange={(e) => setData('email_domain', e.target.value)}
                                                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                                placeholder="school.edu"
                                            />
                                        </div>
                                        {errors.email_domain && <p className="mt-1 text-sm text-red-400">{errors.email_domain}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="country" className="block text-sm font-medium text-pink-200 mb-2">
                                            Country
                                        </label>
                                        <select
                                            id="country"
                                            value={data.country}
                                            onChange={(e) => setData('country', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        >
                                            <option value="India">India</option>
                                            <option value="USA">USA</option>
                                            <option value="UK">UK</option>
                                            <option value="Canada">Canada</option>
                                            <option value="Australia">Australia</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="state" className="block text-sm font-medium text-pink-200 mb-2">
                                            State/Region
                                        </label>
                                        <input
                                            id="state"
                                            type="text"
                                            value={data.state}
                                            onChange={(e) => setData('state', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                            placeholder="e.g., Karnataka"
                                        />
                                        {errors.state && <p className="mt-1 text-sm text-red-400">{errors.state}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="student_count" className="block text-sm font-medium text-pink-200 mb-2">
                                            Number of Students
                                        </label>
                                        <select
                                            id="student_count"
                                            value={data.student_count}
                                            onChange={(e) => setData('student_count', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        >
                                            <option value="1-100">1-100</option>
                                            <option value="100-500">100-500</option>
                                            <option value="500-1000">500-1,000</option>
                                            <option value="1000-5000">1,000-5,000</option>
                                            <option value="5000+">5,000+</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="teacher_count" className="block text-sm font-medium text-pink-200 mb-2">
                                            Number of Teachers
                                        </label>
                                        <select
                                            id="teacher_count"
                                            value={data.teacher_count}
                                            onChange={(e) => setData('teacher_count', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                        >
                                            <option value="1-10">1-10</option>
                                            <option value="10-50">10-50</option>
                                            <option value="50-100">50-100</option>
                                            <option value="100-500">100-500</option>
                                            <option value="500+">500+</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Verification */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-fadeIn">
                                <h2 className="text-2xl font-bold text-white">Verify Your School</h2>
                                <p className="text-pink-200">Choose how you'd like to verify your institution</p>

                                <div className="space-y-3">
                                    {verificationMethods.map((method) => (
                                        <label
                                            key={method.id}
                                            className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all ${data.verification_method === method.id
                                                ? 'border-pink-500 bg-pink-500/20'
                                                : 'border-white/20 bg-white/5 hover:bg-white/10'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="verification_method"
                                                value={method.id}
                                                checked={data.verification_method === method.id}
                                                onChange={(e) => setData('verification_method', e.target.value)}
                                                className="mt-1 mr-4"
                                            />
                                            <div>
                                                <div className="font-medium text-white">{method.label}</div>
                                                <div className="text-sm text-pink-200">{method.description}</div>
                                            </div>
                                        </label>
                                    ))}
                                </div>

                                {/* Email Verification Input */}
                                {data.verification_method === 'email' && (
                                    <div>
                                        <label htmlFor="official_email" className="block text-sm font-medium text-pink-200 mb-2">
                                            Official Email (Principal/Director)
                                        </label>
                                        <input
                                            id="official_email"
                                            type="email"
                                            value={data.official_email}
                                            onChange={(e) => setData('official_email', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                            placeholder="principal@school.edu"
                                        />
                                        <p className="text-xs text-pink-200 mt-2">
                                            We'll send a verification link to this email address.
                                        </p>
                                    </div>
                                )}

                                {/* Domain TXT Record */}
                                {data.verification_method === 'domain' && (
                                    <div className="bg-white/5 border border-white/20 rounded-xl p-4 space-y-3">
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                                            <div className="text-sm text-pink-200">
                                                <p className="font-medium mb-2">Add this TXT record to your domain:</p>
                                                <code className="block bg-white/10 p-2 rounded text-white text-xs break-all mb-2">
                                                    nexusquiz-verify={data.email_domain || 'domain'}
                                                </code>
                                                <p className="text-xs">After adding the record, we'll verify within 5-10 minutes.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* STEP 4: Configuration */}
                        {currentStep === 4 && (
                            <div className="space-y-6 animate-fadeIn">
                                <h2 className="text-2xl font-bold text-white">Customize Your Setup</h2>
                                <p className="text-pink-200">Configure your school preferences</p>

                                {/* Subscription Plan */}
                                <div>
                                    <label className="block text-sm font-medium text-pink-200 mb-4">
                                        Choose Your Plan
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {subscriptionPlans.map((plan) => (
                                            <label
                                                key={plan.value}
                                                className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${data.subscription_plan === plan.value
                                                    ? 'border-pink-500 bg-pink-500/20'
                                                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                                                }`}
                                            >
                                                {plan.popular && (
                                                    <div className="absolute -top-3 left-4 bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-1 rounded-full text-xs font-medium text-white">
                                                        Popular
                                                    </div>
                                                )}
                                                <input
                                                    type="radio"
                                                    name="subscription_plan"
                                                    value={plan.value}
                                                    checked={data.subscription_plan === plan.value}
                                                    onChange={(e) => setData('subscription_plan', e.target.value)}
                                                    className="sr-only"
                                                />
                                                <div className="font-medium text-white mb-1">{plan.label}</div>
                                                <div className="text-xl font-bold text-pink-300 mb-3">{plan.price}</div>
                                                <ul className="space-y-1 text-xs text-pink-200">
                                                    {plan.features.map((feature, i) => (
                                                        <li key={i} className="flex items-center gap-2">
                                                            <Check className="w-3 h-3" />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Academic Year */}
                                <div>
                                    <label htmlFor="academic_year" className="block text-sm font-medium text-pink-200 mb-2">
                                        Academic Year
                                    </label>
                                    <select
                                        id="academic_year"
                                        value={data.academic_year}
                                        onChange={(e) => setData('academic_year', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                    >
                                        {Array.from({ length: 5 }).map((_, i) => {
                                            const year = new Date().getFullYear() - i;
                                            return (
                                                <option key={year} value={year}>
                                                    {year}-{year + 1}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>

                                {/* Teacher Join Method */}
                                <div>
                                    <label className="block text-sm font-medium text-pink-200 mb-3">
                                        How should teachers join?
                                    </label>
                                    <div className="space-y-2">
                                        {teacherJoinMethods.map((method) => (
                                            <label
                                                key={method.value}
                                                className={`flex items-start p-3 rounded-lg border-2 cursor-pointer transition-all ${data.teacher_join_method === method.value
                                                    ? 'border-pink-500 bg-pink-500/20'
                                                    : 'border-white/20 bg-white/5'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="teacher_join_method"
                                                    value={method.value}
                                                    checked={data.teacher_join_method === method.value}
                                                    onChange={(e) => setData('teacher_join_method', e.target.value)}
                                                    className="mt-1 mr-3"
                                                />
                                                <div>
                                                    <div className="font-medium text-white">{method.label}</div>
                                                    <div className="text-xs text-pink-200">{method.description}</div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex gap-4 pt-6 border-t border-white/10">
                            {currentStep > 1 && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all font-medium"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back
                                </button>
                            )}

                            {currentStep < totalSteps ? (
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    disabled={!stepValidations[currentStep - 1]}
                                    className="ml-auto flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={processing || !isStep4Valid}
                                    className="ml-auto flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? (
                                        <>
                                            <Loader className="w-4 h-4 animate-spin" />
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            <Check className="w-4 h-4" />
                                            Complete Setup
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Help Text */}
                    <div className="mt-6 text-center text-sm text-pink-200">
                        Already have an account?{' '}
                        <Link href="/login" className="text-pink-400 hover:text-pink-300 font-medium">
                            Sign in here
                        </Link>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}
