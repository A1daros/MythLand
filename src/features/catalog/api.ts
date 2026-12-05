import { apiRequest } from '@/shared/api'
import { figurineListSchema } from './schemas'

export const getFigurines = () => apiRequest('/figurines', figurineListSchema)
