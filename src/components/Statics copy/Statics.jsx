import React from 'react'
import CustomerRating from '../../components/statics/customerRating/CustomerRating'
import Acquisition from '../../components/statics/percentageStatics/Acquisition'
import ConverstionRate from '../../components/statics/percentageStatics/ConverstionRate'
import DailyInventory from '../../components/statics/percentageStatics/DailyInventory'
import Returns from '../../components/statics/percentageStatics/Returns'
import ROI from '../../components/statics/percentageStatics/ROI'
import PerformanceByLocation from '../../components/statics/performanceByLocation/PerformanceByLocation'
import PerformanceByTargetGroup from '../../components/statics/performanceByTargetGroup/PerformanceByTargetGroup'
import ProductRelated from '../../components/statics/productRelated/ProductRelated'
import TotalSales from '../../components/statics/totalSales/TotalSales'
import './statics.css'

const Statics = () => {
    return (
        <div className='parentStatics'>
            <div className='statics'>
                <div className='staticsHeader'>
                    <div className='imgArrowHeaderStatics'>
                        <img src="/general/Arrow 8.png" alt="" />
                    </div>
                    <h1>Statics</h1>
                </div>
                <div className='contentStatics'>
                    <div className='staticsWithPercentage'>
                        <ConverstionRate />
                        <DailyInventory />
                        <Returns />
                        <ROI />
                        <Acquisition />
                    </div>
                    <div className='staticsSignalRows'>
                        <div className='leftStatics'>
                            <div className='leftTopStatics'>
                                <PerformanceByLocation />
                                <PerformanceByTargetGroup />
                            </div>
                            <TotalSales />
                        </div>
                        <div className='rightStatics'>
                            <ProductRelated />
                            <CustomerRating />
                        </div>
                    </div>
                </div>
            </div>
            <div className='tabletStaticsSize'>
                <div className='staticsHeader'>
                    <div className='imgArrowHeaderStatics'>
                        <img src="/general/Arrow 8.png" alt="" />
                    </div>
                    <h1>Statics</h1>
                </div>
                <div>
                    <div className='contentTabletStaticsSize'>
                        <div className='dividedContentTabletStaticsSize'>
                            <ConverstionRate />
                            <Returns />
                            <Acquisition />
                            <ProductRelated />
                        </div>
                        <div className='dividedContentTabletStaticsSize'>
                            <DailyInventory />
                            <ROI />
                            <PerformanceByLocation />
                            <CustomerRating />
                        </div>
                    </div>
                    <PerformanceByTargetGroup />
                    <TotalSales />
                </div>
            </div>
            <div className='phoneStaticsSize'>
                <div className='staticsHeader'>
                    <div className='imgArrowHeaderStatics'>
                        <img src="/general/Arrow 8.png" alt="" />
                    </div>
                    <h1>Statics</h1>
                </div>
                <div className='parentContentPhoneStaticsSize'>
                    <div className='contentPhoneStaticsSize'>
                        <ConverstionRate />
                        <Acquisition />
                        <Returns />
                        <DailyInventory />
                    </div>
                    <ROI />
                    <ProductRelated />
                    <PerformanceByLocation />
                    <CustomerRating />
                    <PerformanceByTargetGroup />
                    <TotalSales />
                </div>
            </div>
        </div>
    )
}

export default Statics