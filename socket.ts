export type ServerToClientEvents = {
  "job:update": (data: { jobId: string; status: string }) => void;
  "message:new": (data: { jobId: string; messageId: string; text: string; senderId: string }) => void;
  "tracking:update": (data: { jobId: string; lat: number; lng: number; ts: number }) => void;
};
export type ClientToServerEvents = {
  "subscribe:job": (jobId: string) => void;
  "message:send": (data: { jobId: string; text: string }) => void;
  "tracking:send": (data: { jobId: string; lat: number; lng: number }) => void;
};
