import { LogIn, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import type { LoginInput, RegisterInput } from '../api/types'
import { useAuth } from '../auth/useAuth'
import { describedBy, FormField } from '../components/FormField'
import { RulesModal } from '../components/RulesModal'
import { useFormSubmit } from '../forms/useFormSubmit'
import { isEmail, lengthError, limits } from '../forms/validation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function useRedirectTarget() {
  const location = useLocation()
  return (location.state as { from?: string } | null)?.from ?? '/'
}

function ShowPasswordToggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="checkbox">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>Rodyti slaptažodį</span>
    </label>
  )
}

export function LoginPage() {
  useDocumentTitle('Prisijungimas')
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const redirectTo = useRedirectTarget()
  const [values, setValues] = useState<LoginInput>({ userName: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const { errors, isSubmitting, submit } = useFormSubmit<LoginInput>()

  if (user !== null && !isSubmitting) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate: () => ({
        userName: values.userName.trim() ? undefined : 'Įvesk vartotojo vardą.',
        password: values.password ? undefined : 'Įvesk slaptažodį.',
      }),
      action: () => login({ userName: values.userName.trim(), password: values.password }),
      successMessage: 'Sveiki sugrįžę!',
      errorMessages: { 401: 'Neteisingas vartotojo vardas arba slaptažodis.' },
      onSuccess: () => navigate(redirectTo, { replace: true }),
    })
  }

  return (
    <div className="auth-layout">
      <section className="card auth-card">
        <h1 className="page-title">Prisijungimas</h1>
        <p className="page-lead">Prisijunk, kad galėtum rašyti įrašus ir komentuoti.</p>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <FormField id="login-user" label="Vartotojo vardas" error={errors.userName} required>
            <input
              id="login-user"
              type="text"
              className="input"
              autoComplete="username"
              value={values.userName}
              onChange={(event) => setValues({ ...values, userName: event.target.value })}
              aria-invalid={errors.userName !== undefined}
              aria-describedby={describedBy('login-user', errors.userName)}
            />
          </FormField>
          <FormField id="login-password" label="Slaptažodis" error={errors.password} required>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              className="input"
              autoComplete="current-password"
              value={values.password}
              onChange={(event) => setValues({ ...values, password: event.target.value })}
              aria-invalid={errors.password !== undefined}
              aria-describedby={describedBy('login-password', errors.password)}
            />
          </FormField>
          <ShowPasswordToggle checked={showPassword} onChange={setShowPassword} />
          <button type="submit" className="button button--primary button--block" disabled={isSubmitting}>
            <LogIn size={18} aria-hidden="true" /> {isSubmitting ? 'Jungiamasi…' : 'Prisijungti'}
          </button>
        </form>
        <p className="auth-card__switch">
          Neturi paskyros? <Link to="/register">Registruokis</Link>
        </p>
      </section>
      <img src="/images/categories/dungeon-master.svg" alt="" className="auth-layout__art" />
    </div>
  )
}

type RegisterValues = RegisterInput & { confirmPassword: string; acceptRules: boolean }

export function RegisterPage() {
  useDocumentTitle('Registracija')
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<RegisterValues>({
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptRules: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isRulesOpen, setIsRulesOpen] = useState(false)
  const { errors, isSubmitting, submit } = useFormSubmit<RegisterValues>()

  if (user !== null && !isSubmitting) {
    return <Navigate to="/" replace />
  }

  const validate = () => ({
    userName:
      lengthError(values.userName, 'Vartotojo vardas', limits.userName) ??
      (/^[a-zA-Z0-9_.-]+$/.test(values.userName) ? undefined : 'Naudok tik lotyniškas raides, skaičius ir _ . -'),
    email: values.email.trim() === '' ? 'El. paštas yra privalomas.' : isEmail(values.email) ? undefined : 'Neteisingas el. pašto formatas.',
    password:
      lengthError(values.password, 'Slaptažodis', limits.password) ??
      (/[A-Za-z]/.test(values.password) && /\d/.test(values.password) ? undefined : 'Reikia bent vienos raidės ir vieno skaičiaus.'),
    confirmPassword: values.confirmPassword === values.password ? undefined : 'Slaptažodžiai nesutampa.',
    acceptRules: values.acceptRules ? undefined : 'Turi sutikti su forumo taisyklėmis.',
  })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate,
      action: () => register({ userName: values.userName.trim(), email: values.email.trim(), password: values.password }),
      successMessage: 'Paskyra sukurta. Sveiki atvykę į forumą!',
      errorMessages: { 409: 'Toks vartotojo vardas arba el. paštas jau užregistruotas.' },
      onSuccess: () => navigate('/', { replace: true }),
    })
  }

  return (
    <div className="auth-layout">
      <section className="card auth-card">
        <h1 className="page-title">Registracija</h1>
        <p className="page-lead">Sukurk paskyrą ir dalinkis savo nuotykiais.</p>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <FormField id="register-user" label="Vartotojo vardas" error={errors.userName} hint="3–50 simb.: raidės, skaičiai, _ . -" required>
            <input
              id="register-user"
              type="text"
              className="input"
              autoComplete="username"
              value={values.userName}
              maxLength={limits.userName.max}
              onChange={(event) => setValues({ ...values, userName: event.target.value })}
              aria-invalid={errors.userName !== undefined}
              aria-describedby={describedBy('register-user', errors.userName, 'hint')}
            />
          </FormField>
          <FormField id="register-email" label="El. paštas" error={errors.email} required>
            <input
              id="register-email"
              type="email"
              className="input"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              aria-invalid={errors.email !== undefined}
              aria-describedby={describedBy('register-email', errors.email)}
            />
          </FormField>
          <div className="form__row">
            <FormField id="register-password" label="Slaptažodis" error={errors.password} hint="Bent 8 simb., raidė ir skaičius" required>
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                className="input"
                autoComplete="new-password"
                value={values.password}
                onChange={(event) => setValues({ ...values, password: event.target.value })}
                aria-invalid={errors.password !== undefined}
                aria-describedby={describedBy('register-password', errors.password, 'hint')}
              />
            </FormField>
            <FormField id="register-confirm" label="Pakartok slaptažodį" error={errors.confirmPassword} required>
              <input
                id="register-confirm"
                type={showPassword ? 'text' : 'password'}
                className="input"
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={(event) => setValues({ ...values, confirmPassword: event.target.value })}
                aria-invalid={errors.confirmPassword !== undefined}
                aria-describedby={describedBy('register-confirm', errors.confirmPassword)}
              />
            </FormField>
          </div>
          <ShowPasswordToggle checked={showPassword} onChange={setShowPassword} />
          <div className={`field${errors.acceptRules ? ' field--invalid' : ''}`}>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={values.acceptRules}
                onChange={(event) => setValues({ ...values, acceptRules: event.target.checked })}
              />
              <span>
                Sutinku su{' '}
                <button type="button" className="text-button" onClick={() => setIsRulesOpen(true)}>
                  forumo taisyklėmis
                </button>
              </span>
            </label>
            {errors.acceptRules && (
              <p className="field__error" role="alert">
                {errors.acceptRules}
              </p>
            )}
          </div>
          <button type="submit" className="button button--primary button--block" disabled={isSubmitting}>
            <UserPlus size={18} aria-hidden="true" /> {isSubmitting ? 'Kuriama…' : 'Sukurti paskyrą'}
          </button>
        </form>
        <p className="auth-card__switch">
          Jau turi paskyrą? <Link to="/login">Prisijunk</Link>
        </p>
      </section>
      <img src="/images/categories/homebrew.svg" alt="" className="auth-layout__art" />
      {isRulesOpen && <RulesModal onClose={() => setIsRulesOpen(false)} />}
    </div>
  )
}
