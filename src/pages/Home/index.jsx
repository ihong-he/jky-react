import Charts from "./components/charts"
const Home = () => {

  return <div>
    <Charts title={'首页图表展示'} seriesType={'bar'}/>
    <Charts title={'折线图'}/>
  </div>
}
export default Home