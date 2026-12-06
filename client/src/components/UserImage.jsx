import { assetUrl } from "config";
import { string } from "prop-types";
import { BoxFlex } from "styled-components/Layout";

const UserImage = ({ image, size = "60px" }) => {
  return (
    <BoxFlex width={size} height={size}>
      <img
        style={{ objectFit: "cover", borderRadius: "50%" }}
        width={size}
        height={size}
        alt="user"
        
        src={assetUrl(image)}
      />
    </BoxFlex>
  );
};

UserImage.propTypes = {
  image: string,
  size: string,
};

export default UserImage;
