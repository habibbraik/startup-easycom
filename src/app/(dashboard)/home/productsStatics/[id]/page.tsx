import CustomerRating from '@/components/statics/customerRating/CustomerRating'
import Acquisition from '@/components/statics/percentageStatics/Acquisition'
import ConverstionRate from '@/components/statics/percentageStatics/ConverstionRate'
import DailyInventory from '@/components/statics/percentageStatics/DailyInventory'
import Returns from '@/components/statics/percentageStatics/Returns'
import ROI from '@/components/statics/percentageStatics/ROI'
import PerformanceByLocation from '@/components/statics/performanceByLocation/PerformanceByLocation'
import PerformanceByTargetGroup from '@/components/statics/performanceByTargetGroup/PerformanceByTargetGroup'
import ProductRelated from '@/components/statics/productRelated/ProductRelated'
import TotalSales from '@/components/statics/totalSales/TotalSales'
import styles from "./Statics.module.css";
import { getAge ,  getAutomationInfo, getNumberOfComments, getNumberOfReaction, getNumberOfShares, getProfilePosts, getProfilePosts2, getProfileReels, getSpendMoney } from '@/actions/automations'
import { getContact
    // ,
    // getProductDistributionByAddress
    , getProducts, getSales } from '@/actions/funnels'
import Link from 'next/link'

    interface PageProps {
        params: {
          id: string;
        };
      }
export default async function page  ({ params: { id } }: PageProps) {
    const automation = await getAutomationInfo(id)
let numberOfReaction
let mony
let created_time
let comments
let shares
let age
if(automation.data?.ads[0]?.id){
    const profile = await getProfilePosts2()
    numberOfReaction = profile.data.data[0].totalReactions
    mony = profile.data.data[0].spendDZD
    created_time = profile.data.data[0].created_time
    comments = profile.data.data[0]?.totalComments
    shares = profile.data.data[0]?.totalShares
    age = profile.data.data[0]?.Age
}else if (automation.data?.posts[0]?.id) {
    const profile = await getProfilePosts()
    console.log('profile',profile)
    const profile2 = profile.data.filter((pr)=>pr.media_product_type === 'FEED')
    numberOfReaction = profile2[0]?.like_count
    created_time = profile2[0]?.created_time
    comments = profile2[0]?.comments_count
    shares = 0
    age = 0
}else if(automation.data?.reels[0]?.id){
    const profile = await getProfileReels()
    const profile2 = profile.data.data?.filter((pr)=>pr.media_product_type === 'REELS')
    numberOfReaction = profile2[0]?.like_count
    created_time = profile2[0]?.created_time
    comments = profile2[0]?.comments_count
    shares = 0
    age = 0
}else {
        throw new Error('No valid ads, posts, or reels ID found.');
      }

    //     const numberOfReaction = await getNumberOfReaction(automation)
    //     console.log('numberOfReaction',numberOfReaction)
        const orders = await getContact()
        const products = await getProducts()
    //     const mony = await getSpendMoney()
        // const profile = await getProfilePosts2()
        const sales = await getSales()
    //     const comments = await getNumberOfComments()
    //     const shares = await getNumberOfShares()
    //     const age = await getAge()

        // console.log(comments,'comment')
        // console.log(mony,'mony')
        // console.log(shares,'share')
        // console.log(age,"age")
        // console.log(orders,'orders')
        // console.log(automation,'automation')
  return (
         <div className={styles.parentStatics}>
                <div className={styles.statics}>
                    <div className={styles.staticsHeader}>
                        <Link href={`${process.env.NEXT_PUBLIC_HOST_URL}/home/productsStatics`}>
                        <div className={styles.imgArrowHeaderStatics}>
                            <img src="/general/Arrow 8.png" alt="" />
                        </div>
                        </Link>
                        <h1>Statics</h1>
                    </div>
                    <div className={styles.contentStatics}>
                        <div className={styles.staticsWithPercentage}>
                         <ConverstionRate numberOfReaction={numberOfReaction} orders={orders?.length || 0}  />
                          <DailyInventory initialStock={products} orders={orders} time={created_time} />
                            <Returns orders={orders}/>
                            {automation.data?.ads[0]?.id && <ROI mony={mony} />}
                            {automation.data?.ads[0]?.id && <Acquisition moneySpent={mony} numberOfSales={sales} />}
                        </div>
                        <div className={styles.staticsSignalRows}>
                            <div className={styles.leftStatics}>
                                <div className={styles.leftTopStatics}>
                                     <PerformanceByLocation orders={orders} />
                                    <PerformanceByTargetGroup numberOfReaction={numberOfReaction} comments={comments} shares={shares} data={age} />
                                </div>
                                 <TotalSales orders={orders} />
                            </div>
                            <div className={styles.rightStatics}>
                                <ProductRelated />
                                <CustomerRating />
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className={styles.tabletStaticsSize}>
                    <div className={styles.staticsHeader}>
                        <div className={styles.imgArrowHeaderStatics}>
                            <img src="/general/Arrow 8.png" alt="" />
                        </div>
                        <h1>Statics</h1>
                    </div>
                    <div>
                        <div className={styles.contentTabletStaticsSize}>
                            <div className={styles.dividedContentTabletStaticsSize}>
                                <ConverstionRate numberOfReaction={numberOfReaction} orders={orders?.length || 0} />
                                <Returns orders={orders} />
                                <Acquisition moneySpent={mony} numberOfSales={sales} />
                                <ProductRelated />
                            </div>
                            <div className={styles.dividedContentTabletStaticsSize}>
                                <DailyInventory initialStock={products} orders={orders} time={profile?.data?.data[0]?.postRes?.data?.created_time} />
                                <ROI mony={mony} />
                                <PerformanceByLocation />
                                <CustomerRating />
                            </div>
                        </div>
                        <PerformanceByTargetGroup numberOfReaction={numberOfReaction} comments={comments} shares={shares} data={age} />
                        <TotalSales orders={orders}  />
                    </div>
                </div>
                <div className={styles.phoneStaticsSize}>
                    <div className={styles.staticsHeader}>
                        <div className={styles.imgArrowHeaderStatics}>
                            <img src="/general/Arrow 8.png" alt="" />
                        </div>
                        <h1>Statics</h1>
                    </div>
                    <div className={styles.parentContentPhoneStaticsSize}>
                        <div className={styles.contentPhoneStaticsSize}>
                            <ConverstionRate  numberOfReaction={numberOfReaction} orders={orders?.length || 0} />
                            <Acquisition moneySpent={mony} numberOfSales={sales} />
                            <Returns orders={orders} />
                            <DailyInventory  initialStock={products} orders={orders} time={profile?.data?.data[0]?.postRes?.data?.created_time} />
                        </div>
                        <ROI mony={mony} />
                        <ProductRelated />
                        <PerformanceByLocation />
                        <CustomerRating />
                        <PerformanceByTargetGroup numberOfReaction={numberOfReaction} comments={comments} shares={shares} data={age} />
                        <TotalSales orders={orders} />
                    </div>
                </div> */}
            </div>
  );
}
