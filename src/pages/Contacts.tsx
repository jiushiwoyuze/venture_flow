import { ContactsTable } from '@/components/contacts/ContactsTable';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { Contact as ContactType, useCreateContact, useUpdateContact } from '@/hooks/useContacts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Download, Filter, Loader2, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(1, '姓名不能为空'),
  email: z.string().email('请输入有效的邮箱地址'),
  company: z.string().min(1, '公司名称不能为空'),
  role: z.string().min(1, '职位不能为空'),
  status: z.enum(['active', 'prospect', 'inactive']),
  phone: z.string().optional(),
  linkedin_url: z.string().url().optional().or(z.literal('')),
  notes: z.string().optional(),
  last_contact_date: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const Contacts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactType | null>(null);

  const { userRole } = useAuth();
  const createContact = useCreateContact();
  const updateContact = useUpdateContact();

  // 权限判断
  const isAdmin = userRole === 'admin';
  const canExport = isAdmin; // 只有 admin 可以导出

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      role: '',
      status: 'prospect',
      phone: '',
      linkedin_url: '',
      notes: '',
      last_contact_date: '',
    },
  });

  const handleAddContact = (data: ContactFormValues) => {
    createContact.mutate(
      {
        name: data.name,
        email: data.email,
        company: data.company,
        role: data.role,
        status: data.status,
        phone: data.phone || undefined,
        linkedin_url: data.linkedin_url || undefined,
        notes: data.notes || undefined,
        last_contact_date: data.last_contact_date || undefined,
      },
      {
        onSuccess: () => {
          setIsAddDialogOpen(false);
          form.reset();
        },
      },
    );
  };

  const handleUpdateContact = (data: ContactFormValues) => {
    if (editingContact) {
      updateContact.mutate(
        {
          id: editingContact.id,
          name: data.name,
          email: data.email,
          company: data.company,
          role: data.role,
          status: data.status,
          phone: data.phone || undefined,
          linkedin_url: data.linkedin_url || undefined,
          notes: data.notes || undefined,
          last_contact_date: data.last_contact_date || undefined,
        },
        {
          onSuccess: () => {
            setEditingContact(null);
            form.reset();
          },
        },
      );
    }
  };

  const openEditDialog = (contact: ContactType) => {
    setEditingContact(contact);
    form.setValue('name', contact.name);
    form.setValue('email', contact.email);
    form.setValue('company', contact.company);
    form.setValue('role', contact.role);
    form.setValue('status', contact.status);
    form.setValue('phone', contact.phone || '');
    form.setValue('linkedin_url', contact.linkedin_url || '');
    form.setValue('notes', contact.notes || '');
    form.setValue('last_contact_date', contact.last_contact_date ? contact.last_contact_date.split('T')[0] : '');
  };

  const closeDialog = () => {
    setIsAddDialogOpen(false);
    setEditingContact(null);
    form.reset();
  };

  const isSubmitting = createContact.isPending || updateContact.isPending;

  return (
    <MainLayout>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search contacts..."
              className="w-64 bg-card pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="prospect">Prospect</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" className="border-border">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          {canExport && (
            <Button variant="outline" className="border-border">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          )}
          <Button
            className="gradient-primary text-primary-foreground shadow-glow"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </div>
      </div>

      {/* Contacts Table */}
      <ContactsTable onEditContact={openEditDialog} />

      {/* Add/Edit Contact Dialog */}
      <Dialog open={isAddDialogOpen || !!editingContact} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingContact ? '编辑联系人' : '新建联系人'}</DialogTitle>
            <DialogDescription>{editingContact ? '更新联系人信息' : '添加新的投资人联系人到数据库'}</DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(editingContact ? handleUpdateContact : handleAddContact)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">姓名</Label>
                  <Input id="name" {...form.register('name')} placeholder="John Doe" />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <Input id="email" type="email" {...form.register('email')} placeholder="john@example.com" />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">公司</Label>
                  <Input id="company" {...form.register('company')} placeholder="Sequoia Capital" />
                  {form.formState.errors.company && (
                    <p className="text-sm text-destructive">{form.formState.errors.company.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">职位</Label>
                  <Input id="role" {...form.register('role')} placeholder="Partner" />
                  {form.formState.errors.role && (
                    <p className="text-sm text-destructive">{form.formState.errors.role.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">状态</Label>
                <Select
                  value={form.watch('status')}
                  onValueChange={(value) => form.setValue('status', value as 'active' | 'prospect' | 'inactive')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active (活跃)</SelectItem>
                    <SelectItem value="prospect">Prospect (潜在)</SelectItem>
                    <SelectItem value="inactive">Inactive (未活跃)</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.status && (
                  <p className="text-sm text-destructive">{form.formState.errors.status.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">电话</Label>
                  <Input id="phone" {...form.register('phone')} placeholder="+1 234 567 8900" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_contact_date">最后联系日期</Label>
                  <Input id="last_contact_date" type="date" {...form.register('last_contact_date')} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin_url">LinkedIn URL</Label>
                <Input
                  id="linkedin_url"
                  type="url"
                  {...form.register('linkedin_url')}
                  placeholder="https://linkedin.com/in/johndoe"
                />
                {form.formState.errors.linkedin_url && (
                  <p className="text-sm text-destructive">{form.formState.errors.linkedin_url.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">备注</Label>
                <Textarea id="notes" {...form.register('notes')} placeholder="添加备注信息..." className="min-h-20" />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                取消
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    保存中...
                  </>
                ) : (
                  '保存'
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Contacts;
