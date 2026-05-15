# Supabase 配置指南

## 项目信息

- **Project ID**: `yafefitiyrbqyvedqita`
- **Project URL**: `https://yafefitiyrbqyvedqita.supabase.co`

## 数据库迁移

### 方法一：通过 Supabase Dashboard（推荐）

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目 `yafefitiyrbqyvedqita`
3. 进入 **SQL Editor** -> **New Query**
4. 复制 `migrations/001_create_contacts_table.sql` 文件的全部内容
5. 粘贴到 SQL 编辑器中
6. 点击 **Run** 执行

### 方法二：使用 Supabase CLI（需要本地链接）

如果你想在本地使用 Supabase CLI，需要先链接项目：

```bash
# 进入 supabase_config 目录
cd supabase_config

# 链接 Supabase 项目（需要输入项目 ID）
npx supabase link --project-ref yafefitiyrbqyvedqita

# 然后运行迁移
npx supabase db push
```

## 环境变量配置

确保你的 `.env` 文件包含以下变量：

```env
VITE_SUPABASE_URL="https://yafefitiyrbqyvedqita.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-key-here"
```

获取 API 密钥：

1. 进入 **Settings** -> **API**
2. 复制 **anon public** 密钥到 `VITE_SUPABASE_PUBLISHABLE_KEY`

## 邮件配置（可选）

### 开发环境

在开发环境中，你可以禁用邮件确认以加快测试：

1. 进入 **Authentication** -> **Providers** -> **Email**
2. 关闭 **Enable email confirmations**

### 生产环境

1. 配置自定义邮件模板
2. 设置正确的 Site URL 和 Redirect URLs
3. 进入 **Authentication** -> **URL Configuration**
   - Site URL: `https://your-domain.com`
   - Redirect URLs: `https://your-domain.com/auth/callback`

## 数据库表结构

### contacts 表

| 字段              | 类型        | 描述                            |
| ----------------- | ----------- | ------------------------------- |
| id                | UUID        | 主键                            |
| user_id           | UUID        | 关联用户 ID                     |
| name              | TEXT        | 联系人姓名                      |
| email             | TEXT        | 邮箱                            |
| company           | TEXT        | 公司                            |
| role              | TEXT        | 职位                            |
| status            | TEXT        | 状态 (active/prospect/inactive) |
| phone             | TEXT        | 电话                            |
| linkedin_url      | TEXT        | LinkedIn URL                    |
| notes             | TEXT        | 备注                            |
| last_contact_date | DATE        | 最后联系日期                    |
| created_at        | TIMESTAMPTZ | 创建时间                        |
| updated_at        | TIMESTAMPTZ | 更新时间                        |

### Row Level Security (RLS)

contacts 表已启用 RLS，每个用户只能访问自己的数据：

- `SELECT`: 用户只能查看自己的联系人
- `INSERT`: 用户只能创建自己的联系人
- `UPDATE`: 用户只能更新自己的联系人
- `DELETE`: 用户只能删除自己的联系人

## 故障排查

### 无法访问 contacts 表

1. 确认 SQL 迁移已成功执行
2. 检查 RLS 策略是否正确配置
3. 确认用户已登录

### 邮件无法发送

1. 检查邮箱地址是否正确
2. 查看垃圾邮件箱
3. 确认 Supabase 邮件功能已启用

### 认证失败

1. 检查环境变量是否正确配置
2. 确认 API 密钥有效
3. 检查浏览器控制台错误信息
