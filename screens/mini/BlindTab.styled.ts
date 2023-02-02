import styled from "styled-components";
import {Blinds} from "../../constants/Icons";

export const BlindTabStyled = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  > .tab-container {
    background-image: url(${Blinds.Background1});
    background-repeat: no-repeat;
    background-position: top 0px right 0px;
    background-size: auto 100%;
    .blur {
      width: 1050px;
      background-color: rgba(0, 0, 0, 0.35);
    }
  }

  .scenes {
    .main-button {
      .label {
        font-size: 36px;
      }
    }
  }



  .header {
    position: relative;
    font-size: 48px;
  }

  .blinds {
    position: relative;
    padding-top: 20px;
    display: flex;
    .main-button {
      min-width: 64px;
      height: 64px;
      backdrop-filter: blur(43px);
      background: unset;
      .label {
        > div {
          font-size: 18px;
        }
      }
    }
  }
`;