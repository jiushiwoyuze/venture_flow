-- =====================================================
-- 管理员用户 RPC 函数
-- 用于用户管理列表，显示完整的用户信息
-- 只有 admin 角色可以调用
-- =====================================================

-- 创建 get_admin_users RPC 函数
-- 只有 admin 角色可以调用，返回所有用户信息
CREATE OR REPLACE FUNCTION get_admin_users()
RETURNS TABLE(
  id uuid,
  user_id uuid,
  role varchar,
  email varchar,
  username text,
  full_name text,
  avatar_url text,
  role_created_at timestamptz,
  role_updated_at timestamptz,
  user_created_at timestamptz,
  last_sign_in_at timestamptz,
  phone varchar
) AS $$
BEGIN
  -- 权限检查：只有 admin 可以调用
  IF NOT is_admin() THEN
    RAISE EXCEPTION '权限不足：只有管理员可以访问用户列表';
  END IF;
  
  -- 返回用户列表
  RETURN QUERY
  SELECT
    ur.id,
    ur.user_id,
    ur.role::varchar,
    au.email::varchar,
    (au.raw_user_meta_data->>'username')::text,
    (au.raw_user_meta_data->>'full_name')::text,
    (au.raw_user_meta_data->>'avatar_url')::text,
    ur.created_at,
    ur.updated_at,
    au.created_at,
    au.last_sign_in_at,
    au.phone::varchar
  FROM user_roles ur
  JOIN auth.users au ON ur.user_id = au.id
  ORDER BY au.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 添加注释
COMMENT ON FUNCTION get_admin_users() IS '管理员用户列表 - 只有 admin 可以调用';
