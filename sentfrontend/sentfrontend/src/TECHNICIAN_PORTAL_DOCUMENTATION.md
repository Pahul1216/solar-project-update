# PowerTrack Technician Portal - Complete Documentation

## Overview
The PowerTrack Technician Portal is a comprehensive, mobile-responsive interface designed specifically for field technicians managing solar installations across West Java. The portal provides real-time job management, system monitoring, maintenance scheduling, and team collaboration tools.

## Architecture

### Main Component
- **TechnicianPortal** (`/components/TechnicianPortal.tsx`) - Main container with navigation and routing

### Page Components

#### 1. Technician Home (`/components/TechnicianHome.tsx`)
**Purpose:** Central dashboard showing today's work overview

**Features:**
- Welcome header with personalized greeting and daily summary
- KPI cards displaying:
  - Active Jobs count
  - Overdue Tasks count
  - Average Response Time
  - Resolution Rate percentage
- "My Tasks Today" section with assigned jobs
- "Unassigned Alerts" feed with new system issues
- Quick action buttons for Inventory, Schedule, Performance, and Team

**Layout:** Mobile-first responsive grid with collapsible cards

---

#### 2. Unassigned Alerts Page (`/components/UnassignedAlertsPage.tsx`)
**Purpose:** Alert feed for technicians to accept new jobs

**Features:**
- Search and filter functionality (by priority, customer, location)
- Priority filters (Critical, High, Medium, Low)
- Detailed alert cards showing:
  - Customer name and organization type (school/SME/government)
  - Alert type and description
  - System size and location with distance
  - Contact person details (name, phone, email)
  - Photo attachments indicator
  - Triggered timestamp
- "Accept Job" action that removes alert from unassigned list
- Real-time visual state changes

**Data Displayed:**
- Alert ID, customer, location, system size
- Priority level, alert type, description
- Contact information
- Distance from technician
- Photo count if available

---

#### 3. My Tasks / Assigned Jobs Page (`/components/MyTasksPage.tsx`)
**Purpose:** Manage all accepted and active jobs

**Features:**
- Status summary cards (On Site, En Route, Accepted, Completed Today)
- Tabs for Active Jobs and Completed Jobs
- Job status indicators:
  - Accepted (cyan badge)
  - En Route (blue badge)
  - On Site (purple badge)
  - Completed (green badge)
- Live system metrics:
  - Current power output
  - System temperature
- Job details:
  - Location, assigned time, contact person
  - Distance to site
- Quick actions:
  - Start Job (for accepted jobs)
  - Pause Job (for on-site jobs)
  - Complete Report (for finishing jobs)
  - Navigate (opens GPS)
  - Chat with customer
  - View System Details

**Workflow Support:**
- Tracks job progression from accepted → en-route → on-site → completed
- Time tracking for each job phase
- Estimated completion times

---

#### 4. System Detail Page (`/components/TechnicianSystemDetail.tsx`)
**Purpose:** Deep dive into specific solar system telemetry and diagnostics

**Features:**
- Customer header with location and system specs
- Real-time metrics cards:
  - Current Generation (kW)
  - Voltage (DC/AC)
  - Temperature
  - Battery Status
- Tabbed interface:
  
  **Live Data Tab:**
  - Real-time power and voltage line charts
  - Inverter status (operational/fault/warning)
  - Panel string monitoring with current/voltage
  
  **Historical Tab:**
  - 30-day energy production bar chart
  - System efficiency trend line
  
  **Diagnostics Tab:**
  - Auto-detected issues with severity levels
  - Component-specific alerts
  - Inspection actions
  
  **Field Report Tab:**
  - Work notes textarea
  - Photo upload functionality
  - Parts used input
  - Recommendations field
  - "Submit & Complete Job" button

**Data Visualization:**
- Recharts integration for real-time graphs
- Color-coded status indicators
- Responsive chart sizing

---

#### 5. Support Inbox / Ticket Chat Page (`/components/TechnicianSupportInbox.tsx`)
**Purpose:** Messaging interface for customer support tickets

**Features:**
- Two-column layout:
  - Left: Ticket list with search
  - Right: Chat interface
- Ticket categories:
  - My Tickets (assigned to technician)
  - Unassigned (available to accept)
  - Team Tickets
  - Closed
- Ticket list shows:
  - Customer name
  - Subject line
  - Last message preview
  - Unread count badge
  - Priority indicator
  - Time since last message
- Chat interface:
  - Message history with timestamps
  - Customer/technician/system messages
  - Attachment indicators
  - Photo/file upload
  - Real-time message input
  - "Resolve Ticket" action
- Job context panel:
  - System size, location
  - Contact person details
  - Quick call/email links

**Interaction:**
- Click ticket to view conversation
- Type and send messages
- Accept unassigned tickets
- Mark resolved when complete

---

#### 6. Maintenance Scheduler Page (`/components/MaintenanceScheduler.tsx`)
**Purpose:** Calendar and list view for preventive maintenance

**Features:**
- Stats dashboard:
  - Scheduled Visits count
  - Completed This Week
  - This Week's schedule
  - Conflicts indicator
- Two view modes:
  
  **Calendar View:**
  - Month grid showing all days
  - Visit indicators on each day
  - Color-coded by visit type (routine/preventive/inspection/cleaning)
  - Month navigation (prev/next/today)
  - Click day to see details
  
  **List View:**
  - Upcoming Visits section
  - Recently Completed section
  - Detailed visit cards with:
    - Customer, location, system size
    - Date, time, duration
    - Contact person
    - Visit type badge
    - Status indicator
  - Actions:
    - Navigate to location
    - Reschedule
    - Mark Complete

**Visit Types:**
- Routine Maintenance (blue)
- Preventive Maintenance (green)
- System Inspection (purple)
- Panel Cleaning (cyan)

---

#### 7. Inventory & Parts Page (`/components/InventoryPartsPage.tsx`)
**Purpose:** Track parts availability and usage history

**Features:**
- Inventory stats:
  - Available Items count
  - Low Stock Alerts
  - Reserved Items
  - Usage Records count
- Two main tabs:
  
  **Inventory Tab:**
  - Search by name or SKU
  - Filter by category (panel/inverter/cable/connector/mounting/monitoring)
  - Item cards showing:
    - Name, SKU, category
    - Quantity in stock
    - Reserved quantity (if any)
    - Minimum quantity threshold
    - Storage location
    - Status badge (available/low-stock/out-of-stock)
  - Actions:
    - Use (deduct from inventory)
    - Request Restock
  
  **Parts Usage Tab:**
  - Historical usage records by job
  - Shows:
    - Job ID, customer, date
    - Technician name
    - Parts used (name, quantity, unit)
  - Link to original job

**Stock Management:**
- Visual low-stock warnings
- Out-of-stock indicators
- Reserved parts tracking for scheduled jobs

---

#### 8. Technician Profile Page (`/components/TechnicianProfilePage.tsx`)
**Purpose:** Personal performance dashboard and credentials

**Features:**
- Profile card:
  - Name, photo, specialization
  - Grade badge (Senior/Intermediate/Junior)
  - Certification badges
  - Contact info (phone, email)
  - Service area
  - Working hours
  - Join date
- Performance metrics:
  - Jobs Completed (with weekly trend)
  - Customer Rating (5-star display)
  - First-Time Resolution Rate
  - Average Response Time
- Certifications & Skills section:
  - NABCEP PV Installation Professional
  - Solar System Design & Installation
  - Inverter Troubleshooting (Advanced)
  - Electrical Safety & Compliance (Expert)
  - Expiry dates and levels
- Recent Job History:
  - Customer, job type, date
  - Duration, status
  - Customer rating (stars)
  - Link to job details
- Performance Trend cards:
  - Jobs/Month trend (+18%)
  - Customer Rating trend (+0.3)
  - Resolution Rate trend (+5%)

**Grade System:**
- Senior (purple badge) - most experienced
- Intermediate (blue badge) - experienced
- Junior (cyan badge) - learning

---

#### 9. Team View / Admin Dashboard (`/components/TechnicianAdminView.tsx`)
**Purpose:** Supervisor overview of all technicians

**Features:**
- Team-wide KPIs:
  - Total Active Jobs
  - Completed Today
  - Available Technicians
  - Average Team Rating
- Filter options:
  - All Technicians
  - Available Only
  - On Job Only
  - Senior Only
- Technician cards showing:
  - Name, grade, specialization
  - Service area, contact info
  - Current status (available/on-job/off-duty)
  - Performance metrics:
    - Active jobs count
    - Completed today/this week
    - Customer rating
    - Response time
    - Resolution rate
- Actions for supervisors:
  - View technician details
  - View their jobs
  - Assign job (if available)

**Use Case:**
- Load balancing across team
- Identifying high performers
- Finding available technicians for urgent jobs
- Monitoring team productivity

---

## Navigation Structure

### Main Sections (Sidebar)
1. **Home** - Dashboard overview
2. **Unassigned Alerts** (badge: 3) - New jobs to accept
3. **My Tasks** (badge: 3) - Assigned jobs
4. **System Details** - Deep telemetry view
5. **Support Inbox** (badge: 2) - Customer tickets
6. **Maintenance** - Scheduled preventive visits
7. **Inventory** - Parts tracking
8. **My Profile** - Personal dashboard
9. **Team View** - Admin/supervisor mode

### Top Bar Features
- Logo and "Technician Portal" label
- Language toggle (EN/ID)
- Dark mode toggle
- Notifications bell (with unread count)
- Logout button
- Mobile menu toggle

---

## Design System

### Color Coding

**Priority Levels:**
- Critical: Red (#EF4444)
- High: Orange (#F97316)
- Medium: Yellow (#EAB308)
- Low: Blue (#3B82F6)

**Status Indicators:**
- Available/Operational: Green (#10B981)
- On-Site/Active: Purple (#8B5CF6)
- En Route/Pending: Blue (#3B82F6)
- Accepted: Cyan (#06B6D4)
- Warning/Low Stock: Yellow (#EAB308)
- Error/Critical: Red (#EF4444)
- Off-Duty/Cancelled: Gray (#6B7280)

**Categories:**
- Panels: Blue
- Inverters: Purple
- Cables: Orange
- Connectors: Cyan
- Mounting: Green
- Monitoring: Purple

### Components
- Clean white cards with 2px borders
- Rounded corners (rounded-xl, rounded-2xl)
- Subtle shadows on hover
- Badge components for status/priority
- Icon-led design with Lucide React icons
- Responsive grid layouts (1/2/3/4 columns)

### Typography
- Sans-serif font (inherits from globals.css)
- Hierarchical sizing from parent styles
- Color: gray-900 (dark) / white (light mode)
- Secondary text: gray-600 (dark) / gray-400 (light mode)

---

## Responsiveness

### Breakpoints
- Mobile: < 768px (1-column layouts, stacked cards)
- Tablet: 768px - 1024px (2-column layouts)
- Desktop: > 1024px (3-4 column layouts, sidebar visible)

### Mobile Optimizations
- Hamburger menu for navigation
- Single-column card layouts
- Touch-friendly button sizes (minimum 44x44px)
- Collapsible sections
- Horizontal scrollable tabs
- Bottom spacing for thumb reach (pb-20)

### Tablet Adaptations
- 2-column grids
- Partial sidebar visibility options
- Stacked info sections with generous padding

---

## Real-Time Features

### Live Data Updates
- System telemetry updates every few seconds
- Job status changes reflect instantly
- Notification badges update dynamically
- Alert counts refresh on page load

### Notification System
- Toast notifications for:
  - Job acceptance confirmation
  - New alert assignments
  - Ticket updates
  - Inventory warnings
- Color-coded severity (green/yellow/red)
- Auto-dismiss after 5 seconds

---

## Integration Points

### With School/SME Portal
- Support tickets created by customers appear in technician inbox
- Alert metadata matches between portals
- System IDs link to same solar installations
- Contact information synchronized

### With Government Portal
- Technician performance data feeds into regional dashboards
- Maintenance records appear in government system logs
- Compliance reporting includes technician actions
- Budget tracking connects to parts usage

---

## Accessibility

- Keyboard navigation support
- Screen reader friendly labels
- ARIA attributes on interactive elements
- High contrast mode compatible
- Focus indicators on all buttons
- Semantic HTML structure

---

## Performance Optimizations

- Lazy loading of chart components
- Virtualized lists for large datasets (future enhancement)
- Memoized expensive calculations
- Debounced search inputs
- Optimized re-renders with React state management

---

## Future Enhancements (Suggestions)

1. **GPS Navigation Integration:**
   - Direct link to Google Maps/Waze
   - Route optimization for multiple jobs
   - Real-time traffic updates

2. **Offline Mode:**
   - Service worker for offline job viewing
   - Local storage for field reports
   - Sync when connection restored

3. **Voice Notes:**
   - Audio recording in field reports
   - Speech-to-text for notes

4. **AR Features:**
   - Augmented reality for panel identification
   - QR code scanning for equipment

5. **Advanced Analytics:**
   - Personal performance trends over time
   - Predictive maintenance suggestions
   - Machine learning for fault diagnosis

6. **Team Chat:**
   - Internal messaging between technicians
   - Photo sharing for technical help
   - Knowledge base integration

---

## File Structure

```
/components/
├── TechnicianPortal.tsx          # Main portal container with navigation
├── TechnicianHome.tsx             # Dashboard home page
├── UnassignedAlertsPage.tsx      # Alert feed to accept jobs
├── MyTasksPage.tsx                # Assigned jobs management
├── TechnicianSystemDetail.tsx     # System telemetry and diagnostics
├── TechnicianSupportInbox.tsx     # Customer ticket chat interface
├── MaintenanceScheduler.tsx       # Calendar and preventive maintenance
├── InventoryPartsPage.tsx         # Parts tracking and usage
├── TechnicianProfilePage.tsx      # Personal performance dashboard
└── TechnicianAdminView.tsx        # Supervisor team overview
```

---

## Usage

### For Technicians
1. Log in with technician role
2. View today's jobs on home page
3. Accept new alerts from unassigned feed
4. Navigate to job locations
5. View system details and diagnostics
6. Complete field reports with photos
7. Chat with customers via support inbox
8. Track performance on profile page

### For Supervisors
1. Access Team View from navigation
2. Monitor all technician activities
3. See real-time availability
4. Assign urgent jobs to available techs
5. Review team performance metrics
6. Track completion rates and ratings

---

## Technical Stack

- **React 18** - Component framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Contexts:**
  - ThemeContext (dark mode)
  - LanguageContext (EN/ID)
  - AuthContext (user authentication)

---

## Maintained Consistency

The Technician Portal maintains complete visual and functional consistency with:
- PowerTrack landing page color scheme
- School/SME portal card designs
- Government dashboard metrics displays
- Shared component library (buttons, badges, cards, inputs)
- Responsive patterns across all user types
- Dark mode support throughout

---

*Last Updated: November 24, 2024*
*Version: 1.0.0*
*PowerTrack Solar Monitoring Platform*
