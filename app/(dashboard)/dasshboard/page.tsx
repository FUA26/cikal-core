import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const stats = [
  {
    label: "Open Tasks",
    value: 214,
    note: "Across all active workspaces",
  },
  {
    label: "Active Projects",
    value: 18,
    note: "Currently in delivery",
  },
  {
    label: "Due This Week",
    value: 37,
    note: "Prioritized for review",
  },
  {
    label: "Blocked Items",
    value: 9,
    note: "Need escalation",
  },
  {
    label: "Team Capacity",
    value: 82,
    note: "Average utilization",
  },
]

const statusToday = [
  { status: "In Progress", total: 96 },
  { status: "In Review", total: 41 },
  { status: "Blocked", total: 9 },
  { status: "Done", total: 68 },
]

const teamToday = [
  { team: "Product Platform", total: 54 },
  { team: "Client Delivery", total: 48 },
  { team: "Growth Ops", total: 39 },
  { team: "Design Systems", total: 33 },
  { team: "Data Services", total: 28 },
]

const updates = [
  {
    owner: "Maya Chen",
    team: "Product Platform",
    task: "Task triage",
    outcome: "Ready for review",
    status: "In Progress",
    blocks: 2,
  },
  {
    owner: "Jordan Lee",
    team: "Client Delivery",
    task: "Client kickoff deck",
    outcome: "Waiting approval",
    status: "Blocked",
    blocks: 1,
  },
  {
    owner: "Sara Patel",
    team: "Growth Ops",
    task: "Q3 campaign brief",
    outcome: "Approved",
    status: "Done",
    blocks: 0,
  },
  {
    owner: "Noah Kim",
    team: "Design Systems",
    task: "Dashboard redesign",
    outcome: "Needs QA",
    status: "In Review",
    blocks: 3,
  },
  {
    owner: "Ava Brooks",
    team: "Data Services",
    task: "Warehouse sync",
    outcome: "In progress",
    status: "In Progress",
    blocks: 5,
  },
  {
    owner: "Liam Turner",
    team: "Client Delivery",
    task: "Support backlog clean-up",
    outcome: "Done",
    status: "Done",
    blocks: 0,
  },
  {
    owner: "Ella Martinez",
    team: "Product Platform",
    task: "API migration checklist",
    outcome: "Waiting handoff",
    status: "Blocked",
    blocks: 2,
  },
  {
    owner: "Owen Wright",
    team: "Growth Ops",
    task: "Partner reporting",
    outcome: "In review",
    status: "In Review",
    blocks: 1,
  },
]

export default function DasshboardPage() {
  return (
    <div className="min-w-0 overflow-x-hidden px-4 pt-[5.25rem] pb-5 sm:px-6 sm:pt-[5.75rem] sm:pb-6 lg:px-8 lg:pt-24 lg:pb-8">
      <div className="space-y-4" id="summary">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Operations Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            A live overview of tasks, workload, and delivery progress.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {stats.map((item) => (
            <Card key={item.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {item.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-muted-foreground">{item.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2" id="status">
          <Card>
            <CardHeader>
              <CardTitle>Task Status Overview</CardTitle>
              <CardDescription>
                Current distribution across active work items
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {statusToday.map((row) => (
                <div
                  className="flex items-center justify-between rounded-md border px-3 py-2"
                  key={row.status}
                >
                  <span className="text-sm">{row.status}</span>
                  <Badge variant="secondary">{row.total} data</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card id="team">
            <CardHeader>
              <CardTitle>Most Active Teams</CardTitle>
              <CardDescription>
                Top 5 by tracked updates this cycle
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {teamToday.map((row, index) => (
                <div
                  className="flex items-center justify-between rounded-md border px-3 py-2"
                  key={`${row.team}-${index}`}
                >
                  <span className="text-sm">{row.team}</span>
                  <Badge>{row.total} log</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card id="reports">
          <CardHeader>
            <CardTitle>Latest Work Updates</CardTitle>
            <CardDescription>
              Recent activity across teams and projects
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Owner</TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Outcome</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Blocks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {updates.map((row, index) => (
                  <TableRow key={`${row.owner}-${index}`}>
                    <TableCell className="pl-6 font-medium">
                      {row.owner}
                    </TableCell>
                    <TableCell>{row.team}</TableCell>
                    <TableCell>{row.task}</TableCell>
                    <TableCell>{row.outcome}</TableCell>
                    <TableCell>{row.status}</TableCell>
                    <TableCell className="pr-6 text-right">
                      {row.blocks}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
