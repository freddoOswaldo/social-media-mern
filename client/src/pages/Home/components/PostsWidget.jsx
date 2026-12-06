import { bool } from "prop-types";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts, getUserPosts } from "redux-client/states";
import PostWidget from "./PostWidget";

const PostsWidget = ({ fromProfile = false }) => {
  const dispatch = useDispatch();

  const { posts, user, profile } = useSelector(({ user }) => user);
  const userData = fromProfile ? profile : user;
  const userId = userData?._id;

  useEffect(() => {
    if (fromProfile) {
      if (userId) dispatch(getUserPosts(userId));
    } else {
      dispatch(getPosts());
    }
  }, [dispatch, fromProfile, userId]);

  return (
    <>
      {posts &&
        posts.map(
          ({
            _id,
            userId,
            firstName,
            lastName,
            description,
            location,
            picturePath,
            userPicturePath,
            likes,
            comments,
          }) => (
            <PostWidget
              key={_id}
              postId={_id}
              postUserId={userId}
              name={`${firstName} ${lastName}`}
              description={description}
              location={location}
              picturePath={picturePath}
              userPicturePath={userPicturePath}
              likes={likes}
              comments={comments}
            />
          )
        )}
    </>
  );
};

PostsWidget.propTypes = {
  fromProfile: bool,
};

export default PostsWidget;
