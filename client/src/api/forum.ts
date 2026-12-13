import { apiRequest, toQueryString } from './client'
import type {
  AuthResponse,
  Category,
  CategoryInput,
  Comment,
  CommentInput,
  Dashboard,
  LoginInput,
  Page,
  PageQuery,
  Post,
  PostInput,
  PostQuery,
  RegisterInput,
  Role,
  User,
} from './types'

const categoryPath = (categoryId: number) => `/api/categories/${categoryId}`
const postPath = (categoryId: number, postId: number) => `${categoryPath(categoryId)}/posts/${postId}`
const commentPath = (categoryId: number, postId: number, commentId: number) =>
  `${postPath(categoryId, postId)}/comments/${commentId}`

export const authApi = {
  register: (input: RegisterInput) => apiRequest<User>('/api/auth/register', { method: 'POST', body: input }),
  login: (input: LoginInput) => apiRequest<AuthResponse>('/api/auth/login', { method: 'POST', body: input }),
  logout: () => apiRequest<void>('/api/auth/logout', { method: 'POST' }),
}

export const categoriesApi = {
  list: (query: PageQuery, signal?: AbortSignal) =>
    apiRequest<Page<Category>>(`/api/categories${toQueryString(query)}`, { signal }),
  get: (categoryId: number, signal?: AbortSignal) => apiRequest<Category>(categoryPath(categoryId), { signal }),
  create: (input: CategoryInput) => apiRequest<Category>('/api/categories', { method: 'POST', body: input }),
  update: (categoryId: number, input: CategoryInput) =>
    apiRequest<Category>(categoryPath(categoryId), { method: 'PUT', body: input }),
  remove: (categoryId: number) => apiRequest<void>(categoryPath(categoryId), { method: 'DELETE' }),
}

export const postsApi = {
  list: (categoryId: number, query: PostQuery, signal?: AbortSignal) =>
    apiRequest<Page<Post>>(`${categoryPath(categoryId)}/posts${toQueryString(query)}`, { signal }),
  get: (categoryId: number, postId: number, signal?: AbortSignal) =>
    apiRequest<Post>(postPath(categoryId, postId), { signal }),
  create: (categoryId: number, input: PostInput) =>
    apiRequest<Post>(`${categoryPath(categoryId)}/posts`, { method: 'POST', body: input }),
  update: (categoryId: number, postId: number, input: PostInput) =>
    apiRequest<Post>(postPath(categoryId, postId), { method: 'PUT', body: input }),
  remove: (categoryId: number, postId: number) =>
    apiRequest<void>(postPath(categoryId, postId), { method: 'DELETE' }),
}

export const commentsApi = {
  list: (categoryId: number, postId: number, query: PageQuery, signal?: AbortSignal) =>
    apiRequest<Page<Comment>>(`${postPath(categoryId, postId)}/comments${toQueryString(query)}`, { signal }),
  create: (categoryId: number, postId: number, input: CommentInput) =>
    apiRequest<Comment>(`${postPath(categoryId, postId)}/comments`, { method: 'POST', body: input }),
  update: (categoryId: number, postId: number, commentId: number, input: CommentInput) =>
    apiRequest<Comment>(commentPath(categoryId, postId, commentId), { method: 'PUT', body: input }),
  remove: (categoryId: number, postId: number, commentId: number) =>
    apiRequest<void>(commentPath(categoryId, postId, commentId), { method: 'DELETE' }),
}

export const dashboardApi = {
  get: (signal?: AbortSignal) => apiRequest<Dashboard>('/api/dashboard', { signal }),
}

export const usersApi = {
  list: (query: PageQuery, signal?: AbortSignal) =>
    apiRequest<Page<User>>(`/api/users${toQueryString(query)}`, { signal }),
  changeRole: (userId: number, role: Role) =>
    apiRequest<User>(`/api/users/${userId}/role`, { method: 'PUT', body: { role } }),
  remove: (userId: number) => apiRequest<void>(`/api/users/${userId}`, { method: 'DELETE' }),
}
