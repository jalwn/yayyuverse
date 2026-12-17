interface StudioMediaItem {
  fsPath?: string
  path?: string
  [key: string]: unknown
}

interface StudioHost {
  media: {
    list: () => Promise<StudioMediaItem[]>
  }
}

interface StudioWindow {
  useStudioHost?: () => StudioHost
}

export default defineNuxtPlugin(() => {
  const { external, publicUrl, prefix } = useRuntimeConfig().public.studio.media
  if (!external || !publicUrl)
    return

  const baseUrl = publicUrl.replace(/\/+$/, '')
  const cleanPrefix = (prefix ?? '').replace(/^\/+|\/+$/g, '')

  function joinMediaUrl(fsPath: string) {
    const cleanPath = fsPath.replace(/^\/+/, '')
    return [baseUrl, cleanPrefix, cleanPath].filter(Boolean).join('/')
  }

  const wrappedHosts = new WeakSet<object>()

  function wrapHostFactory(original: () => StudioHost) {
    return () => {
      const host = original()
      if (!wrappedHosts.has(host)) {
        wrappedHosts.add(host)
        const originalList = host.media.list
        host.media.list = async () => {
          const items = await originalList()
          return items.map(item => ({
            ...item,
            path: joinMediaUrl(item.fsPath || item.path || ''),
          }))
        }
      }
      return host
    }
  }

  const studioWindow = window as unknown as StudioWindow
  if (studioWindow.useStudioHost) {
    const original = studioWindow.useStudioHost
    studioWindow.useStudioHost = wrapHostFactory(original)
    return
  }

  let hostFactory: (() => StudioHost) | undefined
  Object.defineProperty(studioWindow, 'useStudioHost', {
    configurable: true,
    get: () => hostFactory,
    set(original: () => StudioHost) {
      hostFactory = wrapHostFactory(original)
    },
  })
})
