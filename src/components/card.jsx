import { FaStar } from "react-icons/fa";
import { TbShoppingBagPlus } from "react-icons/tb";

function Card( { url, nowPrice, orginalPrice, monthPrice, info } ) {
  return (
    <>
      <div className="card">
        <div className="card_img">
          <img
            src={url}
            alt=""
          />
        </div>
        <h3>{nowPrice} sum</h3>
        <h4>{orginalPrice} sum</h4>
        <mark>{monthPrice} sum/month</mark>
        <p className="info">
          {info}
        </p>

        <p className="comment">
          <FaStar /> <strong>4.8</strong> 665 comments{" "}
        </p>
        <button className="korzika">
          <TbShoppingBagPlus />
          korzinka
        </button>
      </div>
    </>
  );
}

export default Card;
