# Nexus Quiz - Dashboard Specifications

## Overview

This document provides comprehensive specifications for role-based dashboards in Nexus Quiz. Each role has a unique dashboard tailored to their specific needs and workflows.

**Note:** AI-powered features for **Students** and **Participants** are available exclusively on paid subscription plans.

---

## Table of Contents

1. [Role Definitions](#role-definitions)
2. [School Dashboard](#1-school-dashboard)
3. [Teacher Dashboard](#2-teacher-dashboard)
4. [Student Dashboard](#3-student-dashboard)
5. [Company Dashboard](#4-company-dashboard)
6. [Participant Dashboard](#5-participant-dashboard)
7. [Shared Components](#shared-components)
8. [Database Schema Considerations](#database-schema-considerations)

---

## Role Definitions

| Role | Description | Primary Use Case |
|------|-------------|------------------|
| **School** | Educational institution administrator | Manage teachers, view school-wide analytics, bulk operations |
| **Teacher** | Educator creating and managing quizzes | Create quizzes, host sessions, track student progress |
| **Student** | Learner enrolled under a teacher/school | Take quizzes, view progress, practice with AI |
| **Company** | Corporate HR/Training administrator | Candidate assessment, employee training, hiring analytics |
| **Participant** | Individual taking assessments/competitions | Join quiz events, view personal results, compete |

---

## 1. School Dashboard

### 1.1 Overview Section

#### Welcome Header
- School name and logo display
- Current academic year/term selector
- Quick stats summary bar

#### Key Metrics Cards (Top Row)
| Metric | Description | Interaction |
|--------|-------------|-------------|
| Total Teachers | Count of enrolled teachers | Click → Teacher list modal |
| Total Students | Count of all students across classes | Click → Student directory |
| Quizzes This Week | Total quizzes created school-wide | Click → Quiz activity log |
| Avg. Quiz Score | School-wide average performance | Click → Performance breakdown |

---

### 1.2 Teacher Management Section

#### Teacher Enrollment
- **Single Enrollment**
  - Form fields: Name, Email, Subject(s), Classes assigned
  - Auto-generates temporary password
  - Sends invitation email with login credentials

- **Bulk Enrollment (Excel Import)**
  - Download template button (`.xlsx` format)
  - Template columns:
    ```
    | Name | Email | Subject | Classes | Department |
    ```
  - Drag & drop upload zone
  - Preview imported data before confirmation
  - Validation errors displayed inline (invalid emails, duplicates)
  - Progress bar during import
  - Success/failure summary report

#### Teacher Directory Table

| Column | Description | Sortable | Filterable |
|--------|-------------|----------|------------|
| Name | Teacher's full name | ✅ | ✅ (Search) |
| Email | Contact email | ✅ | ✅ (Search) |
| Subject(s) | Teaching subjects | ❌ | ✅ (Dropdown) |
| Department | Academic department | ✅ | ✅ (Dropdown) |
| Status | Active/Inactive/Pending | ✅ | ✅ (Dropdown) |
| Quizzes Created | Total quiz count | ✅ | ❌ |
| Students Enrolled | Total students under teacher | ✅ | ❌ |
| Last Active | Last login timestamp | ✅ | ❌ |
| Actions | Edit, Deactivate, View Details | ❌ | ❌ |

#### Teacher Statistics Toggle
- **View Options:**
  - "Last Week" - Shows data from past 7 days
  - "Average Per Week" - Shows calculated weekly average since enrollment
  
- **Statistics Displayed:**
  | Stat | Last Week View | Avg Per Week View |
  |------|----------------|-------------------|
  | Quizzes Created | Count in last 7 days | Total ÷ weeks since joining |
  | Sessions Hosted | Live sessions in last 7 days | Average sessions per week |
  | Students Assessed | Unique students tested | Average students per week |
  | Avg. Class Score | Average score last week | Overall average score |

#### Teacher Detail Modal (On Click)
- Profile information
- Classes assigned with student counts
- Quiz creation history (list with dates)
- Performance metrics chart (line graph over time)
- Student engagement stats
- Quick actions: Edit, Send Message, Export Data

---

### 1.3 Student Overview Section

#### Student Statistics Card
- Total enrolled students (clickable)
- Students by class/grade breakdown
- Active vs. inactive students
- New enrollments this month

#### Student Directory Modal (On Total Click)
| Column | Description |
|--------|-------------|
| Name | Student's full name |
| Email | Student email |
| Class/Grade | Assigned class (e.g., "Grade 10-A") |
| Section | Section within class |
| Enrolled Date | When student was added |
| Teacher(s) | Associated teacher(s) |
| Quizzes Taken | Total quiz attempts |
| Avg. Score | Overall average percentage |
| Last Active | Last quiz/login date |

- **Filters:**
  - By Class/Grade
  - By Teacher
  - By Performance (Above/Below average)
  - By Activity (Active/Inactive)

---

### 1.4 Analytics Section

#### School-Wide Performance Dashboard
- **Charts:**
  - Line chart: Weekly quiz activity trend
  - Bar chart: Subject-wise performance comparison
  - Pie chart: Quiz type distribution (Live vs Assignment vs Practice)
  - Heatmap: Activity by day/hour

#### Class Performance Comparison
- Table showing each class's:
  - Average score
  - Quiz completion rate
  - Top performing students
  - Areas needing improvement

#### Subject Analytics
- Performance breakdown by subject
- Identify struggling subjects school-wide
- Teacher effectiveness by subject

---

### 1.5 Export Functionality

#### Export Options
- **Export All Data** button (top right)
- **Selective Export** via checkboxes

#### Excel Export Structure

**Sheet 1: Teachers**
```
| ID | Name | Email | Subject | Department | Status | Join Date | Total Quizzes | Avg Quizzes/Week | Total Students | Last Active |
```

**Sheet 2: Students**
```
| ID | Name | Email | Class | Section | Teacher | Enrollment Date | Quizzes Taken | Avg Score | Last Active |
```

**Sheet 3: Quiz Summary**
```
| Quiz ID | Title | Teacher | Subject | Class | Created Date | Times Taken | Avg Score | Pass Rate |
```

**Sheet 4: Performance Summary**
```
| Class | Total Students | Avg Score | Quizzes Completed | Top Performer | Needs Attention Count |
```

- Export format options: `.xlsx`, `.csv`
- Date range selector for filtered export
- Email option to send export to registered email

---

### 1.6 Quick Actions Panel

| Action | Description |
|--------|-------------|
| + Add Teacher | Open single enrollment form |
| 📤 Bulk Import | Open bulk upload modal |
| 📊 Generate Report | Create comprehensive school report |
| 📧 Send Announcement | Broadcast message to all teachers |
| ⚙️ School Settings | Configure school preferences |

---

### 1.7 Notifications & Alerts

- New teacher registration requests
- Low engagement alerts (inactive teachers/students)
- Weekly performance summary
- System announcements

---

## 2. Teacher Dashboard

### 2.1 Overview Section

#### Welcome Header
- Teacher name and profile photo
- School/organization affiliation
- Quick action buttons

#### Key Metrics Cards
| Metric | Description | Interaction |
|--------|-------------|-------------|
| My Quizzes | Total quizzes created | Click → Quiz library |
| Total Students | Students enrolled in classes | Click → Student list |
| Sessions This Week | Live sessions hosted | Click → Session history |
| Avg. Class Score | Average across all quizzes | Click → Performance details |

---

### 2.2 Quiz Management Section

#### Create Quiz Panel
- **Quick Create Options:**
  - 🤖 AI Generate from Topic
  - 📄 Upload Document (PDF, DOCX)
  - 🔗 Import from URL
  - Import from .xlsx and .csv
  - ✏️ Create Manually

#### My Quizzes Grid/List

| Column | Description |
|--------|-------------|
| Title | Quiz title (clickable to edit) |
| Subject | Associated subject |
| Class(es) | Target class(es) |
| Questions | Question count |
| Times Taken | Total attempts |
| Avg. Score | Average performance |
| Last Used | Most recent session |
| Status | Draft/Published/Archived |
| Actions | Edit, Duplicate, Delete, Share |

#### Quiz Actions
- **Take Solo** - Practice mode for teacher
- **Host Live** - Start live session
- **Assign** - Generate shareable link 
- **View Report** - Detailed analytics

---

### 2.3 Live Session Panel

#### Join a Live Quiz
- Input field for access code
- Recent sessions quick-join

#### Active Sessions
- List of currently running sessions
- Participant count
- Quick controls (pause, end, view leaderboard)

#### Host New Session
- Select quiz dropdown
- Session settings:
  - Shuffle questions
  - Shuffle options
  - Show answers after each question
  - Time limit override
  - Allow late join
  - Team mode toggle

---

### 2.4 Class & Student Management

#### My Classes
| Class | Students | Quizzes Assigned | Avg. Performance | Actions |
|-------|----------|------------------|------------------|---------|
| Grade 10-A | 35 | 12 | 78% | View, Assign Quiz |
| Grade 10-B | 32 | 12 | 72% | View, Assign Quiz |

#### Student Enrollment
- **Add Student:**
  - Single enrollment form
  - Bulk import via Excel
  - Generate join code for class
  - Share join link

#### Student Performance Table
| Name | Class | Quizzes Taken | Avg. Score | Last Active | Trend | Actions |
|------|-------|---------------|------------|-------------|-------|---------|
| John Doe | 10-A | 15 | 82% | 2 hours ago | 📈 | View Details |

- **Trend Indicators:**
  - 📈 Improving
  - 📉 Declining
  - ➡️ Stable

---

### 2.5 Analytics Section

#### Class Performance Overview
- Bar chart comparing class averages
- Subject-wise breakdown
- Topic-wise strengths and weaknesses

#### Individual Student Analytics
- Performance over time (line chart)
- Quiz-by-quiz breakdown
- Knowledge gaps identification
- AI-recommended focus areas

#### Quiz Analytics
- Question-level analysis
- Most missed questions
- Time spent per question
- Difficulty rating accuracy

---

### 2.6 Assignments Section

#### Create Assignment
- Select quiz
- Assign to class(es) or individual students
- Set deadline (date & time)
- Set attempt limits
- Enable/disable:
  - Late submissions
  - Review after submission
  - AI explanations

#### Assignment Tracker
| Assignment | Class | Due Date | Submitted | Pending | Avg. Score | Actions |
|------------|-------|----------|-----------|---------|------------|---------|
| Chapter 5 Quiz | 10-A | Dec 10 | 28/35 | 7 | 75% | View, Remind, Extend |

#### Pending Submissions Alert
- List of students who haven't submitted
- One-click reminder email
- Deadline extension option

---

### 2.7 Google Classroom Integration

- Connect Google Classroom account
- Import classes and students
- Sync assignments
- Push grades back to Classroom

---

### 2.8 Export & Reports

#### Export Options
- Student performance report (individual or class)
- Quiz results export
- Gradebook export
- Progress report for parents

#### Report Types
| Report | Contents | Format |
|--------|----------|--------|
| Class Report | All students' performance in a class | PDF, Excel |
| Student Report | Individual student's complete history | PDF |
| Quiz Report | Detailed analysis of a specific quiz | PDF, Excel |
| Term Report | Summary for academic term | PDF |

---

## 3. Student Dashboard

### 3.1 Overview Section

#### Welcome Header
- Student name and avatar
- School and class information
- Streak counter and badges display
- Daily challenge prompt

#### Quick Stats Cards
| Metric | Description | Visual |
|--------|-------------|--------|
| Quizzes Taken | Total quiz attempts | Number with icon |
| Average Score | Overall performance | Percentage with color |
| Current Streak | Consecutive days active | 🔥 Fire icon with count |
| Rank | Position in class | Trophy with position |

---

### 3.2 Join Quiz Section

#### Live Quiz Join
- Large input field for access code
- Recent quizzes quick-join
- QR code scanner option (mobile)

#### Pending Assignments
| Assignment | Subject | Teacher | Due Date | Time Left | Action |
|------------|---------|---------|----------|-----------|--------|
| Chapter 5 Quiz | Math | Mr. Smith | Dec 10 | 2 days | Start |

- Visual urgency indicators:
  - 🟢 Green: > 3 days
  - 🟡 Yellow: 1-3 days
  - 🔴 Red: < 24 hours
  - ⚫ Gray: Overdue

---

### 3.3 Learning Hub

#### AI-Powered Practice (Premium Only 💎)
- **Smart Practice Mode:**
  - AI selects questions based on weak areas
  - Adaptive difficulty adjustment
  - Instant AI explanations for wrong answers
  - Additional resources suggestions
  - *Note: Requires active subscription*

#### Subject-wise Practice
| Subject | Progress | Mastery Level | Practice |
|---------|----------|---------------|----------|
| Mathematics | 75% | Intermediate | Start |
| Science | 60% | Beginner | Start |
| English | 85% | Advanced | Start |

#### Topic Breakdown (Per Subject)
- Visual progress bars for each topic
- Color coding:
  - 🟢 Mastered (>80%)
  - 🟡 Learning (50-80%)
  - 🔴 Needs Work (<50%)

---

### 3.4 Progress & Analytics

#### Performance Overview
- Line chart: Score trend over time
- Radar chart: Subject-wise strengths
- Calendar heatmap: Activity history

#### Recent Quiz Results
| Quiz | Subject | Score | Date | Time Taken | Actions |
|------|---------|-------|------|------------|---------|
| Chapter 5 Test | Math | 85% | Dec 5 | 15 min | Review, Retry |

#### Knowledge Gaps
- AI-identified weak topics (Premium 💎)
- Recommended practice quizzes
- Study resource links

---

### 3.5 Gamification Section

#### Achievements & Badges
| Badge | Name | Description | Progress |
|-------|------|-------------|----------|
| 🏆 | Quiz Master | Complete 100 quizzes | 67/100 |
| 🔥 | Streak Hero | 30-day streak | 12/30 |
| 🎯 | Perfect Score | Get 100% on 10 quizzes | 3/10 |
| 📚 | Subject Expert | Master a subject | 0/1 |

#### Leaderboards
- Class leaderboard (weekly/monthly/all-time)
- School leaderboard
- Subject-specific leaderboards
- Friends leaderboard

#### Points & Rewards
- Current points balance
- Points history
- Redeemable rewards (if enabled)

---

### 3.6 Spaced Repetition (Premium Only 💎)

#### Review Queue
- Questions flagged for review
- AI-scheduled review sessions
- Progress towards long-term retention

#### Study Plan
- AI-generated daily study plan
- Recommended topics for today
- Estimated study time

---

### 3.7 Competition Mode

#### Upcoming Competitions
- School competitions
- Public quiz events
- Registration status

#### My Competition History
| Event | Date | Rank | Score | Participants |
|-------|------|------|-------|--------------|
| Science Bowl | Dec 1 | #5 | 450 | 120 |

---

## 4. Company Dashboard

### 4.1 Overview Section

#### Welcome Header
- Company name and logo
- Subscription plan indicator
- Account manager contact

#### Key Metrics Cards
| Metric | Description | Interaction |
|--------|-------------|-------------|
| Active Assessments | Currently open tests | Click → Assessment list |
| Candidates Assessed | Total candidates tested | Click → Candidate database |
| Employees Trained | Training module completions | Click → Training analytics |
| Avg. Assessment Score | Overall candidate performance | Click → Detailed breakdown |

---

### 4.2 Recruitment Assessment Section

#### Create Assessment
- **Assessment Types:**
  - Technical Skills Test
  - Aptitude Test
  - Personality Assessment
  - Custom Assessment

- **Configuration Options:**
  - Role/Position selection
  - Difficulty level
  - Time limit
  - Question count
  - Passing threshold
  - Proctoring settings

#### Assessment Builder
- AI-generated questions for role
- Question bank selection
- Custom question creation
- Section-wise organization
- Weightage assignment

#### Active Assessments
| Assessment | Role | Candidates | Completed | Avg. Score | Deadline | Actions |
|------------|------|------------|-----------|------------|----------|---------|
| Frontend Dev Test | Software Engineer | 45 | 32 | 72% | Dec 15 | View, Edit, Close |

---

### 4.3 Candidate Management

#### Invite Candidates
- **Single Invite:**
  - Name, Email, Position
  - Custom message
  - Deadline setting

- **Bulk Invite (Excel Upload):**
  - Template columns:
    ```
    | Name | Email | Position | Department | Deadline |
    ```
  - Validation and preview
  - Send invitations

#### Candidate Pipeline
| Stage | Count | Actions |
|-------|-------|---------|
| Invited | 50 | View, Remind |
| In Progress | 12 | Monitor |
| Completed | 32 | Review, Shortlist |
| Shortlisted | 8 | Export, Schedule Interview |
| Rejected | 24 | Archive |

#### Candidate Table
| Name | Email | Position | Assessment | Score | Status | Percentile | Actions |
|------|-------|----------|------------|-------|--------|------------|---------|
| Jane Smith | jane@email.com | Frontend Dev | Technical Test | 85% | Completed | Top 15% | View Report, Shortlist |

---

### 4.4 Candidate Reports

#### Individual Candidate Report
- **Overview:**
  - Overall score and percentile
  - Time taken vs. allowed
  - Completion timestamp
  - Proctoring flags (if any)

- **Skill Breakdown:**
  - Section-wise scores
  - Competency mapping
  - Strengths and weaknesses
  - Comparison with other candidates

- **Detailed Analysis:**
  - Question-by-question review
  - Time spent per question
  - Answer patterns

- **AI Insights:**
  - Hiring recommendation
  - Skill gap analysis
  - Suggested interview questions

#### Comparison View
- Side-by-side candidate comparison
- Radar chart overlay
- Ranking table

---

### 4.5 Proctoring & Security

#### Proctoring Dashboard
- Live monitoring of active tests
- Flag alerts (tab switches, face not detected, etc.)
- Recording playback (if enabled)

#### Security Settings
| Setting | Options |
|---------|---------|
| Full-screen Mode | Required / Optional |
| Webcam Proctoring | Enabled / Disabled |
| Tab Switch Detection | Strict / Warning / Disabled |
| Copy-Paste Prevention | Enabled / Disabled |
| Question Randomization | Enabled / Disabled |
| Time Limit | Per test / Per question |

---

### 4.6 Employee Training Section

#### Training Modules
| Module | Category | Enrolled | Completed | Avg. Score | Actions |
|--------|----------|----------|-----------|------------|---------|
| Onboarding 101 | Onboarding | 25 | 20 | 88% | View, Edit |
| Security Training | Compliance | 150 | 145 | 92% | View, Edit |

#### Create Training Module
- Module title and description
- Add sections/chapters
- Upload content (videos, documents)
- Create knowledge checks (quizzes)
- Set completion criteria
- Certificate generation settings

#### Employee Progress
| Employee | Department | Modules Assigned | Completed | In Progress | Overdue |
|----------|------------|------------------|-----------|-------------|---------|
| John Doe | Engineering | 5 | 3 | 1 | 1 |

---

### 4.7 Analytics & Reporting

#### Recruitment Analytics
- Funnel visualization (Invited → Completed → Shortlisted → Hired)
- Time-to-hire metrics
- Source effectiveness
- Assessment difficulty analysis

#### Training Analytics
- Completion rates by department
- Score distributions
- Time spent on training
- Knowledge retention (follow-up quiz scores)

#### Custom Reports
- Report builder with filters
- Scheduled report generation
- Email delivery settings

---

### 4.8 Branding & Customization

#### Brand Settings
- Upload company logo
- Set primary/secondary colors
- Custom email templates
- Branded assessment landing page
- Custom domain (enterprise)

#### White-labeling (Enterprise)
- Remove Nexus Quiz branding
- Custom login page
- Branded certificates

---

### 4.9 Export & Integration

#### Export Options
| Export Type | Contents | Format |
|-------------|----------|--------|
| Candidate Data | All candidate information and scores | Excel, CSV |
| Assessment Results | Detailed results for an assessment | Excel, PDF |
| Training Report | Employee training progress | Excel, PDF |
| Audit Log | All platform activities | CSV |

#### Integrations
- ATS Integration (Greenhouse, Lever, Workday)
- HRIS Integration
- SSO (SAML, OAuth)
- API Access (Enterprise)

---

## 5. Participant Dashboard

### 5.1 Overview Section

#### Welcome Header
- Participant name and avatar
- Points/ranking display
- Notification bell

#### Quick Stats Cards
| Metric | Description |
|--------|-------------|
| Events Participated | Total competition count |
| Best Rank | Highest position achieved |
| Total Points | Cumulative points earned |
| Win Rate | Percentage of top-3 finishes |

---

### 5.2 Join Event Section

#### Quick Join
- Large access code input
- QR code scanner
- Recent events quick-join

#### Browse Events
| Event | Type | Date | Participants | Prize | Status | Action |
|-------|------|------|--------------|-------|--------|--------|
| Science Championship | Competition | Dec 15 | 500 | $1000 | Open | Register |
| Weekly Trivia | Casual | Dec 8 | -- | Points | Open | Join |

#### Event Filters
- By category (Science, Tech, General, etc.)
- By type (Competition, Casual, Practice)
- By date (Upcoming, Live Now, Past)
- By entry (Free, Paid, Invite Only)

---

### 5.3 My Events Section

#### Registered Events
| Event | Date | Time | Team | Status | Actions |
|-------|------|------|------|--------|---------|
| Tech Quiz 2025 | Dec 20 | 3:00 PM | Solo | Registered | View Details, Withdraw |

#### Event Reminders
- Calendar view of upcoming events
- Push notification settings
- Add to calendar option

---

### 5.4 Competition History

#### Past Participations
| Event | Date | Rank | Score | Participants | Prize Won |
|-------|------|------|-------|--------------|-----------|
| Annual Quiz | Nov 15 | #3 | 850 | 1200 | $100 |

#### Performance Analysis
- Score trends over time
- Category-wise performance
- Comparison with top performers
- Areas for improvement

---

### 5.5 Team Management

#### My Teams
| Team Name | Members | Events | Wins | Actions |
|-----------|---------|--------|------|---------|
| Quiz Masters | 4 | 12 | 3 | View, Manage |

#### Create Team
- Team name and logo
- Invite members (by email or username)
- Set team captain
- Team chat/communication

#### Team Dashboard
- Member performance stats
- Team rankings
- Upcoming team events
- Team practice sessions

---

### 5.6 Practice & Preparation

#### Practice Quizzes
- Category-based practice
- Difficulty selection
- Timed/untimed modes
- AI-adaptive practice (Premium 💎)

#### Mock Competitions
- Simulate competition environment
- Previous year questions
- Ranked practice matches

---

### 5.7 Achievements & Rewards

#### Badges
| Badge | Name | Requirement | Status |
|-------|------|-------------|--------|
| 🥇 | Champion | Win a competition | ✅ Earned |
| 🎯 | Sharpshooter | 90%+ accuracy | ✅ Earned |
| 🔥 | Hot Streak | Win 5 in a row | 3/5 |

#### Points & Rewards
- Points balance
- Points history
- Redeem for prizes (if available)
- Leaderboard position

#### Certificates
- Competition certificates
- Achievement certificates
- Downloadable/shareable

---

### 5.8 Leaderboards

#### Global Leaderboard
| Rank | Player | Points | Events | Win Rate |
|------|--------|--------|--------|----------|
| 1 | QuizKing | 15,000 | 50 | 45% |

#### Category Leaderboards
- Science, Technology, History, etc.
- Monthly/Yearly/All-time views

#### Friends Leaderboard
- Compare with friends
- Challenge friends

---

### 5.9 Social Features

#### Profile
- Public profile page
- Achievement showcase
- Competition history
- Follow/friend system

#### Activity Feed
- Recent achievements
- Friend activities
- Event announcements

---

## Shared Components

### Navigation Sidebar
All roles share a consistent sidebar structure:
- Dashboard (Home)
- Role-specific primary sections
- Settings
- Help/Support
- Notifications

### Header Bar
- Search functionality
- Notification bell with badge
- Profile dropdown
- Quick actions menu

### Settings (All Roles)
| Setting | Description |
|---------|-------------|
| Profile | Name, email, avatar, bio |
| Password | Change password |
| Notifications | Email, push, in-app preferences |
| Privacy | Data visibility settings |
| Integrations | Connected accounts |
| Billing | Subscription management (if applicable) |

### Help & Support
- Knowledge base search
- Video tutorials
- Contact support
- Feature requests

---

## Database Schema Considerations

### User Roles Enum
```php
enum UserRole: string {
    case School = 'school';
    case Teacher = 'teacher';
    case Student = 'student';
    case Company = 'company';
    case Participant = 'participant';
}
```

### Key Relationships
```
School
├── has many Teachers
├── has many Students (through Teachers)
└── has many Classes

Teacher
├── belongs to School (optional)
├── has many Classes
├── has many Students (through Classes)
├── has many Quizzes
└── has many Sessions

Student
├── belongs to Teacher(s)
├── belongs to Class
├── has many Quiz Attempts
└── has many Achievements

Company
├── has many Assessments
├── has many Candidates
├── has many Employees
└── has many Training Modules

Participant
├── has many Event Registrations
├── has many Team Memberships
├── has many Quiz Attempts
└── has many Achievements
```

### Additional Tables Needed
- `classes` - Class/grade management
- `enrollments` - Teacher-student relationships
- `assessments` - Company assessments
- `candidates` - Assessment candidates
- `training_modules` - Employee training
- `events` - Quiz competitions
- `teams` - Participant teams
- `achievements` - Badges and rewards
- `points_transactions` - Points history

---

## Implementation Priority

### Phase 1 (MVP)
1. ✅ Basic Teacher dashboard
2. ✅ Basic Student dashboard
3. School dashboard (teacher management)
4. Student enrollment system

### Phase 2
1. Company dashboard (assessments)
2. Candidate management
3. Proctoring features

### Phase 3
1. Participant dashboard
2. Competition/event system
3. Team features

### Phase 4
1. Advanced analytics
2. AI features
3. Gamification system
4. Integrations

---

## UI/UX Guidelines

### Design Principles
- Clean, modern interface
- Consistent color scheme (Purple primary)
- Responsive design (mobile-first)
- Accessibility compliance (WCAG 2.1)
- Dark mode support

### Component Library
- Using shadcn/ui components
- Tailwind CSS for styling
- Lucide icons
- GSAP for animations

### Dashboard Layouts
- Card-based metrics display
- Data tables with sorting/filtering
- Charts using Recharts/Chart.js
- Modal dialogs for detailed views
- Toast notifications for feedback

---

*Document Version: 1.0*
*Last Updated: December 7, 2025*
*Author: Nexus Quiz Development Team*
