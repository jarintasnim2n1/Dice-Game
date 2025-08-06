import React from 'react'
import styled from 'styled-components';
import { Button } from '../styled/Button';

const StartGame = ({toggle}) => {
  return (
    <Container>
      <div>
        <img src="src/images/dices.png" alt='Dice image' />
      </div>
      <div className='content'>
        <h1>Dice Game</h1>
        <Button className='btn' onClick={toggle}> Play now</Button>
      </div>
    </Container>
  )
}

export default StartGame;
const Container = styled.div`
max-width: 1180px;
height: 100vh;
display: flex;
align-items: center;
margin: 0 auto;

.content{
    font-size: 66px;
    white-space: nowrap;
    /* margin-left: 10px; */
}
.btn{
  margin-left: 150px;
}
`;