-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 创建翻译历史表
CREATE TABLE IF NOT EXISTS translation_history (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  source_text text NOT NULL,
  translated_text text NOT NULL,
  source_lang text NOT NULL,
  target_lang text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_translation_history_user_id ON translation_history(user_id);
CREATE INDEX IF NOT EXISTS idx_translation_history_created_at ON translation_history(created_at DESC);

-- 启用 Row Level Security
ALTER TABLE translation_history ENABLE ROW LEVEL SECURITY;

-- RLS 策略：用户只能操作自己的记录
CREATE POLICY "Users can view their own history" ON translation_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own history" ON translation_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own history" ON translation_history
  FOR DELETE USING (auth.uid() = user_id);