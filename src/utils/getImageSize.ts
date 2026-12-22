interface Size {
  width: number;
  height: number;
}

export function getImageSizeFromUrl(url: string): Size {
  const match = url.match(/(?:^|[-_/])(\d+)x(\d+)(?=\.[a-z0-9]+(?:[?#]|$))/i);
  if (!match) {
    return {
      width: 0,
      height: 0,
    };
  }

  return {
    width: Number(match[1]),
    height: Number(match[2]),
  };
}
