import { useEffect, useState } from 'react'
import { cloud } from '../utils/cloud'
import seed from '../data/products.json'

const field = 'w-full rounded-xl border p-3 text-gray-900'
const button = 'rounded-xl bg-yellow-400 px-5 py-3 font-bold text-gray-900'

export default function AdminGate({ children }) {
  const [state, setState] = useState(cloud ? 'loading' : 'ok')
  const [error, setError] = useState('')

  const check = async () => {
    const { data } = await cloud.auth.getSession()
    if (!data.session) return setState('login')
    const { data: admin } = await cloud.rpc('is_admin')
    setState(admin ? 'ok' : 'denied')
  }
  useEffect(() => { if (cloud) check() }, [])

  const login = async (e) => {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const { error } = await cloud.auth.signInWithPassword({ email, password })
    if (error) return setError(error.message)
    window.location.reload()
  }
  const logout = async () => {
    await cloud.auth.signOut()
    localStorage.removeItem('nbd-bazar:orders')
    window.location.reload()
  }
  const upload = async () => {
    const rows = seed.products.map((p) => ({ id: p.id, data: p }))
    const { error } = await cloud.from('products').upsert(rows, { ignoreDuplicates: true })
    if (error) return setError(error.message)
    window.location.reload()
  }

  if (!cloud) return children
  if (state === 'loading') return <p className="p-10 text-center">Loading…</p>
  if (state === 'login')
    return (
      <form onSubmit={login} className="mx-auto my-16 max-w-sm space-y-4 px-4">
        <h1 className="text-2xl font-bold">Admin login</h1>
        <input className={field} name="email" type="email" placeholder="Email" required />
        <input className={field} name="password" type="password" placeholder="Password" required />
        <button className={button}>Login</button>
        <p role="alert">{error}</p>
      </form>
    )
  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 p-4">
        {state === 'ok' && <button className={button} onClick={upload}>Upload starting products</button>}
        <button className={button} onClick={logout}>Logout</button>
        <p role="alert">{error}</p>
      </div>
      {state === 'ok' ? children : <p className="p-10 text-center">This account is not an admin.</p>}
    </>
  )
}
