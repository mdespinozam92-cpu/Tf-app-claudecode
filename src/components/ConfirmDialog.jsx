import { TriangleAlert } from 'lucide-react'
import Modal from './Modal'
import { useFinance } from '../context/useFinance'

export default function ConfirmDialog({ open, title, message, confirmLabel, onConfirm, onCancel }) {
  const { t } = useFinance()
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
          <TriangleAlert size={20} />
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{message}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" className="btn-ghost" onClick={onCancel}>
          {t('cancel')}
        </button>
        <button type="button" className="btn-danger" onClick={onConfirm}>
          {confirmLabel ?? t('confirm')}
        </button>
      </div>
    </Modal>
  )
}
