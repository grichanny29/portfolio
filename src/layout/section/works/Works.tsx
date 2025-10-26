import styled from 'styled-components';
import { SectionTitle } from '../../../components/SectionTitle';
import { TabMenu } from './tabmenu/TabMenu';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { Work } from './work/Work';
import socialImg from '../../../assets/images/photo1.jpg';
import timerImg from '../../../assets/images/photo2.jpg';
import { Container } from '../../../components/Container';

const worksitems = ['All', 'landing page', 'React', 'spa'];

export const Works = () => {
  return (
    
    <StyledWorks>
      <Container>
         <SectionTitle>My Works</SectionTitle>
      <TabMenu menuItems={worksitems} />
      <FlexWrapper justify={'space-between'} align={'flex-start'}>
        <Work
          title={'Social Network'}
          text={
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim. Lorem ipsum dolor sit amet, consectetur adipisicing elit.'
          }
          src={socialImg}
        />
        <Work
          title={'Timer'}
          text={
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim. Lorem ipsum dolor sit amet, consectetur adipisicing elit  ut labore et dolore magna aliqua Ut enim'
          }
          src={timerImg}
        />
      </FlexWrapper>
      </Container>
      
    </StyledWorks>
  );
};

const StyledWorks = styled.section`
  min-height: 100vh;
  background-color: #00ff00;
`;
