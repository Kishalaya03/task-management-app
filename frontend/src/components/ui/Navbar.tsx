'use client'

import { useAuth } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import { LogOut, CheckSquare } from 'lucide-react'
import Button from './Button'

export default function Navbar() {
  const { logout } = useAuth()
  const { user } = useAuthStore()

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="text-blue-600" size={24} />
          <span className="text-lg font-bold text-gray-900">
            TaskManager
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Hello,{' '}
            <span className="font-medium">{user?.name}</span>
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="flex items-center gap-1"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}