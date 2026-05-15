import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
import { Contact as ContactType, useContacts, useDeleteContact } from '@/hooks/useContacts';
import { cn } from '@/lib/utils';
import { Edit, Loader2, Mail, MoreHorizontal, Phone, Trash2 } from 'lucide-react';

const statusStyles = {
  active: 'bg-success/10 text-success border-success/20',
  prospect: 'bg-warning/10 text-warning border-warning/20',
  inactive: 'bg-muted text-muted-foreground border-border',
};

interface ContactsTableProps {
  onEditContact?: (contact: ContactType) => void;
}

export function ContactsTable({ onEditContact }: ContactsTableProps) {
  const { data: contacts, isLoading, error } = useContacts();
  const deleteContact = useDeleteContact();
  const { user, userRole } = useAuth();

  // 权限判断
  const canDelete = userRole === 'admin';
  const canEditContact = (contact: ContactType) => {
    return userRole === 'admin' || userRole === 'user' || contact.user_id === user?.id;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`确定要删除联系人 "${name}" 吗？`)) {
      deleteContact.mutate(id);
    }
  };

  const handleEmailClick = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-card shadow-card p-8 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">加载中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-8 text-center">
        <p className="text-destructive">加载失败，请稍后重试</p>
      </div>
    );
  }

  if (!contacts || contacts.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card shadow-card p-8 text-center">
        <p className="text-muted-foreground">暂无联系人数据</p>
        <p className="mt-2 text-sm text-muted-foreground">点击右上角的 "Add Contact" 添加第一个联系人</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-muted-foreground font-medium">Contact</TableHead>
            <TableHead className="text-muted-foreground font-medium">Company</TableHead>
            <TableHead className="text-muted-foreground font-medium">Status</TableHead>
            <TableHead className="text-muted-foreground font-medium">Last Contact</TableHead>
            <TableHead className="text-muted-foreground font-medium text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contacts.map((contact, index) => (
            <TableRow
              key={contact.id}
              className="border-border hover:bg-muted/50 animate-slide-up cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-border">
                    <AvatarImage src={undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                      {getInitials(contact.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{contact.name}</p>
                    <p className="text-sm text-muted-foreground">{contact.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium text-foreground">{contact.company}</p>
                  <p className="text-sm text-muted-foreground">{contact.role}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={cn('capitalize', statusStyles[contact.status])}>
                  {contact.status}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {contact.last_contact_date ? new Date(contact.last_contact_date).toLocaleDateString('zh-CN') : '未联系'}
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEmailClick(contact.email);
                    }}
                  >
                    <Mail className="h-4 w-4" />
                  </Button>
                  {contact.phone && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = `tel:${contact.phone}`;
                      }}
                    >
                      <Phone className="h-4 w-4" />
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {canEditContact(contact) && (
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditContact?.(contact);
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          编辑
                        </DropdownMenuItem>
                      )}
                      {canDelete && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(contact.id, contact.name);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            删除
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
