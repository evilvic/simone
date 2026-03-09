import { md5 } from '@/utils/md5'

const API_VERSION = '1.16.1'
const CLIENT_NAME = 'simone'

interface SubsonicConfig {
  server: string
  user: string
  password: string
}

function generateSalt(length = 12): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let salt = ''
  for (let i = 0; i < length; i++) {
    salt += chars[Math.floor(Math.random() * chars.length)]
  }
  return salt
}

function buildParams(config: SubsonicConfig, extra: Record<string, string | number | boolean> = {}): URLSearchParams {
  const salt = generateSalt()
  const token = md5(config.password + salt)
  const params = new URLSearchParams({
    u: config.user,
    t: token,
    s: salt,
    v: API_VERSION,
    c: CLIENT_NAME,
    f: 'json',
    ...Object.fromEntries(
      Object.entries(extra).map(([k, v]) => [k, String(v)])
    ),
  })
  return params
}

function buildUrl(config: SubsonicConfig, endpoint: string, extra: Record<string, string | number | boolean> = {}): string {
  const params = buildParams(config, extra)
  return `${config.server}/rest/${endpoint}?${params.toString()}`
}

async function apiCall<T>(config: SubsonicConfig, endpoint: string, params: Record<string, string | number | boolean> = {}): Promise<T> {
  const url = buildUrl(config, endpoint, params)
  console.log('[subsonic]', endpoint, url)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  if (data['subsonic-response']?.status !== 'ok') {
    throw new Error(data['subsonic-response']?.error?.message || 'Unknown error')
  }
  return data['subsonic-response']
}

export function createSubsonicApi(config: SubsonicConfig) {
  const call = <T>(endpoint: string, params: Record<string, string | number | boolean> = {}) =>
    apiCall<T>(config, endpoint, params)

  return {
    ping: () => call('ping'),

    getArtists: () => call<{ artists: { index: ArtistIndex[] } }>('getArtists'),

    getArtist: (id: string) => call<{ artist: Artist }>('getArtist', { id }),

    getAlbum: (id: string) => call<{ album: Album }>('getAlbum', { id }),

    getSong: (id: string) => call<{ song: Song }>('getSong', { id }),

    getAlbumList2: (type: string, size = 20, offset = 0) =>
      call<{ albumList2: { album: Album[] } }>('getAlbumList2', { type, size, offset }),

    getRandomSongs: (size = 20) =>
      call<{ randomSongs: { song: Song[] } }>('getRandomSongs', { size }),

    search3: (query: string) =>
      call<{ searchResult3: { artist?: Artist[]; album?: Album[]; song?: Song[] } }>('search3', { query }),

    getPlaylists: () => call<{ playlists: { playlist: Playlist[] } }>('getPlaylists'),

    getPlaylist: (id: string) => call<{ playlist: PlaylistDetail }>('getPlaylist', { id }),

    createPlaylist: (name: string, songIds: string[]) => {
      const params: Record<string, string | number | boolean> = { name }
      songIds.forEach((id, i) => { params[`songId[${i}]`] = id })
      return call('createPlaylist', params)
    },

    deletePlaylist: (id: string) => call('deletePlaylist', { id }),

    star: (id: string, type: 'song' | 'album' | 'artist' = 'song') => {
      const key = type === 'artist' ? 'artistId' : type === 'album' ? 'albumId' : 'id'
      return call('star', { [key]: id })
    },

    unstar: (id: string, type: 'song' | 'album' | 'artist' = 'song') => {
      const key = type === 'artist' ? 'artistId' : type === 'album' ? 'albumId' : 'id'
      return call('unstar', { [key]: id })
    },

    getStarred2: () => call<{ starred2: { artist?: Artist[]; album?: Album[]; song?: Song[] } }>('getStarred2'),

    scrobble: (id: string) => call('scrobble', { id }),

    startScan: () => call('startScan'),

    getScanStatus: () => call<{ scanStatus: { scanning: boolean; count?: number } }>('getScanStatus'),

    streamUrl: (id: string, maxBitRate?: number) => {
      const params: Record<string, string | number | boolean> = { id }
      if (maxBitRate) params.maxBitRate = maxBitRate
      return buildUrl(config, 'stream', params)
    },

    coverArtUrl: (id: string, size?: number) => {
      const params: Record<string, string | number | boolean> = { id }
      if (size) params.size = size
      return buildUrl(config, 'getCoverArt', params)
    },
  }
}

// Types
export interface ArtistIndex {
  name: string
  artist: Artist[]
}

export interface Artist {
  id: string
  name: string
  albumCount?: number
  coverArt?: string
  album?: Album[]
  starred?: string
}

export interface Album {
  id: string
  name: string
  artist?: string
  artistId?: string
  coverArt?: string
  songCount?: number
  duration?: number
  year?: number
  song?: Song[]
  starred?: string
}

export interface Song {
  id: string
  title: string
  album?: string
  albumId?: string
  artist?: string
  artistId?: string
  track?: number
  disc?: number
  year?: number
  duration?: number
  size?: number
  contentType?: string
  suffix?: string
  coverArt?: string
  starred?: string
}

export interface Playlist {
  id: string
  name: string
  songCount: number
  duration: number
  owner?: string
}

export interface PlaylistDetail extends Playlist {
  entry?: Song[]
}
