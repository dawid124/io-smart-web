import styled from "styled-components/native";
import {Blinds, Weather} from "../../constants/Icons";
import Colors from "../../constants/Colors";

const TopBarHeight = '220px';
const TopBarHeightPlusMargins = '250px';

interface MainTabStyledProps {
    img?: string;
}

export const MainTabStyled = styled.div<MainTabStyledProps>`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 10px;
  box-sizing: border-box;
  * {
    box-sizing: border-box;
  }
  
  .blur {
    z-index: 0;
    position: absolute;
    top: 0;
    left: -500px;
    width: 1010px;
    height: 1000px;
    background-color: rgba(255,255,255,0.06);
    backdrop-filter: blur(4px);
    border-radius: 500px;
  }
  
  .weather-icon {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background-image: url(${(props) => props.img});
    background-repeat: no-repeat;
    background-position: top 10px right 10px;
  }
  
  .wind {
    position: absolute;
    top: 30px;
    right: 0;
    height: 200px;
    width: 310px;
    background-image: url(${Weather.wind});
    background-repeat: no-repeat;
  }
  
  .top-container {
    flex: 0;
    min-height: ${TopBarHeight};
    max-height: ${TopBarHeight};
    padding: 15px;
    padding-top: 30px;
    .weather {
      position: relative;
      z-index: 1;
      color: ${Colors.dark.text3};
      padding-left: 5px;
      padding-top: 25px;
      .temperature {
        font-size: 18px;
      }
      .other {
        font-size: 12px;
        line-height: 18px;
      }
    }

    .time {
      position: relative;
      z-index: 1;
      font-size: 64px;
    }
    .date {
      position: relative;
      z-index: 1;
      color: ${Colors.dark.text2};
      font-size: 24px;
      padding-left: 5px;
    }
  }

  .bottom-container {
    flex: 1 0 0;
    width: 100%;
    height: calc(100vh - ${TopBarHeightPlusMargins});
    overflow-y: scroll;
    display: block;
    position: relative;
    .bottom-container {
      position: absolute;
      height: unset;
      max-height: calc(100vh - ${TopBarHeightPlusMargins});
      bottom: 0;
      .scenes {
        width: 100%;

        display: flex;
        flex-wrap: wrap;

        justify-content: flex-start;
        align-items: stretch;
      }
    }
  }
`;