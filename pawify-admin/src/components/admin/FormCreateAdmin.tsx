import { useState } from 'react'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'
import { Input } from '@/components/ui/Input'
import { useCreateAdmin } from '@/hooks/useCreateAdmin'
import type { ICreateAdminRequest } from '@/models/user.model'

const emptyAdmin: ICreateAdminRequest = {
  username: '',
  password: '',
  first_name: '',
  last_name: '',
  dni_number: '',
}

// Mensajes en espanol segun el codigo de error que devuelve el backend
const errorMessages: Record<string, string> = {
  USERNAME_TAKEN: 'El usuario ya existe',
  CREDENTIALS_TAKEN: 'El DNI ya está registrado',
}

// Mismas reglas que AdminRegisterRequestDTO del backend
const validate = (admin: ICreateAdminRequest): string | null => {
  if (!admin.username || !admin.password || !admin.first_name || !admin.last_name || !admin.dni_number) {
    return 'Completa todos los campos'
  }
  if (admin.username.length < 6 || admin.username.length > 20) {
    return 'El usuario debe tener entre 6 y 20 caracteres'
  }
  if (admin.password.length < 8 || admin.password.length > 20) {
    return 'La contraseña debe tener entre 8 y 20 caracteres'
  }
  if (!/^\d{8}$/.test(admin.dni_number)) {
    return 'El DNI debe tener 8 dígitos'
  }
  return null
}

export const FormCreateAdmin = ({ onClose }: { onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [admin, setAdmin] = useState<ICreateAdminRequest>(emptyAdmin)
  const { createAdminMutation } = useCreateAdmin()

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const payload: ICreateAdminRequest = {
      ...admin,
      username: admin.username.trim(),
      first_name: admin.first_name.trim(),
      last_name: admin.last_name.trim(),
    }

    const validationError = validate(payload)
    if (validationError) {
      toast.error(validationError)
      return
    }

    createAdminMutation.mutate(payload, {
      onSuccess: () => {
        toast.success('Administrador creado exitosamente')
        setAdmin(emptyAdmin)
        queryClient.invalidateQueries({ queryKey: ['admin', 'admins'] })
        onClose()
      },
      onError: (error) => {
        const code = error.response?.data?.code ?? ''
        toast.error(errorMessages[code] ?? 'Error al crear administrador')
      },
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='w-full flex flex-col gap-2'
    >
      <div className='w-full flex flex-col gap-2 p-4'>
        <Input
          name='Username'
          type='text'
          placeholder='Entre 6 y 20 caracteres'
          className='w-full'
          value={admin.username}
          onChange={(e) => setAdmin((prev) => ({ ...prev, username: e.target.value }))}
        />
        <Input
          name='Contraseña'
          type='password'
          placeholder='Entre 8 y 20 caracteres'
          className='w-full'
          value={admin.password}
          onChange={(e) => setAdmin((prev) => ({ ...prev, password: e.target.value }))}
        />
        <Input
          name='Nombres'
          type='text'
          placeholder='Nombres'
          className='w-full'
          value={admin.first_name}
          onChange={(e) => setAdmin((prev) => ({ ...prev, first_name: e.target.value }))}
        />
        <Input
          name='Apellidos'
          type='text'
          placeholder='Apellidos'
          className='w-full'
          value={admin.last_name}
          onChange={(e) => setAdmin((prev) => ({ ...prev, last_name: e.target.value }))}
        />
        <Input
          name='DNI'
          type='text'
          placeholder='8 dígitos'
          className='w-full'
          value={admin.dni_number}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 8)
            setAdmin((prev) => ({ ...prev, dni_number: digits }))
          }}
        />
      </div>
      <div className='flex items-center p-4 border-t border-primary-border'>
        <button
          type='button'
          onClick={onClose}
          className='w-full bg-secondary rounded-lg cursor-pointer py-2 mr-2 text-white'
        >
          Cancelar
        </button>
        <button
          disabled={createAdminMutation.isPending}
          className='w-full bg-linear-to-r from-start to-end rounded-lg cursor-pointer py-2 ml-2 text-white disabled:opacity-60'
        >
          Guardar
        </button>
      </div>
    </form>
  )
}
