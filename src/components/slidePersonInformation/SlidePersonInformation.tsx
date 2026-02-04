"use client";
import React from "react";
import { IoIosArrowBack, IoIosArrowForward, IoMdClose } from "react-icons/io";
import Link from "next/link"; // إن أردت استخدام الروابط مع Next.js
import styles from "./slidePersonInformation.module.css";

interface Comment {
  msg: string;
}

interface Order {
  id: number;
  img: string;
  username: string;
  phone?: string;
  product: string;
  color: string;
  quantity: number;
  privilege: string;
  confirmed: number;
  returned: number;
  price: number;
  deliveryPrice: number;
  location: string;
  productImg: string;
  facebookLink?: string;
  instagramLink?: string;
  emailLink?: string;
  comment: Comment[];
}

interface SlidePersonInformationProps {
  order: Order;
  setDetailedPerson: (id: number | null) => void;
}

const SlidePersonInformation = ({ order, setDetailedPerson }: SlidePersonInformationProps) => {
  console.log(order.username);
  return (
    <div className={styles.slidePersonInformation}>
      <div className={styles.headerPersonnelInformation}>
        <div className={styles.userPersonnelInformationHeader}>
          <img src={order.img} alt={order.username} />
          <div className={styles.userNamePersonnelInformation}>
            <h3>{order.username}</h3>
            <p>tel: +213{order.phone || ""}</p>
          </div>
        </div>
        {/* استخدم class بدلاً من id للزر الخاص بالإغلاق */}
        <span className={styles.closeButton} onClick={() => setDetailedPerson(null)}>
          <IoMdClose />
        </span>
      </div>
      <div className={styles.middlePersonnelInformation}>
        <div className={styles.slideDetailedProductOrder}>
          <img src="/general/productTest (2).png" alt="Product" />
          <div className={styles.productInfoWithSlide}>
            <div className={styles.childProductInfoWithSlide}>
              <h3>{order.product}</h3>
              <div className={styles.pChildProductInfoWithSlide}>
                <p>color: {order.color}</p>
                <p>quantity: {order.quantity}</p>
                <p>privilege: {order.privilege}</p>
              </div>
            </div>
            <div className={styles.secondChildProductInfoWithSlide}>
              <h3>
                01<span>/05</span>
              </h3>
              <div className={styles.leftRightSlide}>
                <span>
                  <IoIosArrowBack />
                </span>
                <span>
                  <IoIosArrowForward />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.theDetailsOfProduct}>
          <div className={styles.productProductD}>
            <div className={styles.leftTitleKeyProduct}>
              <img src="/general/customerBehavior.png" alt="Behavior" />
              <h4>customer behavior</h4>
            </div>
            <div className={styles.rightKeyProduct}>
              <span className={styles.confirmed}>{order.confirmed}</span>
              <span className={styles.rejected}>{order.returned}</span>
              <span className={styles.credibility}>
                {Math.round((order.confirmed * 100) / (order.confirmed + order.returned))}%
              </span>
            </div>
          </div>
          <div className={styles.productProductD}>
            <div className={styles.leftTitleKeyProduct}>
              <img src="/general/productPrice.png" alt="Price" />
              <h4>product price</h4>
            </div>
            <div className={styles.rightKeyProduct}>
              <span>{order.price}DA</span>
            </div>
          </div>
          <div className={styles.productProductD}>
            <div className={styles.leftTitleKeyProduct}>
              <img src="/general/deliveryPrice.png" alt="Delivery Price" />
              <h4>delivery price</h4>
            </div>
            <div className={styles.rightKeyProduct}>
              <span>{order.deliveryPrice}DA</span>
            </div>
          </div>
          <div className={styles.productProductD}>
            <div className={styles.leftTitleKeyProduct}>
              <img src="/general/location (2).png" alt="Location" />
              <h4>location</h4>
            </div>
            <div className={styles.rightKeyProduct}>
              <span>{order.location}</span>
            </div>
          </div>
          <div className={styles.productProductLinksSocial}>
            <Link href={order.facebookLink || "#"}>
              <div className={styles.socialMediaLinksCustomer}>
                <img src="/general/facebookEasy.png" alt="facebook" />
                <h4>facebook</h4>
              </div>
            </Link>
            <Link href={order.instagramLink || "#"}>
              <div className={styles.socialMediaLinksCustomer}>
                <img src="/general/instagramEasy.png" alt="instagram" />
                <h4>instagram</h4>
              </div>
            </Link>
            <Link href={order.emailLink || "#"}>
              <div className={styles.socialMediaLinksCustomer}>
                <img src="/general/emailEasy.png" alt="email" />
                <h4>email</h4>
              </div>
            </Link>
          </div>
          <div className={styles.productProductD}>
            <div className={styles.parentLeftTitleKeyProduct}>
              <div className={styles.leftTitleKeyProductNew}>
                <img src="/general/comments.png" alt="Comments" />
                <h4>
                  comments <b className={styles.leftTitleKeyCommentNumber}>({order.comment.length})</b>
                </h4>
              </div>
              <span>
                <img src="/general/commentsDiscover.png" alt="Discover Comments" />
              </span>
            </div>
          </div>
          <div className={styles.actionsAcceptRejectCustomer}>
            <button className={styles.reject}>
              <img src="/general/reject.png" alt="reject" />
              reject
            </button>
            <button className={styles.accept}>
              <img src="/general/confirm.png" alt="confirm" />
              accept
            </button>
          </div>
        </div>
      </div>
      <div className={styles.bottomPersonnelInformation}>
        <hr className={styles.hrBottomPersonnelInformation} />
        <div className={styles.bottomUserChange}>
          <div className={styles.userBottomUserInformation}>
            <img src="/general/testImage.png" alt="user" />
            <h3>{order.username}</h3>
          </div>
          <div className={styles.carouselChangeCustomer}>
            <span>
              <IoIosArrowBack />
            </span>
            <span>
              <IoIosArrowForward />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlidePersonInformation;
