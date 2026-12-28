/** Stock photography is served from the Pexels CDN, resized per use. */
export function photo(id: number, width: number, height?: number) {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
  return height ? `${base}&fit=crop&w=${width}&h=${height}` : `${base}&w=${width}`;
}

export function photoSet(id: number, widths: number[] = [480, 800, 1200, 1800]) {
  return widths.map((w) => `${photo(id, w)} ${w}w`).join(", ");
}
