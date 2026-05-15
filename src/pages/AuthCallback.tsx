import { supabase } from '@/integrations/supabase/client';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

export default function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // 获取会话
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) {
          throw sessionError;
        }

        // 检查是否是密码重置流程
        const hash = window.location.hash;
        if (hash.includes('#recover')) {
          // 密码重置，跳转到重置密码页面
          toast.success('验证成功，请设置新密码');
          navigate('/reset-password', { replace: true });
          return;
        }

        if (session) {
          // 邮件确认成功或登录成功
          toast.success('验证成功，正在跳转...');
          navigate('/', { replace: true });
        } else {
          // 没有会话，可能是注册确认
          const type = searchParams.get('type');
          if (type === 'signup') {
            toast.success('邮箱验证成功，请登录');
            navigate('/login', { replace: true });
          } else {
            navigate('/login', { replace: true });
          }
        }
      } catch (err) {
        console.error('认证回调错误:', err);
        setError('验证失败，请稍后重试');
        toast.error('验证失败');
      }
    };

    handleCallback();
  }, [navigate, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200 text-center">
          {error ? (
            <>
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-slate-900 mb-2">验证失败</h2>
              <p className="text-slate-600 mb-6">{error}</p>
              <button
                onClick={() => navigate('/login')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
              >
                返回登录
              </button>
            </>
          ) : (
            <>
              <Loader2 className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-spin" />
              <h2 className="text-xl font-semibold text-slate-900 mb-2">正在验证...</h2>
              <p className="text-slate-600">请稍候</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
