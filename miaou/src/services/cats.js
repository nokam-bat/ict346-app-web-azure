import axios from 'axios'
import { selection } from '../assets/selection'

const api = axios.create({ baseURL: 'https://cataas.com', timeout: 10000 })
const translations = {
  chaton: 'kitten', chatons: 'kitten', roux: 'orange', sieste: 'sleeping',
  noir: 'black', blanc: 'white', tigré: 'tabby', mignon: 'cute', chat: '',
}
const cache = new Map(selection.map(cat => [cat.id, cat]))
export const pageSize = 21

function toPhoto(row) {
  const id = row.id || row._id
  const tags = Array.isArray(row.tags) ? row.tags : []
  const cat = {
    id, tags, title: tags.length ? 'Chat · ' + tags[0] : 'Portrait de chat',
    src: 'https://cataas.com/cat/' + encodeURIComponent(id),
  }
  cache.set(id, cat)
  return cat
}

export async function searchCats(term, page, signal) {
  const tag = term.trim().toLocaleLowerCase('fr')
  const { data } = await api.get('/api/cats', {
    params: { tags: translations[tag] ?? tag, skip: (page - 1) * pageSize, limit: pageSize + 1 },
    signal,
  })
  return { items: data.slice(0, pageSize).map(toPhoto), hasMore: data.length > pageSize }
}

export function localMatches(term) {
  const tag = term.trim().toLocaleLowerCase('fr')
  return selection.filter(cat => [cat.title, ...cat.tags].join(' ').toLocaleLowerCase('fr').includes(tag))
}

export async function getCatById(id, signal) {
  if (cache.has(id)) return cache.get(id)
  const { data } = await api.get('/cat/' + encodeURIComponent(id), { params: { json: true }, signal })
  return toPhoto(data)
}

export function toUserError(error) {
  return error.response?.status === 404 ? 'Cette photo est introuvable.'
    : 'Impossible de joindre CATAAS. Vérifie ta connexion et réessaie.'
}
