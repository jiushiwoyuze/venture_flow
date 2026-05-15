-- 创建 contacts 表
-- 用于存储投资人联系人信息

CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'prospect' CHECK (status IN ('active', 'prospect', 'inactive')),
  phone TEXT,
  linkedin_url TEXT,
  notes TEXT,
  last_contact_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS contacts_user_id_idx ON contacts(user_id);
CREATE INDEX IF NOT EXISTS contacts_status_idx ON contacts(status);
CREATE INDEX IF NOT EXISTS contacts_company_idx ON contacts(company);
CREATE INDEX IF NOT EXISTS contacts_email_idx ON contacts(email);
CREATE INDEX IF NOT EXISTS contacts_created_at_idx ON contacts(created_at DESC);

-- 创建 updated_at 触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 启用 Row Level Security (RLS)
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- 创建 RLS 策略：用户只能访问自己的联系人
CREATE POLICY "Users can view own contacts"
  ON contacts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own contacts"
  ON contacts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own contacts"
  ON contacts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own contacts"
  ON contacts FOR DELETE
  USING (auth.uid() = user_id);

-- 添加表注释
COMMENT ON TABLE contacts IS '投资人联系人信息表';
COMMENT ON COLUMN contacts.id IS '联系人唯一标识';
COMMENT ON COLUMN contacts.user_id IS '所属用户 ID';
COMMENT ON COLUMN contacts.name IS '联系人姓名';
COMMENT ON COLUMN contacts.email IS '联系人邮箱';
COMMENT ON COLUMN contacts.company IS '所在公司';
COMMENT ON COLUMN contacts.role IS '职位';
COMMENT ON COLUMN contacts.status IS '状态：active-活跃，prospect-潜在，inactive-未活跃';
COMMENT ON COLUMN contacts.phone IS '联系电话';
COMMENT ON COLUMN contacts.linkedin_url IS 'LinkedIn 个人主页 URL';
COMMENT ON COLUMN contacts.notes IS '备注信息';
COMMENT ON COLUMN contacts.last_contact_date IS '最后联系日期';
