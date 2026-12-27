const paths = {
  ball: <><circle cx="24" cy="24" r="17" /><path d="M24 16l8 6-3 9H19l-3-9zM24 7v9M40 20l-8 2M34 38l-5-7M14 38l5-7M8 20l8 2" /></>,
  music: <><path d="M18 35V11l20-4v24" /><circle cx="13" cy="35" r="5" /><circle cx="33" cy="31" r="5" /></>,
  flask: <path d="M19 7h10M21 7v13L9 39a2 2 0 0 0 2 3h26a2 2 0 0 0 2-3L27 20V7M14 31h20" />,
  tree: <path d="M24 42V22M24 32l9-8M24 29l-8-6M6 21c2-8 10-11 18-11s16 3 18 11z" />,
  book: <path d="M24 13c-5-4-11-4-17-3v27c6-1 12-1 17 3 5-4 11-4 17-3V10c-6-1-12-1-17 3zM24 13v27" />,
  chess: <path d="M14 41h20M17 36h14l-3-14h-8zM16 22h16M24 7a6 6 0 0 1 4 11l-1 4h-6l-1-4a6 6 0 0 1 4-11z" />,
}
export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
