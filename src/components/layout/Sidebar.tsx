import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  Building2,
  CheckSquare,
  ChevronDown,
  Database,
  FileText,
  FolderOpen,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Shield,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const navSections = [
  {
    title: 'CRM',
    items: [
      { icon: Users, label: 'Investor Contacts', path: '/contacts' },
      { icon: Building2, label: 'Investor Firms', path: '/firms' },
      { icon: GitBranch, label: 'Deal Pipeline', path: '/pipeline' },
      { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    ],
  },
  {
    title: 'Marketing',
    items: [
      { icon: Mail, label: 'Campaigns', path: '/campaigns' },
      { icon: FileText, label: 'Templates', path: '/templates' },
    ],
  },
  {
    title: 'Investor Portal',
    items: [
      { icon: LayoutDashboard, label: 'Overview', path: '/' },
      { icon: TrendingUp, label: 'Funds', path: '/funds' },
      { icon: FolderOpen, label: 'Data Room', path: '/data-room' },
    ],
  },
  {
    title: 'Admin',
    items: [
      { icon: BarChart3, label: 'Analytics', path: '/analytics' },
      { icon: Database, label: 'Data Management', path: '/data-management' },
      { icon: Shield, label: '用户管理', path: '/user-management' },
      { icon: Settings, label: 'Settings', path: '/settings' },
    ],
  },
];

export function Sidebar() {
  const { user, userRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // 根据角色过滤菜单
  const isAdmin = userRole === 'admin';
  const visibleSections = navSections.filter((section) => {
    // Admin 区域只有 admin 用户可以看到
    if (section.title === 'Admin') {
      return isAdmin;
    }
    return true;
  });

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('已退出登录');
      navigate('/login');
    } catch {
      toast.error('退出登录失败');
    }
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  // 获取用户邮箱的前缀
  const userEmailPrefix = user?.email?.split('@')[0] || '用户';
  const userInitial = userEmailPrefix.charAt(0).toUpperCase();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary shadow-glow">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-bold text-foreground">VentureFlow</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {visibleSections.map((section) => (
            <div key={section.title} className="mb-6">
              <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                      'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    )}
                    activeClassName="bg-sidebar-accent text-primary shadow-sm"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User Profile & Sign Out */}
        <div className="border-t border-sidebar-border px-3 py-4">
          {/* User Info */}
          {user && (
            <div className="mb-3">
              <div
                className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 px-3 py-2.5 cursor-pointer hover:bg-sidebar-accent transition-all"
                onClick={toggleUserMenu}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                  {userInitial}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{userEmailPrefix}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <ChevronDown
                  className={cn('h-4 w-4 text-muted-foreground transition-transform', showUserMenu && 'rotate-180')}
                />
              </div>

              {/* User Menu Dropdown */}
              {showUserMenu && (
                <div className="mt-2 rounded-lg border border-sidebar-border bg-sidebar-accent/50 py-1">
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                  >
                    <LogOut className="h-4 w-4" />
                    退出登录
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Fallback Sign Out (if no user) */}
          {!user && (
            <button
              onClick={() => navigate('/login')}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
