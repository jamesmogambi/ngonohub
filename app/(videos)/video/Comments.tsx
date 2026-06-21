"use client";
import React, {useEffect, useState} from "react";
import CommentInputForm from "./CommentInputForm";
import CommentItem from "./[videoId]/[slug]/CommentItem";
import {getComments} from "@/server-actions/comment.action";

interface Prop {
    comments?: any[]; // Keep it for compatibility if needed, but we fetch fresh ones
    videoId: string;
    userId?: string;
}

const Comments = ({videoId, userId}: Prop) => {
    const [videoComments, setVideoComments] = useState<IComment[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchComments = async () => {
        setLoading(true);
        const res = await getComments(videoId);
        if (res.success && res.comments) {
            setVideoComments(res.comments);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchComments();
    }, [videoId]);

    return (
        <div id="comments" className="w-full ">
            <h2 className="mb-3">Comments</h2>
            <CommentInputForm
                videoId={videoId}
                className="w-3/4 md:w-1/3 mb-2"
                onCommentAdded={fetchComments}
            />

            {loading ? (
                <div className="flex justify-center my-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : videoComments.length > 0 ? (
                <ul className="space-y-5 mt-8">
                    {videoComments.map((comment) => (
                        <CommentItem key={comment._id} comment={comment}/>
                    ))}
                </ul>
            ) : (''
                // <p className="mt-8 text-light/50">No comments yet. Be the first to comment!</p>
            )}
        </div>
    );
};

export default Comments;
