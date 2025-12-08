# Nexus Quiz - Onboarding Strategy & Flow

## Document Overview

This document outlines a comprehensive, role-based onboarding strategy for Nexus Quiz. The goal is to create a **smooth, frictionless journey** from the landing page to a fully functional dashboard for each user type.

---

## Table of Contents

1. [Landing Page Analysis](#landing-page-analysis)
2. [Core Onboarding Principles](#core-onboarding-principles)
3. [Role-Specific Strategies](#role-specific-strategies)
   - [School Onboarding](#1-school-onboarding)
   - [Teacher Onboarding](#2-teacher-onboarding)
   - [Student Onboarding](#3-student-onboarding)
   - [Company Onboarding](#4-company-onboarding)
   - [Participant Onboarding](#5-participant-onboarding)
4. [Verification & Approval Workflows](#verification--approval-workflows)
5. [Technical Implementation](#technical-implementation)
6. [UI/UX Flow Diagrams](#uiux-flow-diagrams)
7. [Database Schema Updates](#database-schema-updates)
8. [Email Templates](#email-templates)

---

## Landing Page Analysis

### Current State
The Welcome page (`Welcome.jsx`) features a dynamic hero section with **4 audience tabs**:
- **Educators** (Teachers)
- **Students**
- **Companies**
- **Organizers** (Event Hosts/Participants)

### Landing Page → Registration Connection

| Landing Tab | Target Role | CTA Button | Registration Path |
|-------------|-------------|------------|-------------------|
| Educators | Teacher | "Start Teaching Smarter" | `/register?role=teacher` |
| Students | Student | "Start Learning Free" | `/register?role=student` |
| Companies | Company | "Start Assessing" | `/register?role=company` |
| Organizers | Participant | "Host Your Event" | `/register?role=participant` |

### Recommendation
**Pass the selected audience as a query parameter** when clicking the CTA button. This allows the registration page to pre-select the role and customize the form accordingly.

```jsx
// In Welcome.jsx - Update CTA links
<MagneticButton
    as={Link}
    href={`/register?role=${heroAudience}`}  // educators → teacher
    className="btn-primary"
>
    {heroAudiences[heroAudience].cta}
</MagneticButton>
```

---

## Core Onboarding Principles

### 1. Progressive Disclosure
- Show only relevant fields based on role
- Collect minimal info upfront, more details post-signup
- Use multi-step wizards for complex roles (School, Company)

### 2. Social-First Authentication
- Prioritize Google/Microsoft OAuth for speed
- Manual email registration as fallback
- Pre-fill fields from OAuth profile data

### 3. Contextual Trust Building
- Show role-specific trust indicators
- Display security badges for Company/School roles
- Preview dashboard features during onboarding

### 4. Verification Without Friction
- Automated verification where possible (email domain matching)
- Clear pending states with estimated wait times
- Allow limited access while pending approval

### 5. Immediate Value Demonstration
- Interactive onboarding tutorial
- Sample data pre-populated in dashboard
- First action encouraged (create quiz, take practice quiz, etc.)

---

## Role-Specific Strategies

---

## 1. School Onboarding

### Target User
School administrators, principals, IT coordinators managing an entire educational institution.

### Entry Points
1. Direct sign-up from landing page
2. Referral from teacher trying to link to school
3. Enterprise inquiry form

### Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SCHOOL REGISTRATION FLOW                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Step 1: Account Creation                                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ "Register Your School" Header                              ││
│  │ ○ Google Workspace (Recommended for Schools)                 ││
│  │ ○ Microsoft 365 Education                                    ││
│  │ ○ Manual Email                                               ││
│  │ ○ Admin Name, Admin Email, Password                          ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 2: School Information                                      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ School Name (searchable - check if exists)                 ││
│  │ ○ School Email Domain (e.g., @greenwood.edu)                 ││
│  │ ○ School Type: Elementary / Middle / High / College          ││
│  │ ○ Country & State/Region                                     ││
│  │ ○ Estimated Student Count (dropdown ranges)                  ││
│  │ ○ Estimated Teacher Count (dropdown ranges)                  ││
│  │ ○ School Logo Upload (optional)                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3: Verification                                            │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ Domain Verification (TXT record OR)                        ││
│  │ ○ Official Email Verification (principal@school.edu)         ││
│  │ ○ Document Upload (school registration certificate)          ││
│  │ ○ "Skip for now" → Limited access pending review             ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 4: Initial Setup (Post-Verification)                       │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ Choose Subscription Plan (Free / Pro / Enterprise)         ││
│  │ ○ Set Academic Year/Term                                     ││
│  │ ○ Configure Teacher Join Settings:                           ││
│  │   - "Anyone with @domain.edu can join"                       ││
│  │   - "Require admin approval for all teachers"                ││
│  │   - "Share join link/code"                                   ││
│  │ ○ Configure Student Join Settings (similar)                  ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  ✅ SCHOOL DASHBOARD                                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### School Verification Methods

| Method | Speed | Trust Level | Implementation |
|--------|-------|-------------|----------------|
| **Domain TXT Record** | Instant | High | School adds TXT record to DNS |
| **Official Email** | 1-5 min | High | Verify principal/admin email exists |
| **Document Upload** | 24-48 hrs | Highest | Manual review by Nexus team |
| **Skip (Pending)** | Instant | Low | Limited features until verified |

### Post-Signup Actions
1. ✉️ Welcome email with setup guide
2. 📋 Guided tour of School Dashboard
3. 👥 Prompt to invite first teacher (or bulk import)
4. 📊 Sample analytics data shown (placeholder)

### School Join Settings (For Teachers/Students)

```
┌─────────────────────────────────────────────────────────────────┐
│  SCHOOL JOIN CONFIGURATION                                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  How can teachers join your school?                              │
│                                                                  │
│  ☑️ Domain Auto-Join                                             │
│     Anyone with @greenwood.edu email is auto-verified            │
│                                                                  │
│  ☑️ Invite Link                                                  │
│     Share: nexusquiz.com/join/school/ABC123                      │
│     [Copy Link] [Generate New]                                   │
│                                                                  │
│  ☑️ Manual Approval Required                                     │
│     All join requests need admin approval                        │
│                                                                  │
│  ☐ Disabled                                                      │
│     Teachers cannot self-join (admin must add manually)          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Teacher Onboarding

### Target User
Educators who create and manage quizzes, either independently or as part of a school.

### Entry Points
1. Landing page "Educators" tab
2. Invitation from School admin
3. Invitation from another teacher (referral)
4. Google Classroom integration redirect

### Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    TEACHER REGISTRATION FLOW                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Step 1: Account Creation                                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ "Start Teaching Smarter" Header                            ││
│  │ ○ [Google Sign-In] ← Recommended (Google Classroom sync)     ││
│  │ ○ [Microsoft Sign-In]                                        ││
│  │ ○ "Or use email" → Name, Email, Password                     ││
│  │                                                              ││
│  │ ○ If email domain matches a School:                          ││
│  │   "We found Greenwood High! Join as a teacher?"              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 2: School Affiliation                                      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "Are you part of a school?"                                 ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ ○ Yes, I'm affiliated with a school                 │    ││
│  │  │                                                     │    ││
│  │  │   Search for your school:                           │    ││
│  │  │   ┌─────────────────────────────────────────────┐   │    ││
│  │  │   │ 🔍 Type school name...                      │   │    ││
│  │  │   ├─────────────────────────────────────────────┤   │    ││
│  │  │   │ ✓ Greenwood High School                     │   │    ││
│  │  │   │   Springfield, IL • 45 teachers • Verified  │   │    ││
│  │  │   ├─────────────────────────────────────────────┤   │    ││
│  │  │   │ ○ Greenwood Middle School                   │   │    ││
│  │  │   │   Portland, OR • 28 teachers • Verified     │   │    ││
│  │  │   ├─────────────────────────────────────────────┤   │    ││
│  │  │   │ + Can't find your school? Request to add    │   │    ││
│  │  │   └─────────────────────────────────────────────┘   │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ ○ No, I'm an independent educator                   │    ││
│  │  │   (Tutor, coach, freelance educator, etc.)          │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3a: If School Selected → Pending Verification              │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ✉️ Request sent to Greenwood High School admin              ││
│  │                                                              ││
│  │ While you wait, you can:                                     ││
│  │ • Create quizzes (private until verified)                    ││
│  │ • Explore the platform                                       ││
│  │ • Complete your profile                                      ││
│  │                                                              ││
│  │ [Continue to Dashboard] [Check Status]                       ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3b: If Independent → Profile Setup                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ Subjects you teach (multi-select)                          ││
│  │ ○ Grade levels (multi-select)                                ││
│  │ ○ Upload profile photo (optional)                            ││
│  │ ○ "What's your main goal?"                                   ││
│  │   - Create quizzes for my students                           ││
│  │   - Host live quiz sessions                                  ││
│  │   - Track student performance                                ││
│  │   - All of the above                                         ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 4: Interactive Welcome Tour                                │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ "Let's create your first quiz in 30 seconds!"                ││
│  │                                                              ││
│  │ ┌─────────────────────────────────────────────────────────┐ ││
│  │ │ Enter a topic:                                         │ ││
│  │ │ [    e.g., "Photosynthesis"                           ]│ ││
│  │ │                                                        │ ││
│  │ │ [🪄 Generate My First Quiz]                            │ ││
│  │ └─────────────────────────────────────────────────────────┘ ││
│  │                                                              ││
│  │ [Skip Tutorial →]                                            ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  ✅ TEACHER DASHBOARD                                            │
│     (With sample quiz if generated, or empty state prompt)       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Teacher Verification States

| State | Dashboard Access | Features Available |
|-------|-----------------|-------------------|
| **Pending School Approval** | Full (Limited) | Create private quizzes, explore |
| **School Verified** | Full | All school features, shared library |
| **Independent** | Full | All features, no school analytics |
| **Rejected** | Converted to Independent | Notified, can retry or stay independent |

### School Selection UX Details

```jsx
// Smart School Dropdown Component
<SchoolSelector
    // Auto-suggests based on email domain
    emailDomain={userEmail.split('@')[1]}
    
    // Shows verified badge for legitimate schools
    showVerificationStatus={true}
    
    // Allows "School not found" flow
    allowSchoolRequest={true}
    
    // Groups by location if many matches
    groupByLocation={true}
/>
```

### Teacher Notification Flow

```
[Teacher Signs Up] 
        ↓
[Selects School]
        ↓
[School Admin Notified] ← Email + In-App Notification
        │
        ├── [Admin Approves] → Teacher gets "Approved" email → Full access
        │
        └── [Admin Rejects] → Teacher gets "Not Approved" email 
                              → Converted to Independent with explanation
```

---

## 3. Student Onboarding

### Target User
Students enrolled in a school/class who take quizzes assigned by teachers.

### Entry Points
1. Landing page "Students" tab
2. Invitation from Teacher (email/link)
3. Class join code from Teacher
4. Parent creating account for child

### Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT REGISTRATION FLOW                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Step 1: Account Creation                                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ "Start Learning Free" Header                               ││
│  │ ○ [Sign in with Google] ← Recommended                        ││
│  │ ○ [Sign in with Microsoft]                                   ││
│  │ ○ "Or create account" → Name, Email, Password                ││
│  │                                                              ││
│  │ 📍 Age Check:                                                 ││
│  │ "Are you 13 or older?"                                       ││
│  │ [Yes, I'm 13+] [No, I'm younger]                             ││
│  │                                                              ││
│  │ If under 13 → Parental consent flow                          ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 2: School & Class Connection                               │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "How would you like to join?"                               ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 📝 I have a class code from my teacher              │    ││
│  │  │                                                     │    ││
│  │  │    ┌─────────────────────────────────────┐          │    ││
│  │  │    │      [  ABC-123-XYZ  ]              │          │    ││
│  │  │    └─────────────────────────────────────┘          │    ││
│  │  │    [Join Class →]                                   │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 🏫 I'll search for my school                        │    ││
│  │  │                                                     │    ││
│  │  │    ┌─────────────────────────────────────────────┐  │    ││
│  │  │    │ 🔍 Search school name...                    │  │    ││
│  │  │    ├─────────────────────────────────────────────┤  │    ││
│  │  │    │ ✓ Greenwood High School                     │  │    ││
│  │  │    │   Select your class:                        │  │    ││
│  │  │    │   ┌──────────────────────────────────────┐  │  │    ││
│  │  │    │   │ Grade 10-A (Mr. Johnson)             │  │  │    ││
│  │  │    │   │ Grade 10-B (Ms. Smith)               │  │  │    ││
│  │  │    │   │ AP Physics (Dr. Chen)                │  │  │    ││
│  │  │    │   └──────────────────────────────────────┘  │  │    ││
│  │  │    └─────────────────────────────────────────────┘  │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 🎯 I'm just practicing / self-study                 │    ││
│  │  │    (Skip school connection for now)                 │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3a: If Class Code / School Selected → Verification         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  School Settings Check:                                      ││
│  │                                                              ││
│  │  IF school allows auto-join (email domain match):            ││
│  │  ├── ✅ Instant join → "Welcome to Grade 10-A!"              ││
│  │                                                              ││
│  │  IF school requires teacher approval:                        ││
│  │  ├── ⏳ "Request sent to Mr. Johnson"                        ││
│  │  │      "You'll be notified when approved"                   ││
│  │  │      [Continue with limited access]                       ││
│  │                                                              ││
│  │  IF school requires school admin approval:                   ││
│  │  ├── ⏳ "Request sent to school administrator"               ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3b: If Self-Study → Quick Profile                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ What grade/level are you? (dropdown)                       ││
│  │ ○ What subjects interest you? (multi-select)                 ││
│  │ ○ Upload avatar (optional, fun avatars available)            ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 4: Interactive Welcome                                     │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ "Ready to learn? Try a quick practice quiz!"                 ││
│  │                                                              ││
│  │ Pick a topic:                                                ││
│  │ [🔬 Science] [📐 Math] [📚 English] [🌍 History]              ││
│  │                                                              ││
│  │ [Start Practice Quiz →]                                      ││
│  │                                                              ││
│  │ [Skip, go to Dashboard →]                                    ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  ✅ STUDENT DASHBOARD                                            │
│     (With pending assignments if joined class, or practice mode) │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Student Verification Matrix

| Join Method | Email Domain Match | Verification Required | Access Level |
|-------------|-------------------|----------------------|--------------|
| Class Code | Any | Teacher approval (or auto) | Full class access |
| School Search + Class | Matches school | Auto-join | Full class access |
| School Search + Class | Doesn't match | Teacher approval | Pending → Full |
| Self-Study | N/A | None | Practice only |

### Student Age Verification (COPPA Compliance)

```
┌─────────────────────────────────────────────────────────────────┐
│  IF student is under 13:                                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  "Looks like you need a parent to help set up your account!"    │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Parent's Email: [                                          ] ││
│  │                                                              ││
│  │ We'll send them a link to complete your registration.        ││
│  │                                                              ││
│  │ [Send Parent Request]                                        ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  OR                                                              │
│                                                                  │
│  "Is your teacher setting up accounts for the class?"           │
│  → Teacher bulk creates student accounts                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Company Onboarding

### Target User
HR professionals, recruiters, training managers, and corporate administrators.

### Entry Points
1. Landing page "Companies" tab
2. Enterprise inquiry form
3. Sales demo follow-up
4. Referral from existing company user

### Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    COMPANY REGISTRATION FLOW                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Step 1: Account Type Selection                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "What brings you to Nexus Quiz?"                            ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 🎯 Candidate Assessment / Hiring                    │    ││
│  │  │    Screen candidates with skills tests              │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 📚 Employee Training                                │    ││
│  │  │    Create training modules and track completion     │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ 🔄 Both                                             │    ││
│  │  │    Hiring assessments + Employee training           │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 2: Account Creation                                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ Work Email (required - must be corporate domain)           ││
│  │ ○ [Sign in with Microsoft 365] ← Recommended for enterprise  ││
│  │ ○ [Sign in with Google Workspace]                            ││
│  │ ○ Full Name                                                  ││
│  │ ○ Job Title / Role                                           ││
│  │ ○ Password (if not using SSO)                                ││
│  │                                                              ││
│  │ ⚠️ Personal emails (gmail.com, etc.) are not allowed         ││
│  │    → "For personal use, try our Participant account"         ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3: Company Information                                     │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ○ Company Name (auto-detected from email domain)             ││
│  │ ○ Company Size:                                              ││
│  │   [ ] 1-50   [ ] 51-200   [ ] 201-1000   [ ] 1000+           ││
│  │ ○ Industry (dropdown)                                        ││
│  │ ○ Country / Region                                           ││
│  │ ○ Company Website (optional)                                 ││
│  │ ○ Company Logo (optional)                                    ││
│  │                                                              ││
│  │ "Estimated monthly assessments/training sessions?"           ││
│  │   [ ] 1-10   [ ] 11-50   [ ] 51-200   [ ] 200+               ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 4: Use Case Setup                                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  IF Candidate Assessment selected:                           ││
│  │  ○ Primary roles you hire for:                               ││
│  │    [Software Engineer] [Data Analyst] [Sales] [Custom...]    ││
│  │  ○ Typical assessment duration: [30 min] [60 min] [90 min]   ││
│  │  ○ Proctoring requirements: [Required] [Optional] [None]     ││
│  │                                                              ││
│  │  IF Employee Training selected:                              ││
│  │  ○ Training categories:                                      ││
│  │    [Onboarding] [Compliance] [Skills] [Leadership]           ││
│  │  ○ Certification/completion tracking needed? [Yes] [No]      ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 5: Plan Selection                                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          ││
│  │  │   STARTER   │  │    PRO      │  │ ENTERPRISE  │          ││
│  │  │   Free      │  │  $99/mo     │  │  Custom     │          ││
│  │  ├─────────────┤  ├─────────────┤  ├─────────────┤          ││
│  │  │ 10 assess/mo│  │ 100 assess  │  │ Unlimited   │          ││
│  │  │ Basic proct │  │ Full proct  │  │ SSO/SAML    │          ││
│  │  │ Email supp  │  │ Priority    │  │ Dedicated   │          ││
│  │  │             │  │ Branding    │  │ API Access  │          ││
│  │  │             │  │             │  │ White-label │          ││
│  │  │ [Start Free]│  │ [Try Free]  │  │ [Contact Us]│          ││
│  │  └─────────────┘  └─────────────┘  └─────────────┘          ││
│  │                                                              ││
│  │  "All plans include 14-day Pro trial"                        ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 6: Quick Win - First Assessment                            │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ "Create your first candidate assessment"                     ││
│  │                                                              ││
│  │ Role: [Software Engineer ▼]                                  ││
│  │                                                              ││
│  │ Skills to test:                                              ││
│  │ [✓ JavaScript] [✓ React] [✓ Problem Solving] [+ Add more]    ││
│  │                                                              ││
│  │ [🤖 Generate Assessment →]                                   ││
│  │                                                              ││
│  │ [Skip, explore dashboard →]                                  ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  ✅ COMPANY DASHBOARD                                            │
│     (With sample assessment if generated)                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Company Verification

| Verification Method | Auto/Manual | Trust Level |
|--------------------|-------------|-------------|
| Corporate email domain | Auto | Medium |
| Microsoft 365 SSO | Auto | High |
| LinkedIn company page match | Manual | High |
| Business email verification | Auto | Medium |
| Enterprise agreement | Manual | Highest |

### Company Team Invitations

```
┌─────────────────────────────────────────────────────────────────┐
│  INVITE TEAM MEMBERS                                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Invite colleagues with @yourcompany.com emails:                 │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Email                    │ Role                         │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │ [hr@company.com        ] │ [Admin ▼]                    │    │
│  │ [recruiter@company.com ] │ [Recruiter ▼]                │    │
│  │ [training@company.com  ] │ [Training Manager ▼]         │    │
│  │ [+ Add another]                                         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  Roles:                                                          │
│  • Admin - Full access, billing, settings                        │
│  • Recruiter - Create/manage assessments, view candidates        │
│  • Training Manager - Create/manage training modules             │
│  • Viewer - View reports only                                    │
│                                                                  │
│  [Send Invitations]                                              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Participant Onboarding

### Target User
Individual quiz enthusiasts, competition participants, self-learners not affiliated with any organization.

### Entry Points
1. Landing page "Organizers" tab (Quiz enthusiasts)
2. Public quiz/event invitation link
3. Referral from friend
4. Social media marketing campaigns

### Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                  PARTICIPANT REGISTRATION FLOW                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🎯 GOAL: Fastest possible signup - under 30 seconds             │
│                                                                  │
│  Step 1: One-Click Account Creation                              │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "Join the Quiz Community"                                   ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │                                                     │    ││
│  │  │  [🔵 Continue with Google]  ← One click signup      │    ││
│  │  │                                                     │    ││
│  │  │  [🟦 Continue with Microsoft]                       │    ││
│  │  │                                                     │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  ─────────── or ───────────                                  ││
│  │                                                              ││
│  │  ┌─────────────────────────────────────────────────────┐    ││
│  │  │ Email: [                                          ] │    ││
│  │  │ Password: [                                       ] │    ││
│  │  │                                                     │    ││
│  │  │ [Create Account]                                    │    ││
│  │  └─────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  By continuing, you agree to Terms & Privacy Policy          ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 2: Quick Profile (Optional - Can Skip)                     │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "Personalize your experience (optional)"                    ││
│  │                                                              ││
│  │  Display Name: [Auto-filled from OAuth or email]             ││
│  │                                                              ││
│  │  Choose an avatar:                                           ││
│  │  [🦊] [🐱] [🦁] [🐼] [🦄] [🤖] [📷 Upload]                    ││
│  │                                                              ││
│  │  Interests (helps us suggest quizzes):                       ││
│  │  [Science] [Technology] [Sports] [Movies] [History] [Music]  ││
│  │                                                              ││
│  │  [Save & Continue]  or  [Skip for now →]                     ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  Step 3: Immediate Engagement                                    │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  "You're all set! What would you like to do?"                ││
│  │                                                              ││
│  │  ┌───────────────────┐  ┌───────────────────┐               ││
│  │  │   🎮 JOIN LIVE    │  │   🏆 COMPETE      │               ││
│  │  │   Have a code?    │  │   Browse events   │               ││
│  │  │                   │  │                   │               ││
│  │  │  [Enter Code]     │  │  [See Events]     │               ││
│  │  └───────────────────┘  └───────────────────┘               ││
│  │                                                              ││
│  │  ┌───────────────────┐  ┌───────────────────┐               ││
│  │  │   📚 PRACTICE     │  │   👥 FIND FRIENDS │               ││
│  │  │   Take quizzes    │  │   Connect & compete│              ││
│  │  │                   │  │                   │               ││
│  │  │  [Start Practice] │  │  [Explore]        │               ││
│  │  └───────────────────┘  └───────────────────┘               ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                           ↓                                      │
│  ✅ PARTICIPANT DASHBOARD                                        │
│     (Clean, gamified interface ready for action)                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Participant Special Flows

#### Event/Quiz Link Registration
When user clicks a shared quiz/event link without an account:

```
┌─────────────────────────────────────────────────────────────────┐
│  "You've been invited to: Science Championship 2025"             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🏆 Science Championship 2025                                    │
│  📅 December 15, 2025 at 3:00 PM                                 │
│  👥 245 participants registered                                  │
│  🎁 Prize: $500 gift card                                        │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  "Create an account to join"                                     │
│                                                                  │
│  [🔵 Quick Sign Up with Google]                                  │
│                                                                  │
│  Already have an account? [Log in]                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
        │
        ↓ After signup
        │
┌─────────────────────────────────────────────────────────────────┐
│  ✅ You're registered for Science Championship 2025!             │
│                                                                  │
│  📅 Added to your calendar                                       │
│  🔔 We'll remind you 1 hour before                               │
│                                                                  │
│  [Go to Event Page] [Explore Dashboard]                          │
└─────────────────────────────────────────────────────────────────┘
```

#### Guest Mode (No Account Required)

```
For casual/viral quizzes, allow play without account:

┌─────────────────────────────────────────────────────────────────┐
│  "Play as Guest"                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Enter a nickname:                                               │
│  [QuizMaster2025        ]                                        │
│                                                                  │
│  [Play Now →]                                                    │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  Note: Guest scores won't be saved. Create an account to:        │
│  ✓ Track your progress                                           │
│  ✓ Earn badges and compete on leaderboards                       │
│  ✓ Join competitions with prizes                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
        │
        ↓ After quiz completion
        │
┌─────────────────────────────────────────────────────────────────┐
│  🎉 Great job! You scored 85%                                    │
│                                                                  │
│  "Want to save your score and compete on leaderboards?"          │
│                                                                  │
│  [🔵 Save with Google]  [Create Account]  [No thanks]            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Verification & Approval Workflows

### School → Teacher Verification

```
┌─────────────────────────────────────────────────────────────────┐
│  TEACHER VERIFICATION WORKFLOW                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Teacher: Sarah Johnson (sarah@greenwood.edu)                    │
│  Requested: December 5, 2025                                     │
│  School: Greenwood High School                                   │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  Verification Checks:                                            │
│  ✅ Email domain matches school (greenwood.edu)                  │
│  ✅ Email is verified                                            │
│  ⏳ Admin approval pending                                       │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  [✅ Approve]  [❌ Reject]  [💬 Request More Info]               │
│                                                                  │
│  If rejecting, select reason:                                    │
│  [ ] Not a teacher at this school                                │
│  [ ] Duplicate account                                           │
│  [ ] Other: [                                    ]               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Teacher → Student Verification

```
┌─────────────────────────────────────────────────────────────────┐
│  STUDENT JOIN REQUEST                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Student: Alex Chen (alex.chen@student.greenwood.edu)            │
│  Wants to join: Grade 10-A Physics                               │
│  Requested: December 6, 2025                                     │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  Auto-checks:                                                    │
│  ✅ Email domain matches school student domain                   │
│  ✅ Student email format valid                                   │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  [✅ Approve]  [❌ Reject]                                       │
│                                                                  │
│  💡 Tip: Enable auto-approval for @student.greenwood.edu         │
│          to skip manual verification                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technical Implementation

### New Database Tables Required

```php
// Migration: create_onboarding_tables.php

// 1. School verification requests
Schema::create('school_verifications', function (Blueprint $table) {
    $table->id();
    $table->foreignId('organization_id')->constrained();
    $table->enum('method', ['domain_txt', 'email', 'document', 'manual']);
    $table->enum('status', ['pending', 'verified', 'rejected']);
    $table->string('verification_token')->nullable();
    $table->string('document_path')->nullable();
    $table->text('rejection_reason')->nullable();
    $table->timestamp('verified_at')->nullable();
    $table->timestamps();
});

// 2. Join requests (teacher→school, student→class)
Schema::create('join_requests', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->foreignId('organization_id')->nullable()->constrained();
    $table->foreignId('class_id')->nullable()->constrained();
    $table->enum('type', ['teacher_to_school', 'student_to_class', 'student_to_school']);
    $table->enum('status', ['pending', 'approved', 'rejected']);
    $table->foreignId('approved_by')->nullable()->constrained('users');
    $table->text('rejection_reason')->nullable();
    $table->timestamps();
});

// 3. Invitation codes
Schema::create('invitation_codes', function (Blueprint $table) {
    $table->id();
    $table->string('code', 20)->unique();
    $table->enum('type', ['school_join', 'class_join', 'company_join']);
    $table->foreignId('organization_id')->nullable()->constrained();
    $table->foreignId('class_id')->nullable()->constrained();
    $table->foreignId('created_by')->constrained('users');
    $table->integer('max_uses')->nullable();
    $table->integer('uses')->default(0);
    $table->timestamp('expires_at')->nullable();
    $table->boolean('is_active')->default(true);
    $table->timestamps();
});

// 4. Onboarding progress tracking
Schema::create('onboarding_progress', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->json('completed_steps'); // ['account', 'profile', 'school', 'tutorial']
    $table->boolean('tutorial_completed')->default(false);
    $table->boolean('first_action_completed')->default(false);
    $table->string('first_action_type')->nullable(); // 'quiz_created', 'quiz_taken', etc.
    $table->timestamps();
});
```

### API Endpoints Required

```php
// routes/api.php

// School Onboarding
Route::post('/schools/register', [SchoolOnboardingController::class, 'register']);
Route::post('/schools/verify/domain', [SchoolOnboardingController::class, 'verifyDomain']);
Route::post('/schools/verify/document', [SchoolOnboardingController::class, 'uploadDocument']);
Route::get('/schools/search', [SchoolOnboardingController::class, 'search']);

// Teacher Onboarding
Route::post('/teachers/register', [TeacherOnboardingController::class, 'register']);
Route::post('/teachers/join-school', [TeacherOnboardingController::class, 'requestJoinSchool']);
Route::get('/teachers/check-domain', [TeacherOnboardingController::class, 'checkEmailDomain']);

// Student Onboarding
Route::post('/students/register', [StudentOnboardingController::class, 'register']);
Route::post('/students/join-class', [StudentOnboardingController::class, 'joinClass']);
Route::post('/students/join-via-code', [StudentOnboardingController::class, 'joinViaCode']);

// Company Onboarding
Route::post('/companies/register', [CompanyOnboardingController::class, 'register']);
Route::post('/companies/invite-team', [CompanyOnboardingController::class, 'inviteTeam']);

// Participant Onboarding
Route::post('/participants/register', [ParticipantOnboardingController::class, 'register']);
Route::post('/participants/guest-play', [ParticipantOnboardingController::class, 'createGuest']);

// Verification & Approvals
Route::get('/join-requests', [JoinRequestController::class, 'index']);
Route::put('/join-requests/{id}/approve', [JoinRequestController::class, 'approve']);
Route::put('/join-requests/{id}/reject', [JoinRequestController::class, 'reject']);

// Invitation Codes
Route::post('/invitation-codes', [InvitationCodeController::class, 'create']);
Route::get('/invitation-codes/validate/{code}', [InvitationCodeController::class, 'validate']);
```

### React Components Required

```
resources/js/
├── Pages/
│   └── Auth/
│       ├── Register.jsx (Updated - Role-aware)
│       ├── Login.jsx (Existing)
│       └── Onboarding/
│           ├── SchoolOnboarding.jsx
│           ├── TeacherOnboarding.jsx
│           ├── StudentOnboarding.jsx
│           ├── CompanyOnboarding.jsx
│           └── ParticipantOnboarding.jsx
│
├── Components/
│   └── Onboarding/
│       ├── RoleSelector.jsx
│       ├── SchoolSearchDropdown.jsx
│       ├── ClassSelector.jsx
│       ├── JoinCodeInput.jsx
│       ├── VerificationStatus.jsx
│       ├── OnboardingProgress.jsx
│       ├── WelcomeTour.jsx
│       └── QuickActionPrompt.jsx
```

---

## UI/UX Flow Diagrams

### Role Selection Flow (Updated Register Page)

```
┌─────────────────────────────────────────────────────────────────┐
│                     REGISTRATION PAGE                            │
│                     (/register?role=xxx)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  "I am a..."                                                     │
│                                                                  │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│  │   🏫        │ │   👩‍🏫        │ │   🎓        │ │   🏢        ││
│  │  School     │ │  Teacher    │ │  Student    │ │  Company    ││
│  │  Admin      │ │             │ │             │ │             ││
│  │             │ │ ✓ Selected  │ │             │ │             ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│                                                                  │
│  ┌─────────────┐                                                 │
│  │   🎮        │  "Just want to play quizzes?"                   │
│  │ Participant │  → Quickest signup                              │
│  └─────────────┘                                                 │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  [Dynamic form based on selection - see role-specific flows]     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### State Machine for Onboarding

```
                    ┌──────────────┐
                    │   LANDING    │
                    │    PAGE      │
                    └──────┬───────┘
                           │ Click CTA
                           ▼
                    ┌──────────────┐
                    │   REGISTER   │
                    │  (Role Select)│
                    └──────┬───────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               ▼
    ┌────────────┐  ┌────────────┐  ┌────────────┐
    │   SCHOOL   │  │  TEACHER   │  │  STUDENT   │  ...
    │  WIZARD    │  │  WIZARD    │  │  WIZARD    │
    └─────┬──────┘  └─────┬──────┘  └─────┬──────┘
          │               │               │
          │         ┌─────┴─────┐         │
          │         │           │         │
          │    ┌────▼────┐ ┌────▼────┐    │
          │    │ PENDING │ │VERIFIED │    │
          │    │APPROVAL │ │  /INDEP │    │
          │    └────┬────┘ └────┬────┘    │
          │         │           │         │
          │         └─────┬─────┘         │
          │               │               │
          ▼               ▼               ▼
    ┌────────────────────────────────────────┐
    │            ONBOARDING TOUR             │
    │         (Role-specific tutorial)       │
    └─────────────────┬──────────────────────┘
                      │
                      ▼
    ┌────────────────────────────────────────┐
    │           ROLE DASHBOARD               │
    │      (With first action prompt)        │
    └────────────────────────────────────────┘
```

---

## Email Templates

### 1. Welcome Email (All Roles)

```
Subject: Welcome to Nexus Quiz, {name}! 🎉

Hi {name},

Your {role} account is ready!

{role-specific message}

Quick Start:
1. {first action for role}
2. {second action for role}
3. {third action for role}

[Go to Dashboard →]

Need help? Check out our {role} guide or contact support.

- The Nexus Quiz Team
```

### 2. Teacher Approval Request (To School Admin)

```
Subject: New Teacher Join Request - {teacher_name}

A teacher has requested to join your school:

Name: {teacher_name}
Email: {teacher_email}
Requested: {date}

✅ Email domain matches your school

[Approve] [Reject] [View Profile]

This request will auto-expire in 7 days.
```

### 3. Teacher Approval Notification

```
Subject: You've been approved! Welcome to {school_name}

Great news, {teacher_name}!

{school_name} has approved your request to join as a teacher.

You now have access to:
✓ School quiz library
✓ Class management
✓ Student analytics
✓ School-wide leaderboards

[Go to Your Dashboard →]
```

### 4. Student Class Join Confirmation

```
Subject: Welcome to {class_name}! 📚

Hi {student_name},

You've successfully joined {class_name} with {teacher_name}.

Your first assignments:
• {assignment_1} - Due {date}
• {assignment_2} - Due {date}

[View Assignments →]

Happy learning!
```

---

## Onboarding Metrics & Analytics

### Key Metrics to Track

| Metric | Description | Target |
|--------|-------------|--------|
| **Time to Sign Up** | From landing page to account created | < 60 seconds |
| **Time to First Action** | From signup to first meaningful action | < 5 minutes |
| **Onboarding Completion Rate** | % completing all onboarding steps | > 80% |
| **School Verification Rate** | % of schools successfully verified | > 90% |
| **Teacher Approval Rate** | % of teacher requests approved | > 85% |
| **Drop-off Points** | Where users abandon onboarding | Track all steps |
| **Role Selection Distribution** | % of each role signing up | Monitor balance |

### A/B Testing Opportunities

1. **Social vs Email First** - Which auth method gets more signups?
2. **Multi-step vs Single Page** - Which form format converts better?
3. **Tutorial vs Skip** - Does tutorial improve retention?
4. **School Search vs Code** - Which teacher join method is preferred?

---

## Implementation Priority

### Phase 1: Core Flows (Week 1-2)
- [ ] Role selection on register page
- [ ] Basic teacher onboarding with school search
- [ ] Basic student onboarding with class code
- [ ] Participant quick signup (Google/Email)

### Phase 2: Verification (Week 3-4)
- [ ] School registration and verification
- [ ] Teacher → School approval workflow
- [ ] Student → Class approval workflow
- [ ] Email notifications

### Phase 3: Company & Polish (Week 5-6)
- [ ] Company onboarding flow
- [ ] Onboarding tours for each role
- [ ] Progress tracking
- [ ] Analytics dashboard

### Phase 4: Advanced Features (Week 7+)
- [ ] Domain auto-verification
- [ ] Bulk import flows
- [ ] SSO integration
- [ ] Guest mode for participants

---

*Document Version: 1.0*
*Last Updated: December 7, 2025*
*Author: Nexus Quiz Development Team*
