import { useTheme } from "@mui/material";
import { string } from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BoxFlex } from "styled-components/Layout";
import UserImage from "./UserImage";
import { CustomH5, CustomSpan } from "styled-components/Text";
import IconButton from "./Navbar/IconButton";
import { patchFriend } from "redux-client/states";
import { PersonAddOutlined, PersonRemoveOutlined } from "@mui/icons-material";

const Friend = ({ friendId, name, subtitle = "", userPicturePath = "" }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(({ user }) => user);
  const _id = user?._id;
  const friends = user?.friends;

  const {
    palette: { primary, neutral },
  } = useTheme();

  const { light, dark } = primary;

  const { main, medium } = neutral;

  // friends may hold user objects or plain ids depending on the endpoint
  const isFriend = Boolean(
    friends?.some((friend) => (friend?._id ?? friend) === friendId)
  );

  return (
    <BoxFlex justifyContent="space-between">
      <BoxFlex justifyContent="space-between" gap="1rem">
        <UserImage image={userPicturePath} size="55px" />
        <BoxFlex
          isVertical
          onClick={() => navigate(`/profile/${friendId}`)}
          style={{ cursor: "pointer" }}
        >
          <CustomH5 color={main} fontWeight="500" colorHover={light}>
            {name}
          </CustomH5>
          <CustomSpan color={medium} fontSize="0.75rem">
            {subtitle}
          </CustomSpan>
        </BoxFlex>
      </BoxFlex>
      {_id !== friendId && (
        <IconButton
          backgroundColor={light}
          p="0.6rem"
          handleClick={() =>
            dispatch(
              patchFriend({
                userId: _id,
                friendId,
              })
            )
          }
        >
          {isFriend ? (
            <PersonRemoveOutlined sx={{ color: dark }} />
          ) : (
            <PersonAddOutlined sx={{ color: dark }} />
          )}
        </IconButton>
      )}
    </BoxFlex>
  );
};

Friend.propTypes = {
  friendId: string.isRequired,
  name: string.isRequired,
  subtitle: string,
  userPicturePath: string,
};


export default Friend;
