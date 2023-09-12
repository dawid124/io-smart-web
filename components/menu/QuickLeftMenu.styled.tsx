import styled from "styled-components";
import Colors from "../../constants/Colors";

export const LeftManuContainer = styled.div`
  font-family: ${Colors.dark.fontFamily};
  width: 65vw;
  background: ${Colors.dark.menuBackground};
  height: 100%;
  
  .header {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 26px;
    height: 48px;
    padding-left: 10px;
    background: ${Colors.dark.lightBackground};
    .logo {
      color: white;
      width: 100%;
    }
    .icon {
      width: 48px;
      height: 48px;
    }
  }
`;