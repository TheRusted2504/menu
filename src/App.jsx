function MenuItem({ name, price }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
      </p>

    </>
  )
}

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  )
}

const friedChicken = (
  <>
    <MenuItem name={'The Best Ramen'} price={'RM20'} />
    <MenuItem name={'The Best Tsukemen'} price={'RM25'} />
  </>
)

const deserts = (
  <>
    <MenuItem name={'Ice-cream'} price={'RM5'} />
    <MenuItem name={'Banana Split'} price={'RM10'} />
  </>
)

function App() {
  return (
    <>
      <h1>Bens Dinner</h1>
      <Category title={'Ramen'} foods={friedChicken} />
      <Category title={'Deserts'} foods={deserts} />
    </>
  )
}

export default App