/** Responsive 16:9 Vimeo player. `params` are extra Vimeo query parameters. */
export default function VimeoEmbed({ videoId, title, params = {} }) {
  const query = new URLSearchParams({
    ...params,
    badge: 0,
    autopause: 0,
    player_id: 0,
    app_id: 58479,
  });

  return (
    <div className="video-iframe-wrapper">
      <div style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?${query}`}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
          title={title}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
        ></iframe>
      </div>
    </div>
  );
}
