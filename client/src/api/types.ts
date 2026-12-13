export type Role = 'Admin' | 'Moderator' | 'Member'

export interface Link {
  rel: string
  href: string
  method: string
}

export interface Page<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
  links: Link[]
}

export interface User {
  id: number
  userName: string
  email: string
  role: Role
  createdAt: string
}

export interface AuthResponse {
  accessToken: string
  tokenType: string
  expiresAt: string
  user: User
}

export interface Category {
  id: number
  name: string
  description: string
  createdAt: string
  links: Link[]
}

export interface Post {
  id: number
  title: string
  content: string
  createdAt: string
  categoryId: number
  authorId: number
  authorName: string
  links: Link[]
}

export interface Comment {
  id: number
  content: string
  createdAt: string
  postId: number
  authorId: number
  authorName: string
  links: Link[]
}

export interface Dashboard {
  totals: { categories: number; posts: number; comments: number }
  categories: {
    id: number
    name: string
    postCount: number
    commentCount: number
    latestPostAt: string | null
  }[]
  mostDiscussedPosts: {
    id: number
    title: string
    categoryId: number
    categoryName: string
    authorName: string
    commentCount: number
  }[]
  latestComments: {
    id: number
    content: string
    createdAt: string
    authorName: string
    postId: number
    postTitle: string
    categoryId: number
    categoryName: string
  }[]
}

export interface CategoryInput {
  name: string
  description: string
}

export interface PostInput {
  title: string
  content: string
}

export interface CommentInput {
  content: string
}

export interface RegisterInput {
  userName: string
  email: string
  password: string
}

export interface LoginInput {
  userName: string
  password: string
}

export interface PageQuery {
  page?: number
  pageSize?: number
  search?: string
}

export interface PostQuery extends PageQuery {
  createdFrom?: string
  createdTo?: string
}
