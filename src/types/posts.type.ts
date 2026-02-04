export type InstagramPostProps = {
  id: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url: string
  timestamp: Date
  caption?: string
}
export type InstagramReelProps = {
  id: string
  media_type: 'REEL'
  media_url: string
  timestamp: Date
  caption?: string
}

export type Attachment = {
  type: 'image' | 'video' | 'audio'; // Include other types as needed
  payload: {
    url: string;
    // Add other properties if necessary (like width, height, etc.)
  };
};