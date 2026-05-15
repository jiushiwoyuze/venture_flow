import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Shield, UserPlus, UserX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type UserRoleRow = {
  id: string;
  user_id: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
  email?: string;
};

export default function Settings() {
  const { user, userRole } = useAuth();
  const [users, setUsers] = useState<UserRoleRow[]>([]);
  const [loading, setLoading] = useState(true);

  // 只有 admin 可以管理用户角色
  const isAdmin = userRole === 'admin';

  // 获取用户列表
  const fetchUsers = async () => {
    try {
      // 获取所有用户角色
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('*')
        .order('created_at', { ascending: false });

      if (rolesError) throw rolesError;

      // 获取所有用户信息
      const { data: usersData, error: usersError } = await supabase.auth.admin.listUsers();

      if (usersError) throw usersError;

      // 合并数据
      const mergedUsers =
        rolesData?.map((role) => {
          const authUser = usersData?.users?.find((u: { id: string }) => u.id === role.user_id);
          return {
            ...role,
            email: authUser?.email || '未知',
          };
        }) || [];

      setUsers(mergedUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('获取用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  // 更新用户角色
  const updateUserRole = async (userId: string, newRole: 'admin' | 'user') => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole, updated_at: new Date().toISOString() })
        .eq('user_id', userId);

      if (error) throw error;

      toast.success('用户角色已更新');
      fetchUsers();
    } catch (error) {
      console.error('Error updating user role:', error);
      toast.error('更新用户角色失败');
    }
  };

  // 获取角色徽章颜色
  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin':
        return 'destructive';
      case 'user':
      default:
        return 'default';
    }
  };

  // 获取角色中文名称
  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin':
        return '管理员';
      case 'user':
      default:
        return '普通用户';
    }
  };

  if (!isAdmin) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle>权限不足</CardTitle>
            <CardDescription>只有管理员可以访问用户管理功能</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">用户管理</h1>
          <p className="text-muted-foreground mt-1">管理系统用户及其角色权限</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          邀请用户
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            用户列表
          </CardTitle>
          <CardDescription>管理团队成员的角色和权限</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex h-40 items-center justify-center">
              <p className="text-muted-foreground">加载中...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="flex h-40 items-center justify-center">
              <p className="text-muted-foreground">暂无用户数据</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>邮箱</TableHead>
                  <TableHead>角色</TableHead>
                  <TableHead>加入时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((userRow) => (
                  <TableRow key={userRow.id}>
                    <TableCell className="font-medium">{userRow.email || '未知'}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(userRow.role)}>{getRoleName(userRow.role)}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(userRow.created_at).toLocaleDateString('zh-CN')}
                    </TableCell>
                    <TableCell className="text-right">
                      <Select
                        defaultValue={userRow.role}
                        onValueChange={(value: 'admin' | 'user') => updateUserRole(userRow.user_id, value)}
                      >
                        <SelectTrigger className="w-[120px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">管理员</SelectItem>
                          <SelectItem value="user">普通用户</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserX className="h-5 w-5" />
            角色权限说明
          </CardTitle>
          <CardDescription>不同角色的权限范围</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">管理员 (Admin)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="list-disc pl-4 space-y-1">
                  <li>查看所有数据</li>
                  <li>创建/编辑/删除所有联系人</li>
                  <li>创建/编辑/删除所有任务</li>
                  <li>分配任务给他人</li>
                  <li>发送营销邮件</li>
                  <li>管理用户角色</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">普通用户 (User)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="list-disc pl-4 space-y-1">
                  <li>查看所有数据</li>
                  <li>创建联系人</li>
                  <li>编辑所有联系人</li>
                  <li>创建/编辑自己的任务</li>
                  <li>不能删除数据</li>
                  <li>不能分配任务</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
