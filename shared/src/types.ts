export interface PublishRequest {
    noteId: string;
    title: string;
}

export interface PublishResponse {
    message: string;
    noteId: string;
    title: string;
    versionId: string;
    contentHash: string;
    txHash: string;
    publishedAt: string;
}

export interface NoteVersion {
    noteId: string;
    versionId: string;
    cid: string;
    contentHash: string;
    publishedAt: string;
}