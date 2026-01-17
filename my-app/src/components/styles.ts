import styled from '@emotion/styled'

// container principal 

export const Container = styled.div`
  max-width: 400px;
  margin: 0 auto;
  background-color:  #1E90FF;
  text-align: center;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15)`;

 
  export const Title = styled.h1`
  margin-bottom: 20px;
  font-size: 2.5rem;
  color: black;
  
  `

  export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  
  `

  export const Input = styled.input`
  padding: 10px;
  border-radius: 6px;
  border none;
  outline none;

  
  `



 export const Button = styled.button `
 
 background-color: #2F4F4F;
 color: white;
 padding: 10px;
 border-radius: 6px;
 border: none;
 cursor: pointer;

 &:hover {
 background-color: #A9A9A9;
 }
 
 `


 export const FiltroContainer = styled.div` 

 display: flex;
 justify-content: center;
 gap:8px;
 margin 15px 0;

 `


 export const FiltroButton = styled.button`
 
 padding: 6px 12px;
border-radius: 6px;
border:none;
cursor: pointer;
background-color: #e5e5e5;

&:hover {

background-color: #d4d4d4;

}
 
 `

export const List =styled.ul`

list-style: none;
padding: 0;
margin-top: 10px;

`

export const ListItem =styled.li `
background-color: white;
padding: 10px;
border-radius: 6px;
display: flex;
justify-content: space-between;
align-items: center;
`

export const  Icones = styled.div `

display: flex;
gap: 8px;

`