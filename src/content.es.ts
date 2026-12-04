import { Apple, HeartHandshake, Ruler } from 'lucide-react'

export const nav = [
  ['inicio', 'Inicio'], ['sobre-mi', 'Sobre mí'], ['servicios', 'Servicios'],
  ['recetario', 'Recetario'], ['cv', 'Mi CV'], ['contacto', 'Contacto'],
] as const

export const services = [
  { id: 'consulta', icon: Apple, title: 'Consulta nutricional', description: 'Un espacio para conocer tus necesidades, resolver dudas y empezar a mejorar tu alimentación de una manera realista y adaptada a ti.', action: 'Reservar consulta' },
  { id: 'plan', icon: HeartHandshake, title: 'Plan de acompañamiento', description: 'Un acompañamiento personalizado para crear hábitos sostenibles, alcanzar tus objetivos y aprender a alimentarte sin dietas restrictivas.', action: 'Elegir mi plan' },
  { id: 'antropometria', icon: Ruler, title: 'Antropometría', description: 'Evaluación antropométrica para conocer tu composición corporal y realizar un seguimiento de tu evolución.', action: 'Reservar antropometría' },
] as const

export const meals = [
  ['food-porridge', 'Porridge con plátano y chocolate'],
  ['food-avocado', 'Tostada de aguacate con semillas'],
  ['food-salmon', 'Ensalada mediterránea con salmón y huevo'],
  ['food-sweet-potato', 'Boniato asado con hierbas y garbanzos'],
  ['food-market', 'Frutas, verduras y aceite de oliva'],
] as const

export const cvLanguages = [
  ['es', '🇪🇸', 'Español'], ['en', '🇬🇧', 'English'], ['it', '🇮🇹', 'Italiano'],
] as const
