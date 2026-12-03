import { useStore } from '../../../app/model/ui/store.tsx'

export function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return <div className="toast" role="status">{toast}</div>
}
