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
    <div className="video-frame">
      <iframe
        src={`https://player.vimeo.com/video/${videoId}?${query}`}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
        title={title}
      ></iframe>
    </div>
  );
}
