function App() {
  const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const greatestnum = Math.max(...number)

  return ( 
    
    <div>
      <h1>Finding the greatest array number.</h1>
      <p>The greatest number is: {greatestnum}</p>      
    </div>
  )
}
export default App