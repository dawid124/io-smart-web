import styled from "styled-components";
// @ts-ignore
import ExpandIcon from "../../assets/images/expand.svg";

export const WrappedContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

export const ContainerSeparator = styled.div`
  margin-bottom: 13px;
`;

export const Content = styled.div`
  padding: 5px;
`;

export const ExpandImg = styled.div`
  height: 16px;
  width: 12px;
  transition-duration: 0.5s;
  transition-property: transform;
  background-image: url('${ExpandIcon}');
  background-size: cover;
  background-position: center center;
  &.expanded {
    transform: rotate(180deg);
  }
    `;