import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, User, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, Shield, Target, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Position, POSITIONS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type AuthMode = 'login' | 'register';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [position, setPosition] = useState<Position>('midfielder');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Lütfen tüm alanları doldurun');
      return;
    }

    setIsLoading(true);
    const result = await login(username, password);
    setIsLoading(false);

    if (result.success) {
      toast.success('Hoş geldiniz!');
      navigate('/');
    } else {
      toast.error(result.error || 'Giriş başarısız');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !email || !password || !confirmPassword || !name) {
      toast.error('Lütfen tüm alanları doldurun');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Şifreler eşleşmiyor');
      return;
    }

    if (password.length < 6) {
      toast.error('Şifre en az 6 karakter olmalıdır');
      return;
    }

    if (username.length < 3) {
      toast.error('Kullanıcı adı en az 3 karakter olmalıdır');
      return;
    }

    setIsLoading(true);
    const result = await register({ username, email, password, name, position });
    setIsLoading(false);

    if (result.success) {
      toast.success('Hesabınız oluşturuldu! Hoş geldiniz!');
      navigate('/');
    } else {
      toast.error(result.error || 'Kayıt başarısız');
    }
  };

  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setPosition('midfielder');
    setShowPassword(false);
  };

  const switchMode = (newMode: AuthMode) => {
    resetForm();
    setMode(newMode);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--gradient-auth)' }}>
      {/* Left Side - Brand */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-info/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 text-center max-w-lg">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center shadow-glow animate-pulse-glow">
              <Trophy className="w-12 h-12 text-primary-foreground" strokeWidth={2} />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">QORS</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Halı saha tutkunlarının buluşma noktası
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 mt-12">
            <div className="p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">Maç Bul</h3>
              <p className="text-sm text-muted-foreground">Yakınındaki maçlara katıl</p>
            </div>
            <div className="p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
              <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-semibold mb-1">QORS Puanı</h3>
              <p className="text-sm text-muted-foreground">Performansını takip et</p>
            </div>
            <div className="p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
              <div className="w-10 h-10 bg-info/20 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <Shield className="w-5 h-5 text-info" />
              </div>
              <h3 className="font-semibold mb-1">Güvenilir Oyuncular</h3>
              <p className="text-sm text-muted-foreground">Kaliteli eşleşmeler</p>
            </div>
            <div className="p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
              <div className="w-10 h-10 bg-success/20 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <Zap className="w-5 h-5 text-success" />
              </div>
              <h3 className="font-semibold mb-1">Anlık Bildirimler</h3>
              <p className="text-sm text-muted-foreground">Hiçbir maçı kaçırma</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-glow animate-pulse-glow">
              <Trophy className="w-8 h-8 text-primary-foreground" strokeWidth={2} />
            </div>
          </div>

          {/* Auth Card */}
          <div className="auth-card p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">
                {mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}
              </h2>
              <p className="text-muted-foreground">
                {mode === 'login' 
                  ? 'Hesabınıza giriş yapın' 
                  : 'Hemen ücretsiz kayıt olun'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-5">
              {mode === 'register' && (
                <>
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Ad Soyad</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınızı girin"
                        className="auth-input pl-12"
                        autoComplete="name"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-2">E-posta</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@email.com"
                        className="auth-input pl-12"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Username */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  {mode === 'login' ? 'Kullanıcı Adı veya E-posta' : 'Kullanıcı Adı'}
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={mode === 'login' ? 'Kullanıcı adı veya e-posta' : 'kullanici_adi'}
                    className="auth-input pl-12"
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">Şifre</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input pl-12 pr-12"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <>
                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Şifre Tekrar</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="auth-input pl-12"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>

                  {/* Position */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Tercih Ettiğiniz Mevki</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(Object.keys(POSITIONS) as Position[]).map((pos) => (
                        <button
                          key={pos}
                          type="button"
                          onClick={() => setPosition(pos)}
                          className={cn(
                            "py-3 px-2 rounded-xl text-xs font-semibold transition-all",
                            position === pos
                              ? `${POSITIONS[pos].className} shadow-glow`
                              : "bg-surface text-muted-foreground hover:bg-surface-hover"
                          )}
                        >
                          {POSITIONS[pos].labelTr}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="auth-button flex items-center justify-center gap-2 mt-6"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Switch Mode */}
            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                {mode === 'login' ? (
                  <>
                    Hesabınız yok mu?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="text-primary font-semibold hover:underline"
                    >
                      Kayıt Ol
                    </button>
                  </>
                ) : (
                  <>
                    Zaten hesabınız var mı?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="text-primary font-semibold hover:underline"
                    >
                      Giriş Yap
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Devam ederek{' '}
            <button className="text-primary hover:underline">Kullanım Koşulları</button>
            {' '}ve{' '}
            <button className="text-primary hover:underline">Gizlilik Politikası</button>
            'nı kabul etmiş olursunuz.
          </p>
        </div>
      </div>
    </div>
  );
}
