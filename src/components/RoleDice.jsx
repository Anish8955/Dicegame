import React, { useState } from 'react'
import styled from 'styled-components'

const RoleDice = ({currentDice,roleDice}) => {



  return (
    
    <DiceController >
       <div className='dice' onClick={roleDice}>
         <img src={`images/dices/dice_${currentDice}.png`} alt="" />
       </div>
       <p>Click on Dice to roll</p>
    </DiceController>

  )
}

export default RoleDice

const DiceController = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .dice {
    cursor: pointer;
  }

  p{
    font-size : 24px;
  }

`