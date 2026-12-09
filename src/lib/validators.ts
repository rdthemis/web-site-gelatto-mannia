import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const productSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(140),
  description: z.string().min(10).max(600),
  highlight: z.string().max(40).nullable().optional(),
  priceCents: z.coerce.number().int().min(0).nullable().optional(),
  categoryId: z.string().min(1),
  active: z.boolean().default(true),
  order: z.coerce.number().int().default(0),
  images: z.array(z.string().min(1)).default([]),
})

export const categorySchema = z.object({
  name: z.string().min(2).max(60),
  slug: z.string().min(2).max(80),
  order: z.coerce.number().int().default(0),
})

export const gallerySchema = z.object({
  key: z.string().min(1),
  alt: z.string().min(3).max(160),
  caption: z.string().max(160).nullable().optional(),
  tall: z.boolean().default(false),
  order: z.coerce.number().int().default(0),
  active: z.boolean().default(true),
})

export const curiositySchema = z.object({
  title: z.string().min(3).max(140),
  body: z.string().min(20).max(900),
  icon: z.string().max(40).default("ice-cream"),
  order: z.coerce.number().int().default(0),
  active: z.boolean().default(true),
})

export const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(30).optional().or(z.literal("")),
  subject: z.string().min(3).max(160),
  message: z.string().min(10).max(2000),
  type: z.enum(["CONTATO", "PARCERIA"]).default("CONTATO"),
})

export const presignSchema = z.object({
  filename: z.string().min(1).max(200),
  contentType: z.string().refine((v) => v.startsWith("image/") || v.startsWith("video/"), {
    message: "Envie apenas imagem ou vídeo",
  }),
})