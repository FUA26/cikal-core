"use client"

import { useMemo, useState } from "react"

import { usePathname } from "next/navigation"
import {
  AppWindow,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CalendarX,
  Car,
  ChartColumn,
  ChevronRight,
  ChevronsUpDownIcon,
  Clock3,
  LayoutDashboard,
  ListChecks,
  LogOutIcon,
  MapPin,
  Search,
  Shield,
  SunMoon,
  Users,
} from "lucide-react"
import { useTheme } from "next-themes"

import { LogoIcon } from "@/components/logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import type React from "react"

type NavItem = {
  title: string
  url: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  items?: {
    title: string
    url: string
    icon?: React.ComponentType<{ className?: string }>
  }[]
}

const searchItems = [
  {
    title: "Overview",
    href: "#summary",
    description: "Open the dashboard overview",
  },
  {
    title: "Status",
    href: "#status",
    description: "Review active workload and team status",
  },
  {
    title: "Reports",
    href: "#reports",
    description: "View recent delivery summaries",
  },
  {
    title: "Team",
    href: "#team",
    description: "See activity by team",
  },
]

const navMenuItems: NavItem[] = [
  { title: "Overview", url: "#summary", icon: LayoutDashboard },
  { title: "Tasks", url: "#status", icon: BriefcaseBusiness, badge: "27" },
  { title: "Reports", url: "#reports", icon: ChartColumn },
  { title: "Calendar", url: "#reports", icon: CalendarClock },
  { title: "Team", url: "#team", icon: Users },
  { title: "Clients", url: "#summary", icon: Car },
]

const navAdminItems: NavItem[] = [
  {
    title: "Workspace",
    url: "#summary",
    icon: Shield,
    items: [
      { title: "Projects", url: "#summary", icon: Building2 },
      { title: "Workspaces", url: "#team", icon: MapPin },
      { title: "Milestones", url: "#status", icon: CalendarX },
      { title: "Sprints", url: "#reports", icon: Clock3 },
      { title: "Members", url: "#team", icon: Users },
    ],
  },
  { title: "Integrations", url: "#reports", icon: AppWindow },
  { title: "Automation", url: "#status", icon: ListChecks },
]

const mockUser = {
  userName: "Maya Chen",
  email: "maya.chen@northstar.studio",
  role: "Operations Lead",
}

function formatBreadcrumbLabel(label: string) {
  const normalized = String(label || "")
    .replaceAll("-", " ")
    .trim()
  if (!normalized) return ""

  if (normalized.toLowerCase() === "dasshboard") {
    return "Dashboard"
  }

  return normalized
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function generateBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean)

  return segments.map((segment, index) => ({
    label: segment,
    href:
      index === segments.length - 1
        ? null
        : `/${segments.slice(0, index + 1).join("/")}`,
  }))
}

function getInitials(name?: string | null) {
  if (!name) return "U"
  return name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function NavRow({
  icon: Icon,
  title,
  badge,
  showChevron,
  scope = "menu-button",
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  badge?: string
  showChevron?: boolean
  scope?: "menu-button" | "menu-sub-button"
}) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <span
        className={cn(
          "inline-flex size-4 shrink-0 items-center justify-center text-sidebar-foreground [&_svg]:size-4",
          scope === "menu-sub-button" && "text-sidebar-primary"
        )}
      >
        <Icon />
      </span>
      <span className="min-w-0 flex-1 truncate text-left text-sm leading-none">
        {title}
      </span>
      {badge ? (
        <span className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-md bg-sidebar-accent px-1 text-[10px] font-semibold text-sidebar-foreground tabular-nums">
          {badge}
        </span>
      ) : null}
      {showChevron ? (
        <span className="inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-4">
          <ChevronRight />
        </span>
      ) : null}
    </div>
  )
}

function TeamSwitcher() {
  return (
    <div className="flex w-full items-center gap-2 overflow-hidden rounded-lg p-2">
      <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-sidebar-primary/10 p-1.5 text-sidebar-primary">
        <LogoIcon className="size-6" />
      </div>
      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-semibold">Northstar Ops</span>
        <span className="truncate text-xs text-muted-foreground">
          Delivery workspace
        </span>
      </div>
    </div>
  )
}

function NavMain({ items, label }: { items: NavItem[]; label?: string }) {
  return (
    <SidebarGroup className="p-0">
      {label ? (
        <SidebarGroupLabel className="text-xs font-medium text-muted-foreground group-data-[collapsible=icon]/sidebar-wrapper:hidden">
          {label}
        </SidebarGroupLabel>
      ) : null}
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {items.map((item) => {
            const hasSubItems = Boolean(item.items?.length)
            const isItemActive = item.url === "#summary"

            if (!hasSubItems) {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={isItemActive}
                    asChild
                  >
                    <a
                      href={item.url}
                      className={cn(
                        "relative flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200 ease-out",
                        isItemActive
                          ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm ring-1 ring-sidebar-primary/40"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                      )}
                    >
                      <NavRow
                        icon={item.icon}
                        title={item.title}
                        badge={item.badge}
                      />
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            }

            return (
              <Collapsible
                key={item.title}
                defaultOpen={true}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={true}
                      asChild
                    >
                      <button
                        type="button"
                        className="relative flex h-9 w-full cursor-pointer items-center rounded-lg px-3 text-sm font-medium transition-all duration-200 ease-out"
                      >
                        <NavRow
                          icon={item.icon}
                          title={item.title}
                          showChevron
                        />
                      </button>
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub className="mt-1 px-2">
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={false}>
                            <a
                              href={subItem.url}
                              className="relative flex h-9 w-full items-center rounded-sm px-3 text-sm font-medium text-sidebar-foreground transition-all duration-200 ease-out hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                            >
                              {subItem.icon ? (
                                <NavRow
                                  icon={subItem.icon}
                                  title={subItem.title}
                                  scope="menu-sub-button"
                                />
                              ) : (
                                <span className="min-w-0 flex-1 truncate text-left text-sm leading-none">
                                  {subItem.title}
                                </span>
                              )}
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const filteredItems = useMemo(() => {
    const value = query.trim().toLowerCase()

    if (!value) return searchItems

    return searchItems.filter((item) => {
      return (
        item.title.toLowerCase().includes(value) ||
        item.description.toLowerCase().includes(value) ||
        item.href.toLowerCase().includes(value)
      )
    })
  }, [query])

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background/80 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground xl:w-auto xl:justify-start xl:gap-2 xl:px-3"
        >
          <Search className="size-4" />
          <span className="hidden text-sm font-medium xl:inline-flex">
            Search
          </span>
          <kbd className="ml-1 hidden rounded-md border border-border/70 bg-background px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground xl:inline-flex">
            Ctrl K
          </kbd>
          <span className="sr-only">Search</span>
        </button>
        <Badge
          variant="secondary"
          className="h-9 rounded-lg px-2.5 text-[11px] font-semibold tracking-wide"
        >
          Web v0.0.1
        </Badge>
      </div>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open)
          if (!open) setQuery("")
        }}
      >
        <DialogContent className="overflow-hidden p-0 shadow-xl sm:max-w-2xl">
          <DialogHeader className="border-b px-4 py-3 text-left">
            <DialogTitle>Search backoffice</DialogTitle>
            <DialogDescription>
              Press Ctrl + K to open this panel.
            </DialogDescription>
          </DialogHeader>
          <div className="border-b px-4 py-3">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search dashboard, reports, team..."
              autoFocus
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-[320px] overflow-y-auto p-2">
            {filteredItems.length > 0 ? (
              <div className="grid gap-1">
                {filteredItems.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex h-auto justify-start gap-3 rounded-xl px-3 py-3 text-left hover:bg-accent"
                  >
                    <div className="grid min-w-0 gap-0.5">
                      <span className="truncate text-sm font-medium">
                        {item.title}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-3 py-8 text-sm text-muted-foreground">
                No matches found.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function HeaderNotifications() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="relative inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-primary" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 rounded-2xl">
        <DropdownMenuLabel className="px-3 py-2 text-sm font-semibold text-foreground">
          Notifications
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="items-start gap-3 py-3">
          <div className="mt-1 size-2 rounded-full bg-primary" />
          <div className="grid min-w-0 gap-0.5">
            <span className="truncate text-sm font-medium">
              Priority task escalated
            </span>
            <span className="truncate text-xs text-muted-foreground">
              A launch blocker needs review from operations.
            </span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem className="items-start gap-3 py-3">
          <div className="mt-1 size-2 rounded-full bg-emerald-500" />
          <div className="grid min-w-0 gap-0.5">
            <span className="truncate text-sm font-medium">
              Weekly report published
            </span>
            <span className="truncate text-xs text-muted-foreground">
              The delivery summary has been shared with stakeholders.
            </span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="justify-center py-2 text-sm text-muted-foreground">
          Mark all as read
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-9 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunMoon className="size-4" />
    </Button>
  )
}

function HeaderNavUser() {
  const [loggedOut, setLoggedOut] = useState(false)
  const displayUser = loggedOut
    ? {
        name: "User",
        email: "",
        role: "Guest",
      }
    : {
        name: mockUser.userName,
        email: mockUser.email,
        role: mockUser.role,
      }

  return (
    <div className="shrink-0">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="h-9 w-9 justify-center rounded-lg px-0 text-foreground data-[state=open]:bg-muted xl:flex xl:w-auto xl:items-center xl:gap-2 xl:px-2"
            aria-label="Open user menu"
          >
            <Avatar className="h-7 w-7 rounded-md">
              <AvatarFallback className="rounded-md">
                {getInitials(displayUser.name)}
              </AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 flex-col items-start text-sm leading-tight xl:flex">
              <span className="truncate font-medium">{displayUser.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {displayUser.role}
              </span>
            </div>
            <ChevronsUpDownIcon className="hidden size-4 opacity-50 xl:ml-auto xl:inline-flex" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-56 rounded-lg"
          align="end"
          sideOffset={8}
        >
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg">
                  {getInitials(displayUser.name)}
                </AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{displayUser.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {displayUser.role}
                </span>
                {displayUser.email ? (
                  <span className="truncate text-xs text-muted-foreground">
                    {displayUser.email}
                  </span>
                ) : null}
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setLoggedOut(true)}
            className="text-destructive focus:text-destructive"
          >
            <LogOutIcon className="mr-2 size-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function BackofficeHeader({ pathname }: { pathname: string }) {
  const breadcrumbs = generateBreadcrumbs(pathname)

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/95 text-foreground backdrop-blur transition-[left,width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 supports-[backdrop-filter]:bg-background/85 md:left-(--sidebar-width) group-has-data-[collapsible=icon]/sidebar-wrapper:md:left-(--sidebar-width-icon)">
      <div className="flex min-w-0 flex-1 items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1
              const label = formatBreadcrumbLabel(item.label)

              return (
                <BreadcrumbItem key={`${item.label}-${index}`}>
                  {isLast || !item.href ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink href={item.href}>{label}</BreadcrumbLink>
                  )}
                  {!isLast ? <BreadcrumbSeparator /> : null}
                </BreadcrumbItem>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="ml-auto flex items-center gap-1.5 px-4">
        <HeaderSearch />
        <ThemeToggle />
        <HeaderNotifications />
        <HeaderNavUser />
      </div>
    </header>
  )
}

function BackofficeSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border bg-background text-foreground shadow-sm [--sidebar-accent-foreground:var(--foreground)] [--sidebar-accent:var(--accent)] [--sidebar-border:var(--border)] [--sidebar-foreground:var(--foreground)] [--sidebar-primary-foreground:var(--primary-foreground)] [--sidebar-primary:var(--primary)] [--sidebar:var(--background)] md:shadow-none"
    >
      <SidebarHeader className="h-16 border-b border-border bg-background px-3 group-data-[collapsible=icon]:!h-12 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent className="space-y-4 px-3 py-2 group-data-[collapsible=icon]:px-2">
        <NavMain items={navMenuItems} />
        <NavMain label="Admin" items={navAdminItems} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-svh w-full bg-muted/40">
      <div className="mx-auto flex min-h-svh w-full overflow-hidden rounded-none border border-border bg-background shadow-sm xl:max-w-[1600px] xl:rounded-3xl">
        <SidebarProvider defaultOpen>
          <BackofficeSidebar />
          <SidebarInset>
            <BackofficeHeader pathname={pathname} />
            <div className="flex min-w-0 flex-1 flex-col bg-sidebar">
              {children}
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}
