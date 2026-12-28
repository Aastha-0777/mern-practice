import { MyCard } from "./MyCard"
import '../assets/css/grid.css'
export const Grid = () => {
  return (
    <div className="products-wrapper">
        <h1>Grid</h1>
        <div className="products-row">
          <MyCard bgColor={'black'} padding={'30px'} fontColor={'white'}></MyCard>
          <MyCard bgColor={'blue'} padding={'47px'}></MyCard>
          <MyCard bgColor={'pink'} padding={'30px'}></MyCard>
        </div>
        <div className="products-row">
          <MyCard bgColor={'Red'} padding={'20px'}></MyCard>
          <MyCard bgColor={'Yellow'} padding={'35px'}></MyCard>
          <MyCard bgColor={'Orange'} padding={'40px'}></MyCard>
        </div>

        <div className="products-row">
          <MyCard bgColor={'White'} padding={'20px'} fontColor={'black'}></MyCard>
          <MyCard bgColor={'Green'} padding={'35px'}></MyCard>
        </div>

    </div>
  )
}
