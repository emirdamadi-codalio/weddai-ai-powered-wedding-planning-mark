
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuToggle, Input, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Switch, Tooltip, Chip } from "@heroui/react";
import { 
  HomeIcon,
  CalendarIcon,
  MapIcon,
  ChatBubbleLeftIcon,
  UserIcon,
  Cog6ToothIcon,
  BellIcon,
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [isDark, setIsDark] = useState(true);
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState(["Welcome to WeddAI!", "Your profile is 80% complete."]); // stub

  useEffect(() => {
  let stored = null;
  if (typeof window !== "undefined" && window.localStorage) {
    stored = window.localStorage.getItem("theme");
  }
  if (stored === "light") {
  setIsDark(false);
  document.documentElement.setAttribute("data-theme", "light");
  } else {
  setIsDark(true);
  document.documentElement.removeAttribute("data-theme");
  }
  }, []);

  const handleThemeToggle = (val) => {
  setIsDark(val);
  if (val) {
  document.documentElement.removeAttribute("data-theme");
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem("theme", "dark");
  }
  } else {
  document.documentElement.setAttribute("data-theme", "light");
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem("theme", "light");
  }
  }
  };
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:flex-col md:w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-4 gap-4 sticky top-0 h-screen">
    <div className="flex items-center gap-2 px-2 py-3 rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)] shadow-primary">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <CalendarIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <span className="text-[var(--color-text)] font-semibold text-base">WeddAI: AI-Powered Wedding Planning Marketplace</span>
    </div>
    <nav className="flex-1 overflow-y-auto">
    <ul className="flex flex-col gap-1">
    <li>
    <NavLink to="/" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Home</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/dashboard" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <CalendarIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Dashboard</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/marketplace" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <MapIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Marketplace</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/ai-bot" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">AI Bot</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/messages" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Messages</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/profile" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <UserIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Profile</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/admin" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">Admin</span>
    </NavLink>
    </li>
    </ul>
    </nav>
    <div className="mt-auto p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-[var(--color-text)] text-xs">Tip: Use the AI Bot to plan faster.</p>
    <div className="mt-2 flex items-center gap-2">
    <Chip size="sm" className="bg-[var(--color-primary)]/15 text-[var(--color-primary)] rounded-xl">AI</Chip>
    <Chip size="sm" className="bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] rounded-xl">Marketplace</Chip>
    </div>
    </div>
    </aside>

    {/* Content wrapper */}
    <div className="flex-1 flex flex-col min-w-0 md:ml-64">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <span className="text-[var(--color-text)] font-semibold text-base">WeddAI</span>
    </NavbarBrand>
    </NavbarContent>
    <NavbarContent className="hidden md:flex gap-3" justify="center">
    <Input
    aria-label="Search"
    value={search}
    onValueChange={setSearch}
    placeholder="Search vendors, tasks, guests..."
    classNames={{
    base: "w-[420px]",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-subtle",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>
    <NavbarContent justify="end" className="gap-2 pr-2">
    <Switch
    size="sm"
    isSelected={isDark}
    onValueChange={handleThemeToggle}
    thumbIcon={({ isSelected, className }) => (
    isSelected ? <SunIcon className={className + ' text-[var(--color-text)]'} /> : <MoonIcon className={className + ' text-[var(--color-text)]'} />
    )}
    classNames={{
    base: "px-0",
    }}
    />
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <div className="relative">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    <Badge content={notifications.length} color="danger" className="absolute -top-2 -right-2" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    {notifications.length === 0 ? (
    <DropdownItem key="empty" className="text-subtle">No new notifications</DropdownItem>
    ) : notifications.map((n, idx) => (
    <DropdownItem key={idx} className="text-[var(--color-text)]">{n}</DropdownItem>
    ))}
    </DropdownMenu>
    </Dropdown>
    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="WA" className="w-7 h-7 text-[var(--color-text)]" />
    <span className="hidden md:inline text-[var(--color-text)] text-sm">You</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-accent)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>
    <NavbarMenu className="bg-[var(--color-background)]/80 backdrop-blur-md border-t border-[var(--color-border)] md:hidden">
    <NavbarItem>
    <NavLink to="/" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Home</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/dashboard" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Dashboard</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/marketplace" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Marketplace</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/ai-bot" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">AI Bot</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/messages" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Messages</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/profile" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Profile</NavLink>
    </NavbarItem>
    <NavbarItem>
    <NavLink to="/admin" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Admin</NavLink>
    </NavbarItem>
    </NavbarMenu>
    </Navbar>

    {/* Main content */}
    <main className="flex-1 p-4 md:p-6">
    {children}
    </main>
    </div>
    </div>
        );
        }
