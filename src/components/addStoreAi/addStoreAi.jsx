    "use client"
    import { useMemo, useState } from 'react';
    import { useRouter } from 'next/navigation'; //
    import Input from '../inputFields/Input';
    import styles from './addStoreAi.module.css';
import { toast } from 'sonner';
import IntegrationCard from '../integration-card';
import { INTEGRATION_CARDS } from '@/constants/integrations';

    const AddStoreAi = () => {
    const router = useRouter();
const initialDeliveryPrices = [
    { city: 'alger', office: 0, home: 0 },
    { city: 'oran', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    { city: 'alger', office: 0, home: 0 },
    ];
    const [automationInf, setAutomationInf] = useState(automationIn);
    const [automation, setAutomation] = useState(automationEmpty);
    const [deliveryPricesState, setDeliveryPricesState] = useState(initialDeliveryPrices);
      const [formData, setFormData] = useState({
        name: "",
        policiesSpecificField: "",
        storeUniqueness: "",
        businessActivity: "",
      });
        const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
   const cards = useMemo(() => INTEGRATION_CARDS, []);
    const handleDeliveryPriceChange = (e, index, type) => {
    const value = parseFloat(e.target.value) || 0;
    setDeliveryPricesState((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [type]: value };
      return updated;
    });
  };
 const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { ...formData, deliveryPrices: deliveryPricesState };
    console.log(payload)
    try {
      const res = await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success("Store created")
      } else {
        throw new Error(data.error || "Unknown error")
      }
    } catch (err) {
      console.error(err)
      toast.error("Error creating store")
    }
  }


    return (
        <div className={styles.addStoreAi}>
        <form onSubmit={handleSubmit}>
            <div className={styles.headerFormAddStore}>
            <h1>Store AI</h1>
            <button type="submit">Save</button>
            </div>
            <div className={styles.contentFormStoreAi}>
            <div className={styles.oppositeFieldsInputs}>
                <div className={styles.twoColumnInputs}>
                <Input className={styles.nameOfStore} value={formData.name} name='name' type="text" label="Name of Store" placeholder="Name of Store" id={styles.storeInputsField} onChange={handleChange} />
                <div className={styles.nameOfStore}>
                    <label>Policies specific on you store</label>
                    <textarea
                    id={styles.policiesSpecificField}
                    value={formData.policiesSpecificField}
                    onChange={handleChange}
                    name='policiesSpecificField'
                    placeholder="Policies specific on your store"

                    ></textarea>
                </div>
                </div>
                <div className={styles.twoColumnInputs}>
                <div className={styles.nameOfStore}>
                    <label>Your Store's Uniqueness</label>
                    <textarea
                    id={styles.storeUniqueness}
                    value={formData.storeUniqueness}
                    onChange={handleChange}
                    name='storeUniqueness'
                    placeholder="Your Store's Uniqueness"

                    ></textarea>
                </div>
                <div className={styles.nameOfStore}>
                    <label>Type of business activity</label>
                    <textarea
                    id={styles.businessActivity}
                    onChange={handleChange}
                    value={formData.businessActivity}
                    name='businessActivity'
                    placeholder="Your Store's Uniqueness"

                    ></textarea>
                </div>
                </div>
            </div>
            <div className={styles.oppositeFieldsInputsSocialMedia}>
              <h3>Connect with social media accounts</h3>
                <div className={styles.socialMediaConnectAccounts}>
               {cards.map((card) => (
                      <IntegrationCard
                        key={card.strategy}
                        {...card}
                      />
                    ))}
                    </div>
                    </div>
            <div className={styles.addAutomationFieldStore}>
                <div className={styles.contentAutomation}>
                {automationInf[0] ? (
                    <div
                    className={styles.contentSingleAutomation}
                    key={automationInf[0].id}
                    >
                    <div className={styles.singleHeaderAutomation}>
                        <p>{automationInf[0].title}</p>
                        <span>{automationInf[0].createdAt}</span>
                    </div>
                    <div className={styles.singleMiddleAutomation}>
                        <span>{automationInf[0].comments ? 'Comments' : ''}</span>
                        <span>{automationInf[0].dm ? 'DM' : ''}</span>
                    </div>
                    <div className={styles.singleBottomAutomation}>
                        {automationInf[0].keywords &&
                        automationInf[0].keywords.map((item, index) => (
                            <span key={index}>{item}</span>
                        ))}
                    </div>
                    </div>
                ) : (
                    <div
                    className={styles.automationSelectedEmpty}
                    onClick={() => router.push('/addAutomation')}
                    >
                    <img src="/general/addPostLink.png" alt="" />
                    <h3>Add an Automation</h3>
                    </div>
                )}
                </div>
                <div className={styles.contentAutomation}>
                {automation[0] ? (
                    <div className={styles.contentSingleAutomation} key={automation[0].id}>
                    <div className={styles.singleHeaderAutomation}>
                        <p>{automation[0].title}</p>
                        <span>{automation[0].createdAt}</span>
                    </div>
                    <div className={styles.singleMiddleAutomation}>
                        <span>{automation[0].comments ? 'Comments' : ''}</span>
                        <span>{automation[0].dm ? 'DM' : ''}</span>
                    </div>
                    <div className={styles.singleBottomAutomation}>
                        {automation[0].keywords &&
                        automation[0].keywords.map((item, index) => (
                            <span key={index}>{item}</span>
                        ))}
                    </div>
                    </div>
                ) : (
                    <div
                    className={styles.automationSelectedEmpty}
                    onClick={() => router.push('/addAutomation')}
                    >
                    <img src="/general/addPostLink.png" alt="" />
                    <h3>Add an Automation</h3>
                    </div>
                )}
                </div>
            </div>
            <div className={styles.deliveryPricesStore}>
                <h3>Delivery Prices</h3>
                <div className={styles.contentDeliveryPrices}>
                {deliveryPricesState.map((item, index) => (
                    <div key={index} className={styles.singleCityDeliveryPrice}>
                    <h3>{item.city}</h3>
                    <div className={styles.boxPriceDelivery}>
                        <div className={styles.locationPriceDelivery}>
                        <h3>office</h3>
                        <input
                            type="number"
                            name={`office-${index}`}
                            value={item.office}
                            id={styles.deliveryPriceInput}
                            placeholder="Price"
                            onChange={(e) => handleDeliveryPriceChange(e, index, 'office')}
                        />
                        </div>
                        <div className={styles.locationPriceDelivery}>
                        <h3>home</h3>
                        <input
                            type="number"
                            name={`home-${index}`}
                            value={item.home}
                            id={styles.deliveryPriceInput}
                            placeholder="Price"
                            onChange={(e) => handleDeliveryPriceChange(e, index, 'home')}
                        />

                     {/* <div className={styles.deliveryPricesStore}>
          <h3>Delivery Prices</h3>
          <div className={styles.contentDeliveryPrices}>
            {deliveryPricesState.map((item, index) => (
              <div key={index} className={styles.singleCityDeliveryPrice}>
                <h3>{item.city}</h3>
                <div className={styles.boxPriceDelivery}>
                  <div className={styles.locationPriceDelivery}>
                    <h3>Office</h3>
                    <input
                      type="number"
                      name={`office-${index}`}
                      value={item.office}
                      placeholder="Price"
                      onChange={(e) => handleDeliveryPriceChange(e, index, 'office')}
                    />
                  </div>
                  <div className={styles.locationPriceDelivery}>
                    <h3>Home</h3>
                    <input
                      type="number"
                      name={`home-${index}`}
                      value={item.home}
                      placeholder="Price"
                      onChange={(e) => handleDeliveryPriceChange(e, index, 'home')}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}




                        </div>
                    </div>
                    </div>
                ))}
                </div>
            </div>
            </div>
        </form>
        </div>
    );
    };

    export default AddStoreAi;

    const automationIn = [
    {
        id: 1,
        title: 'delivery',
        createdAt: '11/12/2024',
        comments: true,
        dm: true,
        keywords: ['saha kho', 'wch kyn tama', 'les hommes'],
    },
    ];

    const automationEmpty = [];


