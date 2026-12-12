import { toEmbedUrl } from "../utils";

// Renders the image and/or video of a blog.
export default function Media({ image, video }) {
  const embed = video ? toEmbedUrl(video) : null;
  return (
    <>
      {image && <img className="media media-img" src={image} alt="" />}
      {video &&
        (embed ? (
          <div className="media video-frame">
            <iframe
              src={embed}
              title="Blog video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <video className="media media-video" src={video} controls preload="metadata" />
        ))}
    </>
  );
}
