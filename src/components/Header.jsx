import { styled } from '@linaria/react';
import fingerUrl from '/finger.svg?url';

const HeaderContainer = styled.header`
    display: flex;
    justify-content: space-between;
    gap: 16px;
    max-width: 980px;
    margin: 0 auto;
    padding-top: 100px;
    
    @media (max-width: 480px) {
        padding-top: 40px;
    }
`;

const SiteName = styled.h1`
    text-transform: uppercase;
    padding: 7px;
    border: 1px solid #fff;
    font-size: 12px;
    font-weight: 500;
`;

const Hint = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const HintText = styled.p`
    font-size: 12px;
    font-weight: 600;
    line-height: 12px;
`;

const Header = () => {
    return (
        <HeaderContainer>
            <SiteName>Покемоны API</SiteName>
            <Hint>
                <img src={fingerUrl} alt="finger" height={28} width={24} />
                <HintText>Нажмите на<br /> нужное Покемона</HintText>
            </Hint>
        </HeaderContainer>
    )
}

export default Header