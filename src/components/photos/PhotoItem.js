import React from "react";

export default function PhotoItem({ photo }) {
  return (
    <figure className="photo">
      <img loading="lazy" alt={"Ảnh của " + photo.author}
        src={"https://picsum.photos/id/" + photo.id + "/480/320"} />
      <figcaption>{photo.author}</figcaption>
    </figure>
  );
}
