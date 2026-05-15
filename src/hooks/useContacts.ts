import { supabase } from '@/integrations/supabase/client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export interface Contact {
  id: string;
  user_id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  status: 'active' | 'prospect' | 'inactive';
  phone?: string;
  linkedin_url?: string;
  notes?: string;
  last_contact_date?: string;
  created_at: string;
  updated_at: string;
}

export interface ContactWithRelations extends Contact {
  // 未来可以扩展关联数据
}

// 获取所有 Contacts
export function useContacts() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const { data, error } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });

      if (error) {
        toast.error('获取联系人失败');
        throw error;
      }

      return data as Contact[];
    },
  });
}

// 获取单个 Contact
export function useContact(id: string) {
  return useQuery({
    queryKey: ['contacts', id],
    queryFn: async () => {
      const { data, error } = await supabase.from('contacts').select('*').eq('id', id).single();

      if (error) {
        toast.error('获取联系人详情失败');
        throw error;
      }

      return data as Contact;
    },
    enabled: !!id,
  });
}

// 创建 Contact
export function useCreateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (contact: {
      name: string;
      email: string;
      company: string;
      role: string;
      status?: 'active' | 'prospect' | 'inactive';
      phone?: string;
      linkedin_url?: string;
      notes?: string;
      last_contact_date?: string;
    }) => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        throw new Error('未登录');
      }

      const { data, error } = await supabase
        .from('contacts')
        .insert({
          ...contact,
          user_id: userData.user.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data as Contact;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('联系人创建成功');
    },
    onError: (error) => {
      toast.error(`创建失败：${error instanceof Error ? error.message : '未知错误'}`);
    },
  });
}

// 更新 Contact
export function useUpdateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: {
      id: string;
      name?: string;
      email?: string;
      company?: string;
      role?: string;
      status?: 'active' | 'prospect' | 'inactive';
      phone?: string;
      linkedin_url?: string;
      notes?: string;
      last_contact_date?: string;
    }) => {
      const { data, error } = await supabase.from('contacts').update(updates).eq('id', id).select().single();

      if (error) throw error;
      return data as Contact;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('联系人更新成功');
    },
    onError: (error) => {
      toast.error(`更新失败：${error instanceof Error ? error.message : '未知错误'}`);
    },
  });
}

// 删除 Contact
export function useDeleteContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('contacts').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('联系人删除成功');
    },
    onError: (error) => {
      toast.error(`删除失败：${error instanceof Error ? error.message : '未知错误'}`);
    },
  });
}

// 批量删除 Contacts
export function useBulkDeleteContacts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('contacts').delete().in('id', ids);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('批量删除成功');
    },
    onError: (error) => {
      toast.error(`批量删除失败：${error instanceof Error ? error.message : '未知错误'}`);
    },
  });
}
