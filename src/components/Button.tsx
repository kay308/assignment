import Button from "@mui/material/Button";
import styled from "@emotion/styled";
import clx from "classnames";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const StyledButton = styled(Button)(() => ({
  "&.button.superfat": {
    padding: "32px 64px",
  },
  "&.button.error": {
    backgroundColor: "red",
  },
}));

const MyButton = (props: {
  children: React.ReactNode;
  onClick: () => void;
  obese?: boolean;
}) => {
  const { children, onClick, obese } = props;
  const otherClasses = {
    superfat: obese === true,
    error: !children,
  };

  return (
    <StyledButton
      variant="contained"
      color="primary"
      onClick={onClick}
      startIcon={<AccessTimeIcon />}
      className={clx("button", otherClasses)}
    >
      {children}
    </StyledButton>
  );
};

export default MyButton;
