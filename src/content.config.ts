import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada curso es un archivo .md en src/content/cursos/
const cursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cursos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    nivel: z.enum(['Inicial', 'Intermedio', 'Avanzado']),
    precio: z.enum(['Gratis', 'De pago']),
    estado: z.enum(['Disponible', 'Próximamente', 'Lista de espera']),
    temas: z.array(z.string()),
    orden: z.number(),
  }),
});

// Cada proyecto o caso es un archivo .md en src/content/proyectos/
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    rubro: z.enum(['Educación', 'Comercio', 'Manufactura', 'Salud', 'Finanzas']),
    tipo: z.enum(['Producto propio', 'Caso con cliente']),
    estado: z.enum(['En desarrollo', 'En construcción', 'Entregado']),
    problema: z.string(),
    solucion: z.string(),
    stack: z.array(z.string()),
    orden: z.number(),
  }),
});

export const collections = { cursos, proyectos };
