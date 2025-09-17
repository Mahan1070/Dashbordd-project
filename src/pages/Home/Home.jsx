import React from 'react'
import Features from '../../components/Features/Features'
import Chart from '../../components/Chart/Chart'
import { xAxisData } from '../../datas'
import Widgetsm from '../../components/Widgets/Widgetsm'
import './Home.css'
import WidgetLg from '../../components/Widgets/WidgetLg'
export default function Home() {
  return (
    <div className="home">
    <Features />
    <Chart grid title='Month sale' data={xAxisData} dataKey='Sale'/>
     <div className="homeWidgets">
      <Widgetsm />
      <WidgetLg />
    </div>
    </div>
    
  )
}
