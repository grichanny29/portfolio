import styled from "styled-components";
import { SectionTitle } from "../../../components/SectionTitle";
import { Icon } from "../../../components/icon/Icon";
import { Slider } from "../../../components/slider/Slider";
import { FlexWrapper } from "../../../components/FlexWrapper";
import { IconWrapper } from "../skills/skill/Skill";


export const Testymony = () => {
  return(
    <StyledTestymony>
       <SectionTitle> Testymony</SectionTitle>
       <FlexWrapper direction={"column"} align={"center"}>
        <IconWrapper>
             <Icon iconId={'quote'}/>
        </IconWrapper>
          <Slider/>
       </FlexWrapper>
    </StyledTestymony>
  )
};


const StyledTestymony=styled.section`
  background-color:#FA8072;
  min-height:50vh;

${IconWrapper} {
margin:40px 0 72px;


}

`;