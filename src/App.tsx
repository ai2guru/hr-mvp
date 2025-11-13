import { useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import './App.css'

type PersonStatus = 'Active' | 'Onboarding' | 'Leave'
type PersonType = 'Employee' | 'Contractor'

type Person = {
  id: string
  name: string
  roleTitle: string
  team: string
  type: PersonType
  workStatus: string
  license: string
  certifications: string[]
  location: string
  status: PersonStatus
  reportsTo: string
  lastActive: string
}

type Requisition = {
  id: string
  title: string
  department: string
  openings: number
  priority: 'High' | 'Medium' | 'Low'
  stageCounts: Record<'Applied' | 'Screening' | 'Interview' | 'Offer', number>
}

type Candidate = {
  id: string
  name: string
  role: string
  score: number
  skills: string[]
  stage: string
  shortlisted: boolean
}

type Task = {
  id: string
  label: string
  due: string
  assignedTo: string
  category: 'I-9' | 'W-4' | 'Credential' | 'Equipment' | 'Orientation'
  completed: boolean
}

type DocumentRecord = {
  id: string
  name: string
  tags: string[]
  owner: string
  status: 'Awaiting e-signature' | 'Signed' | 'Needs review'
  updated: string
}

type PTORequest = {
  id: string
  employee: string
  range: string
  type: string
  status: 'Pending' | 'Approved' | 'Denied'
}

type ComplianceItem = {
  id: string
  employee: string
  type: string
  expires: string
  risk: 'Low' | 'Medium' | 'High'
}

type AuditEvent = {
  id: string
  actor: string
  action: string
  entity: string
  timestamp: string
}

const uid = () => Math.random().toString(36).slice(2, 9)

const tenants = [
  {
    id: 'hudson-legal',
    name: 'Hudson Legal Group',
    industry: 'Law Practice',
    specialty: 'Employment & Labor',
    locations: 'NY | NJ',
  },
  {
    id: 'tri-med',
    name: 'Tri-County Medical',
    industry: 'Medical Practice',
    specialty: 'Orthopedics',
    locations: 'OH Clinics',
  },
]

const initialPeople: Person[] = [
  {
    id: 'p-1',
    name: 'Amelia Shaw',
    roleTitle: 'Managing Partner',
    team: 'Leadership',
    type: 'Employee',
    workStatus: 'Full-time',
    license: 'NY Bar #401382',
    certifications: ['EEO Certified'],
    location: 'NYC',
    status: 'Active',
    reportsTo: 'Board',
    lastActive: '08:02 AM',
  },
  {
    id: 'p-2',
    name: 'Miguel Ross',
    roleTitle: 'HR Compliance Manager',
    team: 'People Ops',
    type: 'Employee',
    workStatus: 'Full-time',
    license: 'SHRM-SCP',
    certifications: ['I-9 Auditor'],
    location: 'Remote - NJ',
    status: 'Active',
    reportsTo: 'COO',
    lastActive: '09:17 AM',
  },
  {
    id: 'p-3',
    name: 'Priya Patel',
    roleTitle: 'Nurse Practitioner',
    team: 'Care Delivery',
    type: 'Contractor',
    workStatus: 'Per-diem',
    license: 'OH License RN.335188',
    certifications: ['ACLS', 'DEA'],
    location: 'Cincinnati',
    status: 'Onboarding',
    reportsTo: 'Medical Director',
    lastActive: 'Yesterday',
  },
]

const initialRequisitions: Requisition[] = [
  {
    id: 'req-1',
    title: 'Litigation Associate',
    department: 'Legal',
    openings: 2,
    priority: 'High',
    stageCounts: { Applied: 18, Screening: 7, Interview: 3, Offer: 1 },
  },
  {
    id: 'req-2',
    title: 'Credentialing Specialist',
    department: 'HR & Compliance',
    openings: 1,
    priority: 'Medium',
    stageCounts: { Applied: 9, Screening: 4, Interview: 2, Offer: 0 },
  },
]

const initialCandidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Jordan Wu',
    role: 'Litigation Associate',
    score: 92,
    skills: ['Depositions', 'Employment Law', 'NY Bar'],
    stage: 'Interview',
    shortlisted: true,
  },
  {
    id: 'cand-2',
    name: 'Arianna Flores',
    role: 'Credentialing Specialist',
    score: 88,
    skills: ['NCQA', 'Joint Commission', 'Salesforce'],
    stage: 'Screening',
    shortlisted: false,
  },
  {
    id: 'cand-3',
    name: 'Rowan James',
    role: 'Nurse Practitioner',
    score: 84,
    skills: ['Orthopedics', 'DEA', 'Telehealth'],
    stage: 'Applied',
    shortlisted: false,
  },
]

const onboardingTemplate: Task[] = [
  {
    id: 'task-1',
    label: 'I-9 verification with ID upload',
    due: 'Due today',
    assignedTo: 'People Ops',
    category: 'I-9',
    completed: false,
  },
  {
    id: 'task-2',
    label: 'W-4 federal withholding form',
    due: 'Due tomorrow',
    assignedTo: 'New hire',
    category: 'W-4',
    completed: true,
  },
  {
    id: 'task-3',
    label: 'Nursing license primary source check',
    due: 'Due Friday',
    assignedTo: 'Compliance',
    category: 'Credential',
    completed: false,
  },
  {
    id: 'task-4',
    label: 'Equipment handoff + policy attestation',
    due: 'Due Friday',
    assignedTo: 'IT Desk',
    category: 'Equipment',
    completed: false,
  },
]

const documentLibrary: DocumentRecord[] = [
  {
    id: 'doc-1',
    name: 'Employment Agreement - Priya Patel',
    tags: ['Onboarding', 'Legal'],
    owner: 'People Ops',
    status: 'Awaiting e-signature',
    updated: '2h ago',
  },
  {
    id: 'doc-2',
    name: 'DEA Renewal Letter',
    tags: ['Compliance'],
    owner: 'Clinical Ops',
    status: 'Needs review',
    updated: '1d ago',
  },
  {
    id: 'doc-3',
    name: 'Remote Work Policy FY25',
    tags: ['Policy'],
    owner: 'HR',
    status: 'Signed',
    updated: '5d ago',
  },
]

const initialPunchLog = [
  { id: 'log-1', action: 'Clocked in', time: '07:55 AM', location: 'NY HQ' },
  { id: 'log-2', action: 'Clocked out', time: '05:12 PM', location: 'NY HQ' },
]

const initialRequests: PTORequest[] = [
  {
    id: 'pto-1',
    employee: 'Amelia Shaw',
    range: 'Jan 22 - Jan 26',
    type: 'PTO',
    status: 'Approved',
  },
  {
    id: 'pto-2',
    employee: 'Miguel Ross',
    range: 'Feb 14',
    type: 'Sick',
    status: 'Pending',
  },
]

const complianceQueue: ComplianceItem[] = [
  {
    id: 'comp-1',
    employee: 'Priya Patel',
    type: 'RN License (OH)',
    expires: 'Mar 04',
    risk: 'High',
  },
  {
    id: 'comp-2',
    employee: 'Miguel Ross',
    type: 'I-9 Reverification',
    expires: 'Apr 18',
    risk: 'Medium',
  },
  {
    id: 'comp-3',
    employee: 'Gina Kim',
    type: 'HIPAA Refresher',
    expires: 'May 02',
    risk: 'Low',
  },
]

const auditTrail: AuditEvent[] = [
  {
    id: 'audit-1',
    actor: 'M. Ross',
    action: 'Approved PTO request',
    entity: 'G. Kim',
    timestamp: 'Today · 09:41 AM',
  },
  {
    id: 'audit-2',
    actor: 'A. Shaw',
    action: 'Published policy update',
    entity: 'Remote Work FY25',
    timestamp: 'Yesterday · 04:18 PM',
  },
  {
    id: 'audit-3',
    actor: 'System',
    action: 'Logged e-signature audit',
    entity: 'Employment Agreement',
    timestamp: 'Yesterday · 11:03 AM',
  },
]

const reportStats = [
  { id: 'r-1', label: 'Headcount', value: '42', change: '+3 MoM' },
  { id: 'r-2', label: 'Active requisitions', value: '4', change: '2 legal · 2 medical' },
  { id: 'r-3', label: 'PTO balance', value: '312 hrs', change: 'Avg 7.4 hrs per FTE' },
  { id: 'r-4', label: 'Onboarding completion', value: '82%', change: '4 tasks open' },
]

function App() {
  const [activeTenant, setActiveTenant] = useState(tenants[0].id)
  const tenant = tenants.find((t) => t.id === activeTenant)!

  const [people, setPeople] = useState<Person[]>(initialPeople)
  const [searchTerm, setSearchTerm] = useState('')
  const [newPerson, setNewPerson] = useState({
    name: '',
    roleTitle: '',
    team: '',
    location: '',
    license: '',
    status: 'Active' as PersonStatus,
    type: 'Employee' as PersonType,
    workStatus: 'Full-time',
    reportsTo: '',
    certifications: '',
  })

  const filteredPeople = useMemo(() => {
    const query = searchTerm.toLowerCase()
    return people
      .filter(
        (person) =>
          !query ||
          person.name.toLowerCase().includes(query) ||
          person.roleTitle.toLowerCase().includes(query) ||
          person.license.toLowerCase().includes(query) ||
          person.team.toLowerCase().includes(query),
      )
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [people, searchTerm])

  const [requisitions, setRequisitions] = useState(initialRequisitions)
  const [candidates, setCandidates] = useState(initialCandidates)
  const [resumeInsight, setResumeInsight] = useState(
    'Drop a resume to parse licensure, specialty keywords, and automate shortlist scoring.',
  )

  const [tasks, setTasks] = useState(onboardingTemplate)
  const [documents] = useState(documentLibrary)

  const [isClockedIn, setIsClockedIn] = useState(false)
  const [punchLog, setPunchLog] = useState(initialPunchLog)

  const [requests, setRequests] = useState(initialRequests)
  const [newRequest, setNewRequest] = useState({
    employee: '',
    range: '',
    type: 'PTO',
  })

  const [exportMessage, setExportMessage] = useState('')

  const headcount = people.length
  const onboardingCompletion = Math.round(
    (tasks.filter((task) => task.completed).length / tasks.length) * 100,
  )
  const expiringSoon = complianceQueue.filter((item) => item.risk !== 'Low').length

  const handleAddPerson = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newPerson.name || !newPerson.roleTitle) {
      return
    }

    const certifications = newPerson.certifications
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    const person: Person = {
      id: uid(),
      name: newPerson.name,
      roleTitle: newPerson.roleTitle,
      team: newPerson.team || 'General',
      type: newPerson.type,
      workStatus: newPerson.workStatus,
      license: newPerson.license || 'Pending',
      certifications,
      location: newPerson.location || tenant.locations,
      status: newPerson.status,
      reportsTo: newPerson.reportsTo || 'Unassigned',
      lastActive: 'Just now',
    }

    setPeople((prev) => [person, ...prev])
    setNewPerson({
      name: '',
      roleTitle: '',
      team: '',
      location: '',
      license: '',
      status: 'Active',
      type: 'Employee',
      workStatus: 'Full-time',
      reportsTo: '',
      certifications: '',
    })
  }

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const toggleShortlist = (candidateId: string) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === candidateId
          ? { ...candidate, shortlisted: !candidate.shortlisted }
          : candidate,
      ),
    )
  }

  const handleResumeUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    setResumeInsight(
      `Parsed ${file.name}. Top matches: ${file.name
        .split('.')[0]
        .replace(/[-_]/g, ' ')} • Skills surface in 1.2s • Added to shortlist recommendations.`,
    )
    event.target.value = ''
  }

  const handleClockToggle = () => {
    const entry = {
      id: uid(),
      action: isClockedIn ? 'Clocked out' : 'Clocked in',
      time: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      location: 'Geo-fence: Midtown Clinic',
    }

    setPunchLog((prev) => [entry, ...prev].slice(0, 4))
    setIsClockedIn((prev) => !prev)
  }

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newRequest.employee || !newRequest.range) {
      return
    }

    const request: PTORequest = {
      id: uid(),
      employee: newRequest.employee,
      range: newRequest.range,
      type: newRequest.type,
      status: 'Pending',
    }

    setRequests((prev) => [request, ...prev])
    setNewRequest({ employee: '', range: '', type: 'PTO' })
  }

  const exportTime = () => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
    setExportMessage(`CSV generated · ${timestamp}`)
    setTimeout(() => setExportMessage(''), 4000)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">HR AI SaaS · Multi-tenant</p>
          <h1>Control Center</h1>
          <p className="subtitle">
            Orchestrate people ops, recruiting, onboarding, time tracking, and compliance across
            legal and medical practices with an AI-first workflow.
          </p>
        </div>
        <div className="tenant-switcher">
          <label htmlFor="tenant">Active tenant</label>
          <select
            id="tenant"
            value={activeTenant}
            onChange={(event) => setActiveTenant(event.target.value)}
          >
            {tenants.map((tenantOption) => (
              <option key={tenantOption.id} value={tenantOption.id}>
                {tenantOption.name}
              </option>
            ))}
          </select>
          <p className="tenant-meta">
            {tenant.industry} · {tenant.specialty} · {tenant.locations}
          </p>
        </div>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <p className="eyebrow">Active headcount</p>
          <strong>{headcount}</strong>
          <span>{tenant.industry} talent</span>
        </article>
        <article className="stat-card">
          <p className="eyebrow">Onboarding completion</p>
          <strong>{onboardingCompletion}%</strong>
          <span>{tasks.length - tasks.filter((task) => task.completed).length} tasks open</span>
        </article>
        <article className="stat-card">
          <p className="eyebrow">Compliance health</p>
          <strong>96%</strong>
          <span>{expiringSoon} expiring credentials flagged</span>
        </article>
      </section>

      <main className="modules">
        <section className="module-card" id="people">
          <div className="module-head">
            <div>
              <p className="eyebrow">People Directory</p>
              <h2>Profiles, RBAC, and org visibility</h2>
            </div>
            <button className="ghost-button" onClick={() => alert('CSV exported')}>
              Export directory
            </button>
          </div>
          <div className="module-grid two">
            <div className="panel">
              <div className="toolbar">
                <input
                  type="search"
                  placeholder="Search name, role, bar/license, or team"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
              <div className="table">
                <div className="table-head">
                  <span>Name</span>
                  <span>Role</span>
                  <span>Credentials</span>
                  <span>Status</span>
                </div>
                {filteredPeople.map((person) => (
                  <div key={person.id} className="table-row">
                    <div>
                      <strong>{person.name}</strong>
                      <p>{person.team}</p>
                    </div>
                    <div>
                      <p>{person.roleTitle}</p>
                      <small>{person.type}</small>
                    </div>
                    <div>
                      <p>{person.license}</p>
                      <small>{person.certifications.join(' · ') || '—'}</small>
                    </div>
                    <div className="status-cell">
                      <span className={`pill ${person.status.toLowerCase()}`}>{person.status}</span>
                      <small>{person.lastActive}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <h3>Add profile</h3>
              <p className="panel-subtitle">
                Role-based access is provisioned automatically for Admin, Manager, or Employee.
              </p>
              <form className="stack" onSubmit={handleAddPerson}>
                <label>
                  Full name
                  <input
                    type="text"
                    value={newPerson.name}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Jordan Lee"
                    required
                  />
                </label>
                <label>
                  Role / Title
                  <input
                    type="text"
                    value={newPerson.roleTitle}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, roleTitle: event.target.value }))
                    }
                    placeholder="Compliance Analyst"
                    required
                  />
                </label>
                <div className="form-grid">
                  <label>
                    Team
                    <input
                      type="text"
                      value={newPerson.team}
                      onChange={(event) =>
                        setNewPerson((prev) => ({ ...prev, team: event.target.value }))
                      }
                      placeholder="People Ops"
                    />
                  </label>
                  <label>
                    Work status
                    <select
                      value={newPerson.workStatus}
                      onChange={(event) =>
                        setNewPerson((prev) => ({ ...prev, workStatus: event.target.value }))
                      }
                    >
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Per-diem</option>
                    </select>
                  </label>
                </div>
                <div className="form-grid">
                  <label>
                    Profile type
                    <select
                      value={newPerson.type}
                      onChange={(event) =>
                        setNewPerson((prev) => ({ ...prev, type: event.target.value as PersonType }))
                      }
                    >
                      <option value="Employee">Employee</option>
                      <option value="Contractor">Contractor</option>
                    </select>
                  </label>
                  <label>
                    Status
                    <select
                      value={newPerson.status}
                      onChange={(event) =>
                        setNewPerson((prev) => ({
                          ...prev,
                          status: event.target.value as PersonStatus,
                        }))
                      }
                    >
                      <option value="Active">Active</option>
                      <option value="Onboarding">Onboarding</option>
                      <option value="Leave">Leave</option>
                    </select>
                  </label>
                </div>
                <label>
                  License / Bar / State
                  <input
                    type="text"
                    value={newPerson.license}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, license: event.target.value }))
                    }
                    placeholder="NY Bar #123456"
                  />
                </label>
                <label>
                  Certifications (comma separated)
                  <input
                    type="text"
                    value={newPerson.certifications}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, certifications: event.target.value }))
                    }
                    placeholder="HIPAA, SHRM"
                  />
                </label>
                <label>
                  Reports to
                  <input
                    type="text"
                    value={newPerson.reportsTo}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, reportsTo: event.target.value }))
                    }
                    placeholder="COO"
                  />
                </label>
                <label>
                  Location
                  <input
                    type="text"
                    value={newPerson.location}
                    onChange={(event) =>
                      setNewPerson((prev) => ({ ...prev, location: event.target.value }))
                    }
                    placeholder="NYC"
                  />
                </label>
                <button type="submit">Create profile</button>
              </form>
              <div className="org-chart">
                <p className="eyebrow">Org snapshot</p>
                <ul>
                  {people.slice(0, 3).map((person) => (
                    <li key={person.id}>
                      <strong>{person.roleTitle}</strong>
                      <span>{person.name}</span>
                      <small>{person.team}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="module-card" id="recruiting">
          <div className="module-head">
            <div>
              <p className="eyebrow">AI Recruiting Assistant</p>
              <h2>Intake, parsing, and candidate ranking</h2>
            </div>
            <button
              className="ghost-button"
              onClick={() =>
                setRequisitions((prev) => [
                  ...prev,
                  {
                    id: uid(),
                    title: 'General Counsel',
                    department: 'Executive',
                    openings: 1,
                    priority: 'High',
                    stageCounts: { Applied: 6, Screening: 2, Interview: 1, Offer: 0 },
                  },
                ])
              }
            >
              New requisition
            </button>
          </div>
          <div className="module-grid three">
            <div className="panel">
              <h3>Job pipelines</h3>
              <div className="requisition-list">
                {requisitions.map((req) => (
                  <article key={req.id} className="requisition-card">
                    <header>
                      <strong>{req.title}</strong>
                      <span className={`pill priority-${req.priority.toLowerCase()}`}>
                        {req.priority} priority
                      </span>
                    </header>
                    <p>{req.department}</p>
                    <div className="pipeline">
                      {Object.entries(req.stageCounts).map(([stage, total]) => (
                        <div key={stage}>
                          <small>{stage}</small>
                          <strong>{total}</strong>
                        </div>
                      ))}
                    </div>
                    <small>{req.openings} open roles</small>
                  </article>
                ))}
              </div>
            </div>
            <div className="panel">
              <h3>AI candidate ranking</h3>
              <ul className="candidate-list">
                {candidates
                  .sort((a, b) => b.score - a.score)
                  .map((candidate) => (
                    <li key={candidate.id}>
                      <div>
                        <strong>{candidate.name}</strong>
                        <p>{candidate.role}</p>
                        <small>{candidate.skills.join(' • ')}</small>
                      </div>
                      <div className="candidate-meta">
                        <span className="score">{candidate.score}</span>
                        <small>{candidate.stage}</small>
                        <button
                          type="button"
                          className={candidate.shortlisted ? 'solid-button' : 'ghost-button'}
                          onClick={() => toggleShortlist(candidate.id)}
                        >
                          {candidate.shortlisted ? 'Shortlisted' : 'Shortlist'}
                        </button>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="panel stack">
              <div>
                <h3>Resume parsing</h3>
                <label className="upload">
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} />
                  <span>Drop resume or browse files</span>
                </label>
                <p className="insight">{resumeInsight}</p>
              </div>
              <div className="offer-template">
                <h4>Offer letter template</h4>
                <p>
                  Generated for <strong>DocuSign/PandaDoc</strong> with clause controls for law +
                  medical hires. Variables: role, rate, start date, credential conditions.
                </p>
                <button type="button">Generate offer package</button>
              </div>
            </div>
          </div>
        </section>

        <section className="module-card" id="onboarding">
          <div className="module-head">
            <div>
              <p className="eyebrow">Onboarding + Document Management</p>
              <h2>Checklist automation, secure repository, e-sign</h2>
            </div>
            <button className="ghost-button" onClick={() => alert('Checklist synced to DocuSign')}>
              Sync to e-sign
            </button>
          </div>
          <div className="module-grid three">
            <div className="panel">
              <h3>Checklist</h3>
              <ul className="task-list">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                      />
                      <div>
                        <strong>{task.label}</strong>
                        <p>{task.assignedTo}</p>
                        <small>{task.due}</small>
                      </div>
                    </label>
                    <span className={`pill category-${task.category.toLowerCase()}`}>
                      {task.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>Document repository</h3>
              <ul className="document-list">
                {documents.map((doc) => (
                  <li key={doc.id}>
                    <div>
                      <strong>{doc.name}</strong>
                      <p>{doc.tags.join(' • ')}</p>
                      <small>{doc.owner}</small>
                    </div>
                    <div>
                      <span className={`pill doc-${doc.status.toLowerCase().replace(/\s/g, '-')}`}>
                        {doc.status}
                      </span>
                      <small>{doc.updated}</small>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button">Upload & tag document</button>
            </div>
            <div className="panel">
              <h3>E-sign workflow</h3>
              <p>Track signer status, version history, and audit-ready evidence.</p>
              <ul className="timeline">
                <li>
                  <strong>Offer package</strong>
                  <small>Completed · DocuSign envelope #2841</small>
                </li>
                <li>
                  <strong>I-9 Section 2</strong>
                  <small>Awaiting employer rep · Remind in 2h</small>
                </li>
                <li>
                  <strong>W-4 Update</strong>
                  <small>Signed · Stored in repository</small>
                </li>
              </ul>
              <button type="button">Trigger reminder</button>
            </div>
          </div>
        </section>

        <section className="module-card" id="time">
          <div className="module-head">
            <div>
              <p className="eyebrow">Time Tracking + Leave</p>
              <h2>Geo-fenced punches, scheduling, PTO automation</h2>
            </div>
            <button className="ghost-button" onClick={exportTime}>
              Export time + attendance
            </button>
          </div>
          {exportMessage && <p className="notice">{exportMessage}</p>}
          <div className="module-grid three">
            <div className="panel">
              <h3>Clock status</h3>
              <div className="time-card">
                <p>Mobile + web punches enforce geo-fence (350ft radius).</p>
                <strong>{isClockedIn ? 'Clocked in' : 'Clocked out'}</strong>
                <small>Location: Midtown Clinic · GPS verified</small>
                <button type="button" onClick={handleClockToggle}>
                  {isClockedIn ? 'Clock out' : 'Clock in'}
                </button>
              </div>
              <ul className="punch-log">
                {punchLog.map((entry) => (
                  <li key={entry.id}>
                    <strong>{entry.action}</strong>
                    <p>{entry.time}</p>
                    <small>{entry.location}</small>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>PTO + leave</h3>
              <form className="stack" onSubmit={submitRequest}>
                <label>
                  Employee
                  <input
                    type="text"
                    value={newRequest.employee}
                    onChange={(event) =>
                      setNewRequest((prev) => ({ ...prev, employee: event.target.value }))
                    }
                    placeholder="Taylor West"
                    required
                  />
                </label>
                <label>
                  Date range
                  <input
                    type="text"
                    value={newRequest.range}
                    onChange={(event) =>
                      setNewRequest((prev) => ({ ...prev, range: event.target.value }))
                    }
                    placeholder="Mar 3 - Mar 6"
                    required
                  />
                </label>
                <label>
                  Type
                  <select
                    value={newRequest.type}
                    onChange={(event) =>
                      setNewRequest((prev) => ({ ...prev, type: event.target.value }))
                    }
                  >
                    <option value="PTO">PTO</option>
                    <option value="Sick">Sick</option>
                    <option value="Leave">Leave</option>
                  </select>
                </label>
                <button type="submit">Submit request</button>
              </form>
              <ul className="request-list">
                {requests.map((request) => (
                  <li key={request.id}>
                    <div>
                      <strong>{request.employee}</strong>
                      <p>{request.range}</p>
                    </div>
                    <div>
                      <span className="pill neutral">{request.type}</span>
                      <span className={`pill status-${request.status.toLowerCase()}`}>
                        {request.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>Scheduling</h3>
              <ul className="timeline">
                <li>
                  <strong>Clinic coverage · 7:00 AM - 3:00 PM</strong>
                  <small>NP: Priya Patel · Geofence enabled</small>
                </li>
                <li>
                  <strong>Mediation hearing · 9:30 AM</strong>
                  <small>Attorney: Jordan Wu · Auto clock-in reminder</small>
                </li>
                <li>
                  <strong>Training: Workplace Violence</strong>
                  <small>All staff · Due next Monday</small>
                </li>
              </ul>
              <p>
                Scheduling syncs to payroll exports (CSV/Excel) and surfaces variance alerts when
                punches fall outside assigned shifts.
              </p>
            </div>
          </div>
        </section>

        <section className="module-card" id="compliance">
          <div className="module-head">
            <div>
              <p className="eyebrow">Compliance + Reporting</p>
              <h2>License tracking, audit trail, and starter analytics</h2>
            </div>
            <button className="ghost-button" onClick={() => alert('Alerts scheduled')}>
              Schedule alerts
            </button>
          </div>
          <div className="module-grid three">
            <div className="panel">
              <h3>Expirations</h3>
              <ul className="compliance-list">
                {complianceQueue.map((item) => (
                  <li key={item.id}>
                    <div>
                      <strong>{item.employee}</strong>
                      <p>{item.type}</p>
                    </div>
                    <div>
                      <span className={`pill risk-${item.risk.toLowerCase()}`}>{item.risk}</span>
                      <small>{item.expires}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>Audit trail</h3>
              <ul className="audit-list">
                {auditTrail.map((entry) => (
                  <li key={entry.id}>
                    <div>
                      <strong>{entry.action}</strong>
                      <p>{entry.entity}</p>
                    </div>
                    <div>
                      <small>{entry.actor}</small>
                      <small>{entry.timestamp}</small>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button">Download audit log</button>
            </div>
            <div className="panel">
              <h3>Reports</h3>
              <div className="report-grid">
                {reportStats.map((stat) => (
                  <article key={stat.id}>
                    <p className="eyebrow">{stat.label}</p>
                    <strong>{stat.value}</strong>
                    <small>{stat.change}</small>
                  </article>
                ))}
              </div>
              <p>
                Export CSV/Excel to share headcount, hires, onboarding completion, and PTO balance
                snapshots with firm leadership.
              </p>
              <button type="button">Build compliance report</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
