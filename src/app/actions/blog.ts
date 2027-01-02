'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/db'
import { blogs } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { getAuthenticatedUser } from '@/lib/auth/user'

export async function getBlogs() {
  const user = await getAuthenticatedUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const allBlogs = await db.select().from(blogs).orderBy(blogs.createdAt)
  return allBlogs
}

export async function getBlogBySlug(slug: string) {
  const user = await getAuthenticatedUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const [blog] = await db.select().from(blogs).where(eq(blogs.slug, slug))
  return blog
}

export async function deleteBlog(id: string) {
  try {
    const user = await getAuthenticatedUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    // Get blog to check if published
    const [blog] = await db.select().from(blogs).where(eq(blogs.id, id))

    await db.delete(blogs).where(eq(blogs.id, id))

    // Revalidate dashboard
    revalidatePath('/dashboard')

    // If published, revalidate blog listing and homepage
    if (blog?.published) {
      revalidatePath('/[locale]/blog', 'layout')
      revalidatePath('/[locale]', 'page')
    }

    return { success: true }
  } catch {
    return { error: 'Failed to delete blog' }
  }
}

export async function togglePublish(id: string, currentStatus: boolean) {
  try {
    const user = await getAuthenticatedUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    await db
      .update(blogs)
      .set({ published: !currentStatus })
      .where(eq(blogs.id, id))

    // Revalidate dashboard
    revalidatePath('/dashboard')

    // Always revalidate blog listing and homepage (published status changed)
    revalidatePath('/[locale]/blog', 'layout')
    revalidatePath('/[locale]', 'page')

    return { success: true }
  } catch {
    return { error: 'Failed to update blog' }
  }
}
