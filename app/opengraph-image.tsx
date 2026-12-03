import { ImageResponse } from 'next/og';

export const alt = 'Dr. Kshiteez Puri, Orthopedic Surgeon in Chitwan, Nepal';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#1a36e8',
          color: '#fff',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', position: 'relative', width: 56, height: 56 }}>
            <div style={{ position: 'absolute', left: 21, top: 0, width: 14, height: 56, background: '#fff', borderRadius: 6 }} />
            <div style={{ position: 'absolute', left: 0, top: 21, width: 56, height: 14, background: '#fff', borderRadius: 6 }} />
          </div>
          <div style={{ fontSize: 30, opacity: 0.85 }}>kshiteezpuri.com.np</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, lineHeight: 1.02, letterSpacing: -3, fontWeight: 700 }}>Dr. Kshiteez Puri</div>
          <div style={{ fontSize: 42, marginTop: 24, opacity: 0.92 }}>Orthopedic surgeon in Bharatpur, Chitwan, Nepal</div>
        </div>
        <div style={{ fontSize: 30, opacity: 0.8 }}>Knee and hip care · Sports injuries · Fractures · Arthritis</div>
      </div>
    ),
    size,
  );
}
