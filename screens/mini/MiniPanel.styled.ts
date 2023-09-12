import styled from "styled-components";
import Colors from "../../constants/Colors";

export const MiniPanelStyle = styled.div`
  height: 100%;
  font-family: ${Colors.dark.fontFamily};
  color: ${Colors.dark.text};

  > div {
    height: 100%;
  }

  .tab-container {
    height: 100%;
    color: ${Colors.dark.text};
    //background: linear-gradient(135.8deg, rgb(26, 26, 29) 27.1%, rgb(111, 34, 50) 77.5%);
    //background: radial-gradient(circle at 24.1% 68.8%, rgb(38, 38, 38) 0%, rgb(0, 0, 0) 99.4%);
    //background: radial-gradient(circle at 10% 20%, rgb(0, 0, 0) 0%, rgb(38, 38, 38) 90.2%);
    //background: linear-gradient(109.6deg, rgb(11, 16, 17) 11.2%, rgb(8, 19, 28) 51.2%, rgb(0, 0, 0) 98.6%);
    //background: linear-gradient(48deg, rgba(0,0,0,1) 0%, rgba(16,16,16,1) 45%, rgba(24,24,24,1) 57%, rgba(37,37,37,1) 100%);
    //background: linear-gradient(48deg, rgba(0,0,0,1) 0%, rgba(5,5,5,1) 45%, rgba(24,24,24,1) 57%, rgba(37,37,37,1) 100%);

    background: radial-gradient(circle at 40% 70%,rgb(10,10,10) 50%,rgb(60,60,120) 100.2%);
  }
`;