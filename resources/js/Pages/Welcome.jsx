import { Head, Link } from '@inertiajs/react';
import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Navbar from '@/Components/Navbar';
import ScrollReveal from '@/Components/Animations/ScrollReveal';
import AnimatedCounter from '@/Components/Animations/AnimatedCounter';
import MagneticButton from '@/Components/Animations/MagneticButton';
import FloatingOrbs from '@/Components/Animations/FloatingOrbs';
import { 
    QuizCreationIllustration, 
    StudentsIllustration, 
    LeaderboardIllustration,
    TeacherIllustration 
} from '@/Components/Illustrations/LandingIllustrations';
import { 
    Sparkles, 
    Zap, 
    Users, 
    Trophy, 
    BookOpen, 
    BarChart3, 
    Shield, 
    Smartphone,
    GraduationCap,
    Building2,
    Target,
    Clock,
    CheckCircle2,
    ArrowRight,
    Play,
    ChevronDown,
    Star,
    Quote,
    Brain,
    Briefcase,
    TrendingUp,
    Award,
    RefreshCw,
    Lightbulb,
    Globe
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Welcome() {
    const containerRef = useRef(null);
    const heroRef = useRef(null);
    const tabsContainerRef = useRef(null);
    const [heroAudience, setHeroAudience] = useState('educators');

    // Comprehensive hero audience data - everything changes per audience
    const heroAudiences = {
        educators: {
            icon: <GraduationCap className="w-5 h-5" />,
            label: 'Educators',
            headline: ['Teach Smarter,', 'Not Harder'],
            tagline: 'Create AI-powered assessments in seconds, track every student\'s progress, and let our AI explain concepts when students struggle.',
            cta: 'Start Teaching Smarter',
            secondaryCta: 'See Classroom Demo',
            badges: [
                { icon: <Sparkles className="w-4 h-4" />, label: 'AI Quiz Generation', color: 'purple' },
                { icon: <BarChart3 className="w-4 h-4" />, label: 'Class Analytics', color: 'blue' },
                { icon: <Clock className="w-4 h-4" />, label: 'Homework Mode', color: 'amber' },
                { icon: <Users className="w-4 h-4" />, label: 'Google Classroom', color: 'green' },
            ],
            trustItems: [
                { icon: <CheckCircle2 className="w-4 h-4 text-green-500" />, text: 'Free for teachers' },
                { icon: <Clock className="w-4 h-4 text-blue-500" />, text: 'Save 4+ hours/week' },
                { icon: <Zap className="w-4 h-4 text-amber-500" />, text: 'Powered by Gemini AI' },
            ],
            visualSteps: [
                { icon: <Sparkles className="w-6 h-6" />, title: 'Upload Content', desc: 'PDFs, docs, or just type a topic', color: 'purple' },
                { icon: <Zap className="w-6 h-6" />, title: 'AI Generates Quiz', desc: '30 questions in 30 seconds', color: 'amber' },
                { icon: <Users className="w-6 h-6" />, title: 'Students Take It', desc: 'Live, homework, or practice', color: 'green' },
                { icon: <BarChart3 className="w-6 h-6" />, title: 'Get Insights', desc: 'See who needs help & why', color: 'blue' },
            ],
            floatingCards: [
                { icon: <Sparkles className="w-4 h-4" />, label: 'Questions', value: '30 Generated', gradient: 'from-purple-500 to-indigo-500', position: '-top-4 -right-4' },
                { icon: <Users className="w-4 h-4" />, label: 'Class Avg', value: '78%', gradient: 'from-green-500 to-emerald-500', position: '-bottom-4 -left-4' },
                { icon: <Clock className="w-4 h-4" />, label: 'Time Saved', value: '4 hrs/wk', gradient: 'from-amber-500 to-orange-500', position: 'top-1/2 -right-8' },
            ],
        },
        students: {
            icon: <BookOpen className="w-5 h-5" />,
            label: 'Students',
            headline: ['Learn Smarter,', 'Score Higher'],
            tagline: 'Learn from your mistakes with AI explanations, track your mastery across subjects, and let adaptive quizzes guide you to success.',
            cta: 'Start Learning Free',
            secondaryCta: 'Try a Practice Quiz',
            badges: [
                { icon: <Brain className="w-4 h-4" />, label: 'Adaptive Difficulty', color: 'purple' },
                { icon: <Lightbulb className="w-4 h-4" />, label: 'AI Explanations', color: 'amber' },
                { icon: <RefreshCw className="w-4 h-4" />, label: 'Spaced Repetition', color: 'green' },
                { icon: <Trophy className="w-4 h-4" />, label: 'Gamified Learning', color: 'pink' },
            ],
            trustItems: [
                { icon: <CheckCircle2 className="w-4 h-4 text-green-500" />, text: '100% free for students' },
                { icon: <TrendingUp className="w-4 h-4 text-blue-500" />, text: 'Avg +23% score improvement' },
                { icon: <Award className="w-4 h-4 text-amber-500" />, text: 'Earn badges & compete' },
            ],
            visualSteps: [
                { icon: <Target className="w-6 h-6" />, title: 'Take a Quiz', desc: 'Questions adapt to your level', color: 'purple' },
                { icon: <Lightbulb className="w-6 h-6" />, title: 'Learn from Mistakes', desc: 'AI explains every wrong answer', color: 'amber' },
                { icon: <RefreshCw className="w-6 h-6" />, title: 'Smart Review', desc: 'Spaced repetition for retention', color: 'green' },
                { icon: <TrendingUp className="w-6 h-6" />, title: 'Track Mastery', desc: 'See your progress grow', color: 'blue' },
            ],
            floatingCards: [
                { icon: <Zap className="w-4 h-4" />, label: 'Streak', value: '7 Days 🔥', gradient: 'from-orange-500 to-red-500', position: '-top-4 -right-4' },
                { icon: <TrendingUp className="w-4 h-4" />, label: 'Mastery', value: '89%', gradient: 'from-green-500 to-emerald-500', position: '-bottom-4 -left-4' },
                { icon: <Trophy className="w-4 h-4" />, label: 'Rank', value: '#12', gradient: 'from-amber-500 to-yellow-500', position: 'top-1/2 -right-8' },
            ],
        },
        companies: {
            icon: <Briefcase className="w-5 h-5" />,
            label: 'Companies',
            headline: ['Hire Smarter,', 'Train Better'],
            tagline: 'Assess candidates with confidence, train employees efficiently, and get detailed skill analytics—all in a secure, proctored environment.',
            cta: 'Start Assessing',
            secondaryCta: 'Request Enterprise Demo',
            badges: [
                { icon: <Shield className="w-4 h-4" />, label: 'Proctored Testing', color: 'blue' },
                { icon: <Target className="w-4 h-4" />, label: 'Skill Assessment', color: 'purple' },
                { icon: <Award className="w-4 h-4" />, label: 'Custom Branding', color: 'pink' },
                { icon: <BarChart3 className="w-4 h-4" />, label: 'Candidate Reports', color: 'green' },
            ],
            trustItems: [
                { icon: <Shield className="w-4 h-4 text-blue-500" />, text: 'SOC 2 compliant' },
                { icon: <Clock className="w-4 h-4 text-green-500" />, text: '-40% time-to-hire' },
                { icon: <Building2 className="w-4 h-4 text-purple-500" />, text: 'Trusted by Fortune 500' },
            ],
            visualSteps: [
                { icon: <Sparkles className="w-6 h-6" />, title: 'Create Assessment', desc: 'AI generates role-specific tests', color: 'purple' },
                { icon: <Shield className="w-6 h-6" />, title: 'Secure Testing', desc: 'Proctoring & anti-cheat built-in', color: 'blue' },
                { icon: <BarChart3 className="w-6 h-6" />, title: 'Analyze Results', desc: 'Deep skill breakdown per candidate', color: 'green' },
                { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Make Decisions', desc: 'Data-driven hiring confidence', color: 'amber' },
            ],
            floatingCards: [
                { icon: <Users className="w-4 h-4" />, label: 'Screened', value: '2.4K', gradient: 'from-blue-500 to-indigo-500', position: '-top-4 -right-4' },
                { icon: <Clock className="w-4 h-4" />, label: 'Time-to-Hire', value: '-40%', gradient: 'from-green-500 to-emerald-500', position: '-bottom-4 -left-4' },
                { icon: <TrendingUp className="w-4 h-4" />, label: 'Training ROI', value: '+65%', gradient: 'from-purple-500 to-pink-500', position: 'top-1/2 -right-8' },
            ],
        },
        organizers: {
            icon: <Trophy className="w-5 h-5" />,
            label: 'Organizers',
            headline: ['Host Epic', 'Quiz Events'],
            tagline: 'Host quiz competitions that scale to thousands of participants, with live leaderboards, team play, and real-time audience engagement.',
            cta: 'Host Your Event',
            secondaryCta: 'See Live Demo',
            badges: [
                { icon: <Globe className="w-4 h-4" />, label: '10K+ Concurrent', color: 'blue' },
                { icon: <Users className="w-4 h-4" />, label: 'Team Competitions', color: 'purple' },
                { icon: <Trophy className="w-4 h-4" />, label: 'Live Leaderboards', color: 'amber' },
                { icon: <Shield className="w-4 h-4" />, label: 'Anti-Cheat System', color: 'green' },
            ],
            trustItems: [
                { icon: <Globe className="w-4 h-4 text-blue-500" />, text: '10K+ concurrent users' },
                { icon: <Zap className="w-4 h-4 text-amber-500" />, text: 'Sub-second latency' },
                { icon: <Trophy className="w-4 h-4 text-purple-500" />, text: 'Used by top quiz leagues' },
            ],
            visualSteps: [
                { icon: <Sparkles className="w-6 h-6" />, title: 'Create Event', desc: 'Set up rounds, teams & prizes', color: 'purple' },
                { icon: <Globe className="w-6 h-6" />, title: 'Go Live', desc: 'Thousands join instantly', color: 'blue' },
                { icon: <Trophy className="w-6 h-6" />, title: 'Real-time Action', desc: 'Live leaderboard & reactions', color: 'amber' },
                { icon: <Award className="w-6 h-6" />, title: 'Crown Winners', desc: 'Automated rankings & prizes', color: 'green' },
            ],
            floatingCards: [
                { icon: <Users className="w-4 h-4" />, label: 'Live Now', value: '8.2K', gradient: 'from-red-500 to-pink-500', position: '-top-4 -right-4' },
                { icon: <Users className="w-4 h-4" />, label: 'Teams', value: '156', gradient: 'from-purple-500 to-indigo-500', position: '-bottom-4 -left-4' },
                { icon: <Trophy className="w-4 h-4" />, label: 'Prize Pool', value: '$5K', gradient: 'from-amber-500 to-yellow-500', position: 'top-1/2 -right-8' },
            ],
        },
    };

    // Helper to get badge color classes
    const getBadgeColors = (color) => {
        const colors = {
            purple: 'bg-purple-50 text-purple-700 border-purple-100',
            blue: 'bg-blue-50 text-blue-700 border-blue-100',
            amber: 'bg-amber-50 text-amber-700 border-amber-100',
            green: 'bg-green-50 text-green-700 border-green-100',
            pink: 'bg-pink-50 text-pink-700 border-pink-100',
        };
        return colors[color] || colors.purple;
    };

    // Helper to get visual step colors
    const getStepColors = (color) => {
        const colors = {
            purple: { bg: 'bg-purple-50 border-purple-100', icon: 'bg-purple-500 shadow-purple-500/30' },
            blue: { bg: 'bg-blue-50 border-blue-100', icon: 'bg-blue-500 shadow-blue-500/30' },
            amber: { bg: 'bg-amber-50 border-amber-100', icon: 'bg-amber-500 shadow-amber-500/30' },
            green: { bg: 'bg-green-50 border-green-100', icon: 'bg-green-500 shadow-green-500/30' },
        };
        return colors[color] || colors.purple;
    };

    // Animate tab indicator on change
    useEffect(() => {
        if (tabsContainerRef.current) {
            const activeButton = tabsContainerRef.current.querySelector(`button[data-audience="${heroAudience}"]`);
            if (activeButton) {
                gsap.to(activeButton, {
                    duration: 0.4,
                    ease: "power2.out"
                });
            }
        }
    }, [heroAudience]);

    // Initialize GSAP animations
    useGSAP(() => {
        // Hero entrance animation
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        
        heroTl
            .from(".hero-badge", { y: -30, opacity: 0, duration: 0.6 })
            .from(".hero-title-line", { 
                y: 60, 
                opacity: 0, 
                stagger: 0.12, 
                duration: 0.8 
            }, "-=0.3")
            .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.6 }, "-=0.4")
            .from(".hero-features span", { 
                y: 20, 
                opacity: 0, 
                stagger: 0.08, 
                duration: 0.5 
            }, "-=0.3")
            .from(".hero-cta", { 
                y: 20, 
                opacity: 0, 
                stagger: 0.1, 
                duration: 0.5 
            }, "-=0.2")
            .from(".hero-trust > div", { 
                y: 15, 
                opacity: 0, 
                stagger: 0.08, 
                duration: 0.4 
            }, "-=0.2")
            .from(".hero-visual", { 
                y: 40, 
                opacity: 0, 
                scale: 0.95, 
                duration: 1 
            }, "-=0.6")
            .from(".scroll-indicator", { 
                opacity: 0, 
                y: -10,
                duration: 0.4 
            }, "-=0.3");

        // Floating animation for hero visual
        gsap.to(".hero-visual", {
            y: -15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Scroll indicator bounce
        gsap.to(".scroll-indicator", {
            y: 10,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Parallax effect on hero orbs
        gsap.to(".parallax-slow", {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

        // Stats counter trigger
        ScrollTrigger.create({
            trigger: ".stats-section",
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.from(".stat-item", {
                    scale: 0.8,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: "back.out(1.7)"
                });
            }
        });

        // How it works steps
        ScrollTrigger.batch(".step-card", {
            onEnter: elements => {
                gsap.fromTo(elements,
                    { x: -60, opacity: 0 },
                    { 
                        x: 0, 
                        opacity: 1, 
                        stagger: 0.2, 
                        duration: 0.8,
                        ease: "power3.out"
                    }
                );
            },
            start: "top 80%"
        });

        // Testimonials
        ScrollTrigger.batch(".testimonial-card", {
            onEnter: elements => {
                gsap.fromTo(elements,
                    { y: 40, opacity: 0, rotateX: 10 },
                    { 
                        y: 0, 
                        opacity: 1, 
                        rotateX: 0,
                        stagger: 0.15, 
                        duration: 0.8,
                        ease: "power3.out"
                    }
                );
            },
            start: "top 85%"
        });

        // CTA section
        ScrollTrigger.create({
            trigger: ".cta-section",
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.from(".cta-content", {
                    scale: 0.9,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            }
        });

    }, { scope: containerRef });

    const features = [
        {
            icon: <Sparkles className="w-6 h-6" />,
            title: 'AI Quiz Generation',
            description: 'Create comprehensive quizzes from any topic, document, or URL in seconds using Google Gemini AI.',
            color: 'purple'
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: 'Live Competitions',
            description: 'Host real-time quiz sessions with instant leaderboards and engaging gameplay.',
            color: 'amber'
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: 'Deep Analytics',
            description: 'Track performance with detailed reports, identify knowledge gaps, and measure progress.',
            color: 'blue'
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: 'Smart Proctoring',
            description: 'Ensure exam integrity with fullscreen enforcement and tab-switch detection.',
            color: 'green'
        },
        {
            icon: <Smartphone className="w-6 h-6" />,
            title: 'Any Device',
            description: 'Students can join from phones, tablets, or computers with a responsive design.',
            color: 'pink'
        },
        {
            icon: <Clock className="w-6 h-6" />,
            title: 'Flexible Timing',
            description: 'Set quiz-level or per-question time limits with assignment deadlines.',
            color: 'indigo'
        }
    ];

    const steps = [
        {
            number: '01',
            title: 'Enter Your Topic',
            description: 'Type any subject or upload documents. Our AI understands context and generates relevant questions.',
            icon: <Target className="w-8 h-8" />
        },
        {
            number: '02',
            title: 'Customize & Review',
            description: 'Edit questions, set time limits, choose difficulty levels, and configure quiz settings.',
            icon: <CheckCircle2 className="w-8 h-8" />
        },
        {
            number: '03',
            title: 'Share & Engage',
            description: 'Host live sessions, share assignment links, or let students practice solo. Get instant analytics.',
            icon: <Users className="w-8 h-8" />
        }
    ];

    const testimonials = [
        {
            quote: "Nexus Quiz has transformed how I assess my students. The AI-generated questions are surprisingly good!",
            author: "Sarah Johnson",
            role: "High School Teacher",
            avatar: "SJ"
        },
        {
            quote: "My students actually look forward to quiz time now. The live competitions are incredibly engaging.",
            author: "Michael Chen",
            role: "Middle School Principal",
            avatar: "MC"
        },
        {
            quote: "The analytics helped me identify exactly where my students were struggling. Game changer!",
            author: "Emily Rodriguez",
            role: "Science Teacher",
            avatar: "ER"
        }
    ];

    const colorClasses = {
        purple: 'bg-purple-500/10 text-purple-600 group-hover:bg-purple-500 group-hover:text-white',
        amber: 'bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white',
        blue: 'bg-blue-500/10 text-blue-600 group-hover:bg-blue-500 group-hover:text-white',
        green: 'bg-green-500/10 text-green-600 group-hover:bg-green-500 group-hover:text-white',
        pink: 'bg-pink-500/10 text-pink-600 group-hover:bg-pink-500 group-hover:text-white',
        indigo: 'bg-indigo-500/10 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white',
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-gray-50 overflow-x-hidden">
            <Head title="Nexus Quiz - AI That Teaches While It Tests | Learning & Assessment Platform" />
            
            {/* Navigation */}
            <Navbar />

            {/* Hero Section */}
            <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 pb-12 px-6 overflow-hidden">
                {/* Animated background */}
                <FloatingOrbs className="parallax-slow" />
                
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-grid-pattern opacity-50" />
                
                <div className="max-w-7xl mx-auto w-full relative z-10">
                    {/* Audience Selector - Who are you? */}
                    <div className="hero-badge flex justify-center mb-8">
                        <div ref={tabsContainerRef} className="inline-flex items-center gap-1 p-1 rounded-full bg-white/80 backdrop-blur border border-gray-200 shadow-sm relative">
                            {Object.entries(heroAudiences).map(([key, value]) => (
                                <button
                                    key={key}
                                    data-audience={key}
                                    onClick={() => setHeroAudience(key)}
                                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative z-10 ${
                                        heroAudience === key
                                            ? 'text-white'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    {value.icon}
                                    <span className="hidden sm:inline">{value.label}</span>
                                </button>
                            ))}
                            {/* Animated background indicator */}
                            <div 
                                className="absolute inset-0 rounded-full bg-purple-600 shadow-md transition-all duration-300 ease-out"
                                style={{
                                    width: 'calc(25% - 3px)',
                                    left: `calc(${['educators', 'students', 'companies', 'organizers'].indexOf(heroAudience)} * 25% + 4px)`,
                                    zIndex: 0,
                                }}
                            />
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left content */}
                        <div className="text-center lg:text-left">
                            {/* Dynamic Main Title based on audience */}
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                                <span className="hero-title-line block text-gray-900">{heroAudiences[heroAudience].headline[0]}</span>
                                <span className="hero-title-line block gradient-text">{heroAudiences[heroAudience].headline[1]}</span>
                            </h1>

                            {/* Dynamic Subtitle based on audience */}
                            <p className="hero-subtitle text-lg md:text-xl text-gray-600 mb-6 max-w-xl mx-auto lg:mx-0 min-h-[4rem]">
                                {heroAudiences[heroAudience].tagline}
                            </p>

                            {/* Dynamic Key Differentiators based on audience */}
                            <div className="hero-features flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
                                {heroAudiences[heroAudience].badges.map((badge, i) => (
                                    <span 
                                        key={i}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${getBadgeColors(badge.color)}`}
                                    >
                                        {badge.icon}
                                        {badge.label}
                                    </span>
                                ))}
                            </div>

                            {/* Dynamic CTAs based on audience */}
                            <div className="hero-cta flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                                <MagneticButton
                                    as={Link}
                                    href="/register"
                                    className="btn-primary text-lg px-8 py-4 group"
                                >
                                    {heroAudiences[heroAudience].cta}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </MagneticButton>
                                <MagneticButton
                                    as={Link}
                                    href="/login"
                                    className="btn-secondary text-lg px-8 py-4 group"
                                >
                                    <Play className="w-5 h-5" />
                                    {heroAudiences[heroAudience].secondaryCta}
                                </MagneticButton>
                            </div>

                            {/* Dynamic Trust Indicators based on audience */}
                            <div className="hero-trust flex flex-wrap justify-center lg:justify-start items-center gap-4 text-sm text-gray-500">
                                {heroAudiences[heroAudience].trustItems.map((item, i) => (
                                    <div key={i} className="flex items-center gap-1.5">
                                        {item.icon}
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Dynamic Hero Visual based on audience */}
                        <div className="hero-visual relative hidden lg:block">
                            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-3xl blur-2xl opacity-20 animate-pulse-glow" />
                            
                            {/* Main Visual Container */}
                            <div className="relative">
                                {/* Central Card - Dynamic Steps */}
                                <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 p-6">
                                    {/* Dynamic Step Visualization */}
                                    <div className="flex flex-col items-center">
                                        {heroAudiences[heroAudience].visualSteps.map((step, i) => {
                                            const stepColors = getStepColors(step.color);
                                            const isLast = i === heroAudiences[heroAudience].visualSteps.length - 1;
                                            return (
                                                <div key={i}>
                                                    <div className={`flex items-center gap-4 w-full p-4 rounded-xl border ${stepColors.bg}`}>
                                                        <div className={`w-12 h-12 rounded-xl ${stepColors.icon} flex items-center justify-center text-white shadow-lg`}>
                                                            {step.icon}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-gray-900">{step.title}</div>
                                                            <div className="text-sm text-gray-500">{step.desc}</div>
                                                        </div>
                                                    </div>
                                                    {!isLast && (
                                                        <div className="w-0.5 h-3 mx-auto bg-gradient-to-b from-gray-200 to-gray-300 my-1"></div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                
                                {/* Dynamic Floating Cards based on audience */}
                                {heroAudiences[heroAudience].floatingCards.map((card, i) => {
                                    const animations = ['animate-float', 'animate-float-slow', 'animate-bounce-slow'];
                                    return (
                                        <div 
                                            key={i}
                                            className={`absolute ${card.position} bg-white rounded-xl shadow-lg p-3 ${animations[i]} border border-gray-100`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white`}>
                                                    {card.icon}
                                                </div>
                                                <div>
                                                    <div className="text-xs text-gray-500">{card.label}</div>
                                                    <div className="text-sm font-bold text-gray-900">{card.value}</div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section py-16 px-6 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: 10000, suffix: '+', label: 'Quizzes Created', icon: <BookOpen /> },
                            { value: 50000, suffix: '+', label: 'Students Engaged', icon: <Users /> },
                            { value: 500, suffix: '+', label: 'Schools', icon: <Building2 /> },
                            { value: 99, suffix: '%', label: 'Satisfaction', icon: <Star /> }
                        ].map((stat, i) => (
                            <div key={i} className="stat-item text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-100 text-purple-600 mb-3">
                                    {stat.icon}
                                </div>
                                <div className="text-3xl md:text-4xl font-bold text-gray-900">
                                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-16">
                        <span className="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
                            Features
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            From AI-powered creation to real-time competitions, Nexus Quiz has all the tools 
                            to make learning interactive and fun.
                        </p>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, i) => (
                            <ScrollReveal
                                key={i}
                                animation="zoom-in"
                                delay={i * 0.1}
                                duration={0.6}
                            >
                                <div
                                    className="feature-card group h-full bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-purple-200 transition-all duration-300 cursor-pointer"
                                >
                                    <div className={`w-14 h-14 rounded-xl ${colorClasses[feature.color]} flex items-center justify-center mb-4 transition-all duration-300`}>
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-16">
                        <span className="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
                            How It Works
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Three Simple Steps</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Get started in minutes. No training required.
                        </p>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((step, i) => (
                            <div key={i} className="step-card relative">
                                {/* Connector line */}
                                {i < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-purple-300 to-transparent z-0" />
                                )}
                                
                                <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="text-5xl font-bold text-purple-100">{step.number}</span>
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                                            {step.icon}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-16">
                        <span className="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
                            Testimonials
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by Educators</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            See what teachers and school administrators are saying about Nexus Quiz.
                        </p>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, i) => (
                            <div 
                                key={i} 
                                className="testimonial-card bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
                            >
                                <Quote className="w-10 h-10 text-purple-200 mb-4" />
                                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{testimonial.author}</div>
                                        <div className="text-sm text-gray-500">{testimonial.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section py-24 px-6 bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
                </div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10 cta-content">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Transform Your Quizzing?
                    </h2>
                    <p className="text-purple-100 text-xl mb-10 max-w-2xl mx-auto">
                        Join thousands of educators who are saving hours every week with AI-powered quiz creation.
                        Start free, no credit card required.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <MagneticButton
                            as={Link}
                            href="/register"
                            className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg px-10 py-5 rounded-xl shadow-xl hover:shadow-2xl transition-all group"
                        >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </MagneticButton>
                        <MagneticButton
                            as={Link}
                            href="/login"
                            className="bg-transparent text-white border-2 border-white/30 hover:bg-white/10 font-bold text-lg px-10 py-5 rounded-xl transition-all"
                        >
                            Sign In
                        </MagneticButton>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-6 bg-gray-900 text-gray-400">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                                    N
                                </div>
                                <span className="text-xl font-bold text-white">Nexus Quiz</span>
                            </div>
                            <p className="text-sm">
                                AI-powered quiz platform for modern education. Create, engage, and analyze—all in one place.
                            </p>
                        </div>

                        {/* Links */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Resources</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">GDPR</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm">
                            © 2025 Nexus Quiz. Built with ❤️ using Laravel & React.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-500 transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-500 transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-500 transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
