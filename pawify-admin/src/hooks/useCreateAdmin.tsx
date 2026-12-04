import type { IErrorResponse } from '@/models/error.model'
import type { ICreateAdminRequest, IUser } from '@/models/user.model'
import { createAdmin } from '@/services/adminService'
import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'

export const useCreateAdmin = () => {
  const createAdminMutation = useMutation<
    IUser,
    AxiosError<IErrorResponse>,
    ICreateAdminRequest
  >({
    mutationFn: createAdmin,
  })

  return { createAdminMutation }
}
