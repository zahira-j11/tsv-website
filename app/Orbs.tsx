// ─── Floating orb helper ────────────────────────────────────
export default function Orbs({ orbs }: { orbs: { size:number; color:string; opacity:number; cls:string; top?:string; bottom?:string; left?:string; right?:string; blur?:number }[] }) {
  return (
    <div className="orbs" style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
      {orbs.map((o, i) => (
        <div key={i} className={o.cls} style={{
          position:'absolute', width:o.size, height:o.size, borderRadius:'50%',
          background:`radial-gradient(circle, ${o.color}CC 0%, ${o.color}AA 60%, ${o.color}22 85%, transparent 100%)`,
          opacity:o.opacity, filter:`blur(${o.blur ?? 3}px)`,
          top:o.top, bottom:o.bottom, left:o.left, right:o.right,
        }} />
      ))}
    </div>
  );
}
