/** A frame from public/media, available there as name-640.webp and name-1280.webp. */
export default function Still({ name, alt, sizes = '100vw', eager = false, transitionName }) {
  return (
    <img
      src={`/media/${name}-1280.webp`}
      srcSet={`/media/${name}-640.webp 640w, /media/${name}-1280.webp 1280w`}
      sizes={sizes}
      width="1280"
      height="720"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      style={transitionName && { viewTransitionName: transitionName }}
      {...(eager ? { fetchpriority: 'high' } : {})}
    />
  );
}
