export {
    USER_COLLECTION,
    UserInsertSchema,
    UserUpdateSchema,
    UserGenderSchema,
    UserRelationshipSchema,
    UserSexualOrientationSchema,
    type User,
    type UserInsert,
    type UserUpdate,
} from "./users";
export {
    VIDEO_COLLECTION,
    VideoInsertSchema,
    VideoUpdateSchema,
    type Video,
    type VideoInsert,
    type VideoUpdate,
} from "./videos";
export {
    CATEGORY_COLLECTION,
    CategoryInsertSchema,
    CategoryUpdateSchema,
    type Category,
    type CategoryInsert,
    type CategoryUpdate,
} from "./categories";
export {
    COMMENT_COLLECTION,
    CommentInsertSchema,
    CommentUpdateSchema,
    type Comment,
    type CommentInsert,
    type CommentUpdate,
} from "./comments";
export {
    PLAYLIST_COLLECTION,
    PlaylistInsertSchema,
    PlaylistUpdateSchema,
    type Playlist,
    type PlaylistInsert,
    type PlaylistUpdate,
} from "./playlists";
export {
    SEARCH_TERM_COLLECTION,
    SearchTermInsertSchema,
    SearchTermUpdateSchema,
    type SearchTerm,
    type SearchTermInsert,
    type SearchTermUpdate,
} from "./search-terms";
export {
    SUPPORT_TICKET_COLLECTION,
    SupportTicketInsertSchema,
    SupportTicketUpdateSchema,
    type SupportTicket,
    type SupportTicketInsert,
    type SupportTicketUpdate,
} from "./support-tickets";
export {
    TELEGRAM_STATS_COLLECTION,
    type TelegramStats,
} from "./telegram-stats";

import { USER_COLLECTION } from "./users";
import { VIDEO_COLLECTION } from "./videos";
import { CATEGORY_COLLECTION } from "./categories";
import { COMMENT_COLLECTION } from "./comments";
import { PLAYLIST_COLLECTION } from "./playlists";
import { SEARCH_TERM_COLLECTION } from "./search-terms";
import { SUPPORT_TICKET_COLLECTION } from "./support-tickets";
import { TELEGRAM_STATS_COLLECTION } from "./telegram-stats";

export const COLLECTIONS = [
    USER_COLLECTION,
    VIDEO_COLLECTION,
    CATEGORY_COLLECTION,
    COMMENT_COLLECTION,
    PLAYLIST_COLLECTION,
    SEARCH_TERM_COLLECTION,
    SUPPORT_TICKET_COLLECTION,
    TELEGRAM_STATS_COLLECTION,
] as const;

export type CollectionName = (typeof COLLECTIONS)[number];
