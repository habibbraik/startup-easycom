"use client"
import React, { useEffect, useState,useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "../inputFields/Input";
import styles from "./addProductCom.module.css";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { v4 } from "uuid";
import { useCreateAutomation } from "@/hooks/use-automations";



const AddProductCom = ({product}) => {
  console.log(product,'kdkd')
  const router = useRouter();
  const formRef = useRef();
  const [selectedCard1, setSelectedCard1] = useState(null);
  const [selectedCard2, setSelectedCard2] = useState(null);

  const [automationItems, setAutomationItems] = useState(product?.data?.automations[0]  || {});
  const [automationItems2, setAutomationItems2] = useState(product?.data?.automations[1] || {});


  const navigateToAddPostLink = () => {
    router.push(`/home/productsAi/${product.data.id}/posts`);
  };

  const navigateToAddAutomation = (divNumber) => {
    router.push(`/home/productsAi/${product.data.id}/${divNumber}`);
  };

  // استرجاع البيانات من localStorage عند تحميل المكون
  useEffect(() => {
    const storedCard1 = JSON.parse(localStorage.getItem("selectedCard1"));
    const storedCard2 = JSON.parse(localStorage.getItem("selectedCard2"));
    setSelectedCard1(storedCard1 || null);
    setSelectedCard2(storedCard2 || null);
  }, []);

useEffect(() => {
  setAutomationItems(product.data.automations[0] || {});
  setAutomationItems2(product.data.automations[1] || {});
}, [product.data.automations]);

  const [formData, setFormData] = useState(product.data);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success("Product created")
      } else {
        throw new Error(data.error || "Unknown error")
      }
    } catch (err) {
      console.error(err)
      toast.error("Error creating product")
    }
  }

  const mutationId = useMemo(() => v4(), [])
  const { isPending, mutate } = useCreateAutomation(product.data.id,mutationId)

  return (
    <div className={styles["add-product-container"]}>
      <form onSubmit={handleSubmit} className={styles["form-container"]}>
        <div className={styles["header-form-container"]}>
          <div className={styles["mainTitlePages"]}>
          <Link href="/productsAi">
  <div className={styles["mainTitleArrowBack"]}>
    <img src="/general/Arrow 8.png" alt="Back" />
  </div>
</Link>

            <h1>add product</h1>
          </div>
          <Button type="submit" id="unlessSmallScreenAddProduct">
            save
          </Button>
        </div>
        <div className={styles["left-section"]}>
          <div className={styles["oppositeTwoInputs"]}>
            <div className={styles["firstTwoLeftInputs"]}>
              <Input
                className={styles["input-group"]}
                label="Name of product"
                type="text"
                placeholder="Name of product"
                value={formData.name}
                id={styles["inputs-group-input"]}
                name="name"
                onChange={handleChange}
              />
              <div className={styles["input-group"]}>
                <label>Sinister features</label>
                <textarea
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  placeholder="Sinister features"
                  id={styles.sinisterFeatures}
                ></textarea>
              </div>
            </div>
            <div className={styles["firstTwoLeftInputs"]}>
              <div className={styles["input-group"]}>
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  id={styles.descriptionInputGroup}
                ></textarea>
              </div>
            </div>
          </div>
          <div className={styles["oppositeTwoInputs"]}>
            <div className={styles["input-group"]}>
              <label>Comparison with competitors</label>
              <textarea
                name="competitors"
                value={formData.competitors}
                onChange={handleChange}
                placeholder="Comparison with competitors"
                id={styles["competitors-textarea"]}
              ></textarea>
            </div>
            <div className={styles["input-group"]}>
              <label>Product Type</label>
              <textarea
                name="type"
                value={formData.type}
                onChange={handleChange}
                placeholder="Product Type"
                id={styles["productType-textarea"]}
              />
            </div>
          </div>
          <div className={styles["oppositeTwoInputs"]}>
            <Input
              className={styles["input-group"]}
              label="Price of product"
              type="text"
              placeholder="Price of product"
              id={styles["inputs-group-input"]}
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
            <Input
              className={styles["input-group"]}
              label="Link of landing page"
              type="text"
              placeholder="Link of landing page"
              id={styles["inputs-group-input"]}
              name="linkOfLanding"
              value={formData.linkOfLanding}
              onChange={handleChange}
            />
          </div>
          <div className={styles["oppositeTwoInputs"]}>
            <div className={styles["input-group"]}>
              <label>product post</label>
              <div className={styles["parent-product-post"]}>
                <div
                  className={styles["product-post"]}
                  onClick={() => navigateToAddPostLink(1)}
                >
                  {selectedCard1 ? (
                    <div className={styles["contentPostLinkAddCard"]}>
                      <div
                        className={styles["cardSelectedLinked"]}
                        key={selectedCard1.id}
                      >
                        <div className={styles["cardSelectedLinkedHeader"]}>
                          <p>{selectedCard1.desc}</p>
                          <span>{selectedCard1.createdAt}</span>
                        </div>
                        <div className={styles["middleCardSelectedLinked"]}>
                          <img src={selectedCard1.img} alt="" />
                          <div
                            className={styles["twoImgsMiddleCardSelectedLinked"]}
                          >
                            <img src={selectedCard1.img1} alt="" />
                            <img src={selectedCard1.img2} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={styles["addPostLinkEmpty"]}>
                      <img src="/general/addPostLink.png" alt="addPostLink" />
                      <p>add post link</p>
                    </div>
                  )}
                </div>
                <div className={styles["product-post"]}>
                  <div
                    className={styles["product-post"]}
                    onClick={() => navigateToAddPostLink(2)}
                  >
                    {selectedCard2 ? (
                      <div className={styles["contentPostLinkAddCard"]}>
                        <div
                          className={styles["cardSelectedLinked"]}
                          key={selectedCard2.id}
                        >
                          <div className={styles["cardSelectedLinkedHeader"]}>
                            <p>{selectedCard2.desc}</p>
                            <span>{selectedCard2.createdAt}</span>
                          </div>
                          <div className={styles["middleCardSelectedLinked"]}>
                            <img src={selectedCard2.img} alt="" />
                            <div
                              className={
                                styles["twoImgsMiddleCardSelectedLinked"]
                              }
                            >
                              <img src={selectedCard2.img1} alt="" />
                              <img src={selectedCard2.img2} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={styles["addPostLinkEmpty"]}>
                        <img src="/general/addPostLink.png" alt="addPostLink" />
                        <p>add post link</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["input-group"]}>
              <label>product type</label>
              <div className={styles["parent-product-type"]}>
            {!automationItems?.id ?(
               <div
                  className={`${styles["product-type"]} ${styles["theLargeOne"]}`}
                  onClick={
() =>{
                      mutate({
          name: 'Untitled',
          id: mutationId,
          createdAt: new Date(),
          keywords: [],
        },{
        onSuccess: () => {
          // ينفّذ router.refresh() بالكامل لتحديث props
          router.refresh();
        }})

      }
                }

                >
                  {automationItems[0] ? (
                    <div className={styles["contentAutomationType"]}>
                      <div
                        className={styles["automationSelected"]}
                        key={automationItems[0]?.id}
                      >
                        <div
                          className={styles["automationSelectedLinkedHeader"]}
                        >
                          <p>{automationItems[0].title}</p>
                          <span>{automationItems[0].createdAt}</span>
                        </div>
                        <div className={styles["middleAutomationSelected"]}>
                          <span>
                            {automationItems[0].comments ? "Comments" : ""}
                          </span>
                          <span>
                            {automationItems[0].dm ? "DM" : ""}
                          </span>
                        </div>
                        <div
                          className={styles["bottomAutomationSelectedLinked"]}
                        >
                          {automationItems.length > 0 &&
                            automationItems[0].keywords.length > 0 &&
                            automationItems[0].keywords.map((element, index) => (
                              <span key={index} className={styles["keywordsItem"]}>
                                {element}
                              </span>
                            ))}
                        </div>
                      </div>
                    </div>
                  ) : (

                    <div
                    aria-disabled={isPending}
                    className={styles["addAutomationEmpty"]}>
                      <img src="/general/addPostLink.png" alt="addPostLink" />
                      <p>add an automation</p>
                    </div>
                  )}
                </div>
):(
    <div
                  className={`${styles["product-type"]} ${styles["theLargeOne"]}`}
                  onClick={() =>{ navigateToAddAutomation(automationItems?.id)
      }
                  }

                >
                  {automationItems[0] ? (
                    <div className={styles["contentAutomationType"]}>
                      <div
                        className={styles["automationSelected"]}
                        key={automationItems[0].id}
                      >
                        <div
                          className={styles["automationSelectedLinkedHeader"]}
                        >
                          <p>{automationItems[0].title}</p>
                          <span>{automationItems[0].createdAt}</span>
                        </div>
                        <div className={styles["middleAutomationSelected"]}>
                          <span>
                            {automationItems[0].comments ? "Comments" : ""}
                          </span>
                          <span>
                            {automationItems[0].dm ? "DM" : ""}
                          </span>
                        </div>
                        <div
                          className={styles["bottomAutomationSelectedLinked"]}
                        >
                          {automationItems.length > 0 &&
                            automationItems[0].keywords.length > 0 &&
                            automationItems[0].keywords.map((element, index) => (
                              <span key={index} className={styles["keywordsItem"]}>
                                {element}
                              </span>
                            ))}
                        </div>
                      </div>
                    </div>
                  ) : (

                    <div
                    aria-disabled={isPending}
                    className={styles["addAutomationEmpty"]}>
                      <img src="/general/addPostLink.png" alt="addPostLink" />
                      <p>Edit an automation</p>
                    </div>
                  )}
                </div>
)
                }
              </div>
           {!automationItems2?.id ?(
               <div
                className={styles["product-type"]}
                onClick={() => {
                      mutate({
          name: 'Untitled',
          id: mutationId,
          createdAt: new Date(),
          keywords: [],
        },{
        onSuccess: () => {
          // ينفّذ router.refresh() بالكامل لتحديث props
          router.refresh();
        }})
          }
    }

              >
                {automationItems2[0] ? (
                  <div className={styles["contentAutomationType"]}>
                    <div
                      className={styles["automationSelected"]}
                      key={automationItems2[0].id}
                    >
                      <div className={styles["automationSelectedLinkedHeader"]}>
                        <p>{automationItems2[0].title}</p>
                        <span>{automationItems2[0].createdAt}</span>
                      </div>
                      <div className={styles["middleAutomationSelected"]}>
                        <span>
                          {automationItems2[0].comments ? "Comments" : ""}
                        </span>
                        <span>
                          {automationItems2[0].dm ? "DM" : ""}
                        </span>
                      </div>
                      <div className={styles["bottomAutomationSelectedLinked"]}>
                        {automationItems2.length > 0 &&
                          automationItems2[0].keywords.length > 0 &&
                          automationItems2[0].keywords.map((element, index) => (
                            <span
                              key={index}
                              className={styles["keywordsItem"]}
                            >
                              {element}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles["addAutomationEmpty"]}>
                    <img src="/general/addPostLink.png" alt="addPostLink" />
                    <p>add an automation</p>
                  </div>
                )}
              </div>
              ):(
                 <div
                className={styles["product-type"]}
                onClick={() => { navigateToAddAutomation(automationItems2?.id)
      }}

              >
                {automationItems2[0] ? (
                  <div className={styles["contentAutomationType"]}>
                    <div
                      className={styles["automationSelected"]}
                      key={automationItems2[0].id}
                    >
                      <div className={styles["automationSelectedLinkedHeader"]}>
                        <p>{automationItems2[0].title}</p>
                        <span>{automationItems2[0].createdAt}</span>
                      </div>
                      <div className={styles["middleAutomationSelected"]}>
                        <span>
                          {automationItems2[0].comments ? "Comments" : ""}
                        </span>
                        <span>
                          {automationItems2[0].dm ? "DM" : ""}
                        </span>
                      </div>
                      <div className={styles["bottomAutomationSelectedLinked"]}>
                        {automationItems2.length > 0 &&
                          automationItems2[0].keywords.length > 0 &&
                          automationItems2[0].keywords.map((element, index) => (
                            <span
                              key={index}
                              className={styles["keywordsItem"]}
                            >
                              {element}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles["addAutomationEmpty"]}>
                    <img src="/general/addPostLink.png" alt="addPostLink" />
                    <p>Edit an automation</p>
                  </div>
                )}
              </div>
              )
            }
            </div>
          </div>
        </div>
        <button type="submit" id="submitSmallScreenAddProduct">
          Save
        </button>
      </form>
    </div>
  );
};

export default AddProductCom;

// const automationInf1 = [
//   // مثال: يمكنك فك التعليق وإضافة بيانات تجريبية
//   // {
//   //   id: 1,
//   //   title: "t-shirt",
//   //   comments: true,
//   //   dm: true,
//   //   keywords: [
//   //     "hello", "hey there", "not yet",
//   //   ],
//   //   createdAt: "11/12/2024",
//   // },
// ];

// const automationInf2 = [
//   // {
//   //   id: 1,
//   //   title: "mouse",
//   //   comments: true,
//   //   dm: true,
//   //   keywords: [
//   //     "hello", "hey there"
//   //   ],
//   //   createdAt: "11/12/2024",
//   // },
// ];
