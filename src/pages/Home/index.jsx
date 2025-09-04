import Charts from "./components/charts"
import "./index.scss"
const Home = () => {

  return <div className="home">
    <Charts title={'文章量-柱状图'} seriesType={'bar'} data={[60, 55, 45, 40, 50, 60, 70]} />
    <Charts title={'阅读量-折线图'}/>
  </div>
}
export default Home