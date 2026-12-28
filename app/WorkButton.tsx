// "See our work" in the hero, with stills from three of our videos inside it.
export default function WorkButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="wb">
      <span className="wb-faces" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {[1, 2, 3].map(n => <img key={n} src={`/videos/faces/${n}.jpg?v=2`} alt="" width={44} height={44} />)}
      </span>
      <span>See our work</span>
    </button>
  );
}
