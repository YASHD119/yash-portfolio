import { ImageResponse } from 'next/og'
import { site } from '@content/site'

export const dynamic = 'force-static'
export const alt = site.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#121311', color: '#ecebe4', padding: 80 }}>
        <div style={{ display: 'flex', fontSize: 32, color: '#e8b04b' }}>{site.name}</div>
        <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.2 }}>{site.headline.replaceAll('*', '')}</div>
      </div>
    ),
    size,
  )
}
