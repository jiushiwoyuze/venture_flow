-- =====================================================
-- 用户角色管理系统
-- 角色定义：admin, user
-- =====================================================

-- 设置 search_path 确保 auth schema 能找到 public schema 的函数
ALTER DATABASE postgres SET search_path = public, extensions;

-- 1. 创建用户角色表
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_user_id UNIQUE (user_id)
);

-- 2. 创建索引
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON user_roles(role);

-- 3. 创建获取用户角色的函数（使用默认 SECURITY INVOKER）
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS TEXT AS $$
DECLARE
  user_role TEXT;
BEGIN
  SELECT role INTO user_role FROM user_roles WHERE user_id = auth.uid();
  RETURN COALESCE(user_role, 'user');
END;
$$ LANGUAGE plpgsql;

-- 4. 创建检查 admin 的函数（使用默认 SECURITY INVOKER）
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN get_user_role() = 'admin';
END;
$$ LANGUAGE plpgsql;

-- 5. 创建检查 user 或 admin 的函数（可以编辑他人数据）（使用默认 SECURITY INVOKER）
CREATE OR REPLACE FUNCTION can_edit_others()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN get_user_role() IN ('admin', 'user');
END;
$$ LANGUAGE plpgsql;

-- 6. 启用 user_roles 表的 RLS
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- 7. user_roles 表权限策略
-- 查看：用户可以查看自己的角色，admin 可以查看所有角色
CREATE POLICY "view_roles" ON user_roles
  FOR SELECT
  TO authenticated
  USING (
    is_admin() OR           -- admin 能看所有
    user_id = auth.uid()    -- 普通用户能看自己的
  );

-- 管理：只有 admin 可以创建、编辑、删除用户角色
CREATE POLICY "admin_manage_roles" ON user_roles
  FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- =====================================================
-- contacts 表 RLS 策略
-- =====================================================

-- 确保 contacts 表启用 RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- 查看权限：所有登录用户都可以查看所有联系人
CREATE POLICY "view_all_contacts" ON contacts
  FOR SELECT
  TO authenticated
  USING (true);

-- 创建权限：所有登录用户都可以创建
CREATE POLICY "insert_all_contacts" ON contacts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- 编辑权限：admin 和 user 可以编辑任何人的
CREATE POLICY "update_contacts" ON contacts
  FOR UPDATE
  TO authenticated
  USING (
    can_edit_others() OR
    user_id = auth.uid()
  );

-- 删除权限：只有 admin 可以删除
CREATE POLICY "delete_contacts" ON contacts
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- 自动为新用户创建默认角色（user）
-- =====================================================

-- 创建触发器函数（显式指定 public schema）
CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 创建触发器
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_role();

-- =====================================================
-- 初始化：给当前第一个用户 admin 角色
-- 执行后请手动替换下面的 user_id
-- =====================================================
-- 示例：将第一个注册的用户设置为 admin
-- UPDATE user_roles SET role = 'admin' 
-- WHERE user_id = (SELECT id FROM auth.users ORDER BY created_at ASC LIMIT 1);
