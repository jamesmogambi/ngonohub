import React from "react";
import CommentInputForm from "./CommentInputForm";
import CommentItem from "./[videoId]/[slug]/CommentItem";

interface Prop {
    comments: any[];
    videoId: string;
    userId?: string;
}
const Comments = ({ comments, videoId, userId }: Prop) => {
    // TODO: Get comments of a video
    return (
        <div id="comments" className="w-full ">
            <h2 className="mb-3">Comments</h2>
            <CommentInputForm videoId={videoId} className="w-3/4 md:w-1/3 mb-2" />

            {comments.length > 0 ? (
                <ul className="space-y-5 mt-8">
                    {comments.map((comment) => (
                        <CommentItem key={comment._id} comment={comment} />
                    ))}
                </ul>
            ) : null}
        </div>
    );
};

export default Comments;
