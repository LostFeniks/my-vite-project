import React, { Component } from 'react';

class ShopItemClass extends Component {
  render() {
    const { brand, title, description, descriptionFull, price, currency, image } = this.props.item;
    const formattedPrice = price.toFixed(2);

    return (
      <div className="main-content">
        <div className="product-wrapper">
          {/* Изображение слева */}
          <div className="product-image">
            <img src={image || '/item-blue.jpg'} alt={title} />
          </div>
          
          {/* Информация о товаре справа */}
          <div className="product-info">
            <h2>{brand}</h2>
            <h1>{title}</h1>
            <h3>{description}</h3>
            <div className="description">
              {descriptionFull}
            </div>
            <div className="highlight-window mobile">
              <div className="highlight-overlay"></div>
            </div>
            <div className="divider"></div>
            <div className="purchase-info">
              <div className="price">{currency}{formattedPrice}</div>
              <button>Добавить в корзину</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ShopItemClass;