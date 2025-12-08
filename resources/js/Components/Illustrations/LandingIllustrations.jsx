// Landing page SVG illustrations and icons
import React from 'react';

// AI Brain Icon with animated paths
export function AIBrainIcon({ className = '', size = 64 }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 64 64" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333EA" />
                    <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="28" stroke="url(#brainGradient)" strokeWidth="2" fill="none" opacity="0.3" />
            <path 
                d="M32 8C18.745 8 8 18.745 8 32C8 45.255 18.745 56 32 56C45.255 56 56 45.255 56 32C56 18.745 45.255 8 32 8Z" 
                fill="url(#brainGradient)" 
                opacity="0.1"
            />
            <path 
                d="M24 24C24 24 28 20 32 20C36 20 40 24 40 24M24 40C24 40 28 44 32 44C36 44 40 40 40 40" 
                stroke="url(#brainGradient)" 
                strokeWidth="2.5" 
                strokeLinecap="round"
            />
            <circle cx="24" cy="32" r="4" fill="url(#brainGradient)" />
            <circle cx="40" cy="32" r="4" fill="url(#brainGradient)" />
            <circle cx="32" cy="24" r="3" fill="url(#brainGradient)" opacity="0.7" />
            <circle cx="32" cy="40" r="3" fill="url(#brainGradient)" opacity="0.7" />
            <path 
                d="M24 32H40M32 24V40" 
                stroke="url(#brainGradient)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                opacity="0.5"
            />
        </svg>
    );
}

// Teacher at board illustration
export function TeacherIllustration({ className = '' }) {
    return (
        <svg 
            viewBox="0 0 400 300" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1F2937" />
                    <stop offset="100%" stopColor="#374151" />
                </linearGradient>
                <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333EA" />
                    <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
            </defs>
            
            {/* Board */}
            <rect x="50" y="40" width="300" height="180" rx="8" fill="url(#boardGrad)" />
            <rect x="60" y="50" width="280" height="160" rx="4" fill="#111827" />
            
            {/* Board content - quiz questions */}
            <rect x="80" y="70" width="120" height="12" rx="2" fill="#9333EA" opacity="0.8" />
            <rect x="80" y="95" width="180" height="8" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="80" y="115" width="160" height="8" rx="2" fill="#6B7280" opacity="0.5" />
            
            {/* Answer options */}
            <rect x="80" y="145" width="100" height="24" rx="4" fill="#10B981" opacity="0.3" />
            <rect x="80" y="145" width="100" height="24" rx="4" stroke="#10B981" strokeWidth="2" fill="none" />
            <rect x="195" y="145" width="100" height="24" rx="4" fill="#374151" />
            <rect x="80" y="180" width="100" height="24" rx="4" fill="#374151" />
            <rect x="195" y="180" width="100" height="24" rx="4" fill="#374151" />
            
            {/* Teacher figure */}
            <circle cx="340" cy="200" r="25" fill="#FCD34D" /> {/* Head */}
            <rect x="315" y="230" width="50" height="60" rx="8" fill="url(#purpleGrad)" /> {/* Body */}
            <rect x="305" y="240" width="15" height="40" rx="4" fill="url(#purpleGrad)" /> {/* Left arm */}
            <rect x="360" y="230" width="15" height="8" rx="2" fill="url(#purpleGrad)" transform="rotate(-45 360 230)" /> {/* Right arm pointing */}
            
            {/* Pointer */}
            <line x1="370" y1="220" x2="300" y2="155" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            
            {/* Sparkles */}
            <circle cx="230" cy="80" r="3" fill="#F59E0B" className="animate-pulse" />
            <circle cx="270" cy="100" r="2" fill="#F59E0B" className="animate-pulse" />
        </svg>
    );
}

// Students on devices illustration
export function StudentsIllustration({ className = '' }) {
    return (
        <svg 
            viewBox="0 0 400 300" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="deviceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1F2937" />
                    <stop offset="100%" stopColor="#374151" />
                </linearGradient>
            </defs>
            
            {/* Student 1 with laptop */}
            <circle cx="100" cy="100" r="30" fill="#FCD34D" />
            <rect x="60" y="140" width="80" height="50" rx="8" fill="#4F46E5" />
            <rect x="50" y="200" width="100" height="60" rx="4" fill="url(#deviceGrad)" />
            <rect x="55" y="205" width="90" height="45" rx="2" fill="#111827" />
            <rect x="65" y="215" width="40" height="6" rx="1" fill="#9333EA" />
            <rect x="65" y="228" width="60" height="4" rx="1" fill="#6B7280" opacity="0.5" />
            
            {/* Student 2 with tablet */}
            <circle cx="200" cy="120" r="28" fill="#FCA5A5" />
            <rect x="165" y="158" width="70" height="45" rx="8" fill="#10B981" />
            <rect x="170" y="210" width="60" height="80" rx="6" fill="url(#deviceGrad)" />
            <rect x="175" y="215" width="50" height="65" rx="3" fill="#111827" />
            <rect x="182" y="225" width="36" height="5" rx="1" fill="#9333EA" />
            <circle cx="200" cy="285" r="3" fill="#6B7280" />
            
            {/* Student 3 with phone */}
            <circle cx="300" cy="110" r="26" fill="#93C5FD" />
            <rect x="268" y="145" width="64" height="42" rx="8" fill="#F59E0B" />
            <rect x="280" y="195" width="40" height="70" rx="8" fill="url(#deviceGrad)" />
            <rect x="284" y="200" width="32" height="55" rx="4" fill="#111827" />
            <rect x="289" y="208" width="22" height="4" rx="1" fill="#9333EA" />
            <circle cx="300" cy="260" r="2" fill="#6B7280" />
            
            {/* Connection lines */}
            <path 
                d="M100 190 Q200 100 200 200" 
                stroke="#9333EA" 
                strokeWidth="2" 
                strokeDasharray="5 5" 
                fill="none" 
                opacity="0.3"
            />
            <path 
                d="M200 200 Q250 150 300 190" 
                stroke="#9333EA" 
                strokeWidth="2" 
                strokeDasharray="5 5" 
                fill="none" 
                opacity="0.3"
            />
            
            {/* WiFi signals */}
            <path d="M190 170 Q200 160 210 170" stroke="#10B981" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M185 165 Q200 150 215 165" stroke="#10B981" strokeWidth="2" fill="none" opacity="0.4" />
        </svg>
    );
}

// Live quiz leaderboard illustration
export function LeaderboardIllustration({ className = '' }) {
    return (
        <svg 
            viewBox="0 0 400 300" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FCD34D" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <linearGradient id="silverGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E5E7EB" />
                    <stop offset="100%" stopColor="#9CA3AF" />
                </linearGradient>
                <linearGradient id="bronzeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FCD9BD" />
                    <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
            </defs>
            
            {/* Podium */}
            <rect x="50" y="200" width="100" height="80" rx="4" fill="url(#silverGrad)" /> {/* 2nd */}
            <rect x="150" y="160" width="100" height="120" rx="4" fill="url(#goldGrad)" /> {/* 1st */}
            <rect x="250" y="220" width="100" height="60" rx="4" fill="url(#bronzeGrad)" /> {/* 3rd */}
            
            {/* Position numbers */}
            <text x="100" y="250" textAnchor="middle" fill="#374151" fontSize="32" fontWeight="bold">2</text>
            <text x="200" y="230" textAnchor="middle" fill="#374151" fontSize="36" fontWeight="bold">1</text>
            <text x="300" y="260" textAnchor="middle" fill="#374151" fontSize="28" fontWeight="bold">3</text>
            
            {/* Avatars */}
            <circle cx="100" cy="170" r="25" fill="#4F46E5" />
            <circle cx="200" cy="120" r="30" fill="#9333EA" />
            <circle cx="300" cy="190" r="22" fill="#10B981" />
            
            {/* Crown for 1st place */}
            <path 
                d="M185 85 L200 70 L215 85 L210 95 L190 95 Z" 
                fill="#FCD34D" 
                stroke="#F59E0B" 
                strokeWidth="2"
            />
            
            {/* Score badges */}
            <rect x="75" y="140" width="50" height="20" rx="10" fill="#111827" />
            <text x="100" y="155" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="bold">950</text>
            
            <rect x="175" y="85" width="50" height="20" rx="10" fill="#111827" />
            <text x="200" y="100" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="bold">1000</text>
            
            <rect x="275" y="160" width="50" height="20" rx="10" fill="#111827" />
            <text x="300" y="175" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="bold">875</text>
            
            {/* Confetti */}
            <circle cx="160" cy="60" r="4" fill="#F59E0B" />
            <circle cx="240" cy="50" r="3" fill="#9333EA" />
            <circle cx="180" cy="40" r="3" fill="#10B981" />
            <circle cx="220" cy="55" r="4" fill="#EC4899" />
            <rect x="195" y="45" width="8" height="8" fill="#4F46E5" transform="rotate(45 199 49)" />
        </svg>
    );
}

// Quiz creation/AI generation illustration
export function QuizCreationIllustration({ className = '' }) {
    return (
        <svg 
            viewBox="0 0 400 300" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333EA" />
                    <stop offset="50%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
            </defs>
            
            {/* Document/Input */}
            <rect x="40" y="60" width="120" height="160" rx="8" fill="#1F2937" />
            <rect x="50" y="75" width="80" height="8" rx="2" fill="#6B7280" />
            <rect x="50" y="95" width="100" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="50" y="110" width="90" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="50" y="125" width="95" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="50" y="140" width="70" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="50" y="165" width="80" height="8" rx="2" fill="#6B7280" />
            <rect x="50" y="185" width="100" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            <rect x="50" y="200" width="85" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            
            {/* AI Brain in center */}
            <circle cx="200" cy="140" r="50" fill="url(#aiGrad)" opacity="0.2" />
            <circle cx="200" cy="140" r="35" fill="url(#aiGrad)" opacity="0.4" />
            <circle cx="200" cy="140" r="20" fill="url(#aiGrad)" />
            
            {/* Neural network lines */}
            <path d="M160 80 Q200 100 200 120" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M160 140 L180 140" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M160 200 Q200 180 200 160" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M220 140 L240 140" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M200 160 Q200 180 240 200" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M200 120 Q200 100 240 80" stroke="url(#aiGrad)" strokeWidth="2" fill="none" opacity="0.6" />
            
            {/* Quiz output cards */}
            <rect x="250" y="50" width="110" height="55" rx="6" fill="#111827" stroke="#9333EA" strokeWidth="2" />
            <rect x="260" y="62" width="60" height="6" rx="2" fill="#9333EA" />
            <circle cx="265" cy="88" r="6" fill="#10B981" opacity="0.3" stroke="#10B981" strokeWidth="2" />
            <rect x="280" y="85" width="50" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            
            <rect x="250" y="115" width="110" height="55" rx="6" fill="#111827" stroke="#9333EA" strokeWidth="2" />
            <rect x="260" y="127" width="55" height="6" rx="2" fill="#9333EA" />
            <circle cx="265" cy="153" r="6" fill="#10B981" opacity="0.3" stroke="#10B981" strokeWidth="2" />
            <rect x="280" y="150" width="45" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            
            <rect x="250" y="180" width="110" height="55" rx="6" fill="#111827" stroke="#9333EA" strokeWidth="2" />
            <rect x="260" y="192" width="70" height="6" rx="2" fill="#9333EA" />
            <circle cx="265" cy="218" r="6" fill="#10B981" opacity="0.3" stroke="#10B981" strokeWidth="2" />
            <rect x="280" y="215" width="55" height="6" rx="2" fill="#6B7280" opacity="0.5" />
            
            {/* Sparkles around AI */}
            <circle cx="170" cy="110" r="3" fill="#F59E0B" />
            <circle cx="230" cy="170" r="2" fill="#EC4899" />
            <circle cx="180" cy="180" r="2" fill="#10B981" />
            <circle cx="220" cy="100" r="3" fill="#4F46E5" />
        </svg>
    );
}

// Feature icons
export function SparklesIcon({ className = '', size = 24 }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path 
                d="M12 2L14.09 8.26L20.18 9.27L15.82 13.14L17 19.27L12 16.77L7 19.27L8.18 13.14L3.82 9.27L9.91 8.26L12 2Z" 
                fill="currentColor"
            />
        </svg>
    );
}

export function RocketIcon({ className = '', size = 24 }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path 
                d="M12.0001 2.00001C12.0001 2.00001 6.50006 6.00001 6.50006 13C6.50006 14.5 7.00006 16 7.00006 16L9.00006 15C9.00006 15 9.50006 17 10.0001 18L12.0001 17L14.0001 18C14.5001 17 15.0001 15 15.0001 15L17.0001 16C17.0001 16 17.5001 14.5 17.5001 13C17.5001 6.00001 12.0001 2.00001 12.0001 2.00001Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                fill="none"
            />
            <circle cx="12" cy="10" r="2" fill="currentColor" />
            <path 
                d="M5 19L7 17M19 19L17 17" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round"
            />
        </svg>
    );
}

export function ChartIcon({ className = '', size = 24 }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path 
                d="M3 3V21H21" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <path 
                d="M7 14L12 9L16 13L21 8" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <circle cx="7" cy="14" r="2" fill="currentColor" />
            <circle cx="12" cy="9" r="2" fill="currentColor" />
            <circle cx="16" cy="13" r="2" fill="currentColor" />
            <circle cx="21" cy="8" r="2" fill="currentColor" />
        </svg>
    );
}
