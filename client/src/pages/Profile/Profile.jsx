import { CircularProgress } from "@mui/material";
import useMediaQuery from "hooks/useMediaQuery";
import FriendListWidget from "pages/Home/components/FriendListWidget";
import MyPostWidget from "pages/Home/components/MyPostWidget";
import PostsWidget from "pages/Home/components/PostsWidget";
import UserWidget from "pages/Home/components/UserWidget";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  cleanProfile,
  getProfileFriends,
  getUser,
} from "redux-client/states";
import { BoxFlex } from "styled-components/Layout";
import constants from "utils/constants";

const Profile = () => {
  const dispatch = useDispatch();
  const isDesktop = useMediaQuery(constants.DESKTOP_MEDIA_QUERY);
  const { userId } = useParams();

  const { user, profile, profileFriends, fetchingProfile } = useSelector(
    ({ user }) => user
  );
  const isOwnProfile = user?._id === userId;

  useEffect(() => {
    dispatch(getUser(userId));
    dispatch(getProfileFriends(userId));
    return () => dispatch(cleanProfile());
  }, [dispatch, userId]);

  if (fetchingProfile)
    return (
      <BoxFlex
        isVertical
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress />
      </BoxFlex>
    );

  if (!profile) return null;

  return (
    <BoxFlex
      width="100%"
      padding="2rem 6%"
      isVertical={!isDesktop}
      gap="2rem"
      justifyContent="center"
    >
      <BoxFlex isVertical flexBasis={isDesktop ? "26%" : null}>
        <UserWidget fromProfile />
        <BoxFlex isVertical margin="2rem 0" />
        <FriendListWidget friends={profileFriends} />
      </BoxFlex>
      <BoxFlex
        isVertical
        flexBasis={isDesktop ? "42%" : null}
        mt={isDesktop ? null : "2rem"}
      >
        {isOwnProfile && (
          <>
            <MyPostWidget fromProfile />
            <BoxFlex isVertical margin="2rem 0" />
          </>
        )}
        <PostsWidget key={userId} fromProfile />
      </BoxFlex>
    </BoxFlex>
  );
};

export default Profile;
