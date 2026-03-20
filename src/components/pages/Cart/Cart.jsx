import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from '../../../features/cartSlice';

import './cart.scss';

const PROMO_CODE = 'FILMORA20';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const [promoInput, setPromoInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discount = discountApplied ? subtotal * 0.2 : 0;
  const total = subtotal - discount;

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = id => {
    dispatch(removeFromCart(id));
  };

  const handleClear = () => {
    if (window.confirm('Очистить корзину?')) {
      dispatch(clearCart());
      setDiscountApplied(false);
      setPromoInput('');
    }
  };

  const handleApplyPromo = () => {
    if (promoInput.toUpperCase() === PROMO_CODE) {
      setDiscountApplied(true);
      setErrorMessage('');
    } else {
      setErrorMessage('Неверный промокод');
      setDiscountApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart cart--empty">
        <ShoppingCartIcon className="cart__empty-icon" />
        <h2 className="cart__empty-title">Корзина пуста</h2>
        <p className="cart__empty-text">Добавьте фильмы из каталога</p>
        <Link to="/films" className="btn btn--primary">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart__title">Корзина</h1>

        <div className="cart__content">
          <div className="cart__items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <Link to={`/film/${item.id}`} className="cart-item__link">
                  <img
                    src={item.poster}
                    alt={item.name}
                    className="cart-item__poster"
                    onError={e => {
                      e.target.src =
                        'https://via.placeholder.com/80x120?text=No+Poster';
                    }}
                  />
                </Link>

                <div className="cart-item__info">
                  <Link to={`/film/${item.id}`} className="cart-item__name">
                    {item.name}
                  </Link>
                  <div className="cart-item__price">{item.price} ₽</div>

                  <div className="cart-item__actions">
                    <button
                      className="cart-item__quantity-btn"
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span className="cart-item__quantity">{item.quantity}</span>
                    <button
                      className="cart-item__quantity-btn"
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                    <button
                      className="cart-item__remove-btn"
                      onClick={() => handleRemove(item.id)}
                      title="Удалить"
                    >
                      <DeleteIcon />
                    </button>
                  </div>
                </div>

                <div className="cart-item__total">
                  {item.price * item.quantity} ₽
                </div>
              </div>
            ))}

            <button className="cart__clear-btn" onClick={handleClear}>
              Очистить корзину
            </button>
          </div>

          <div className="cart__summary">
            <h3 className="cart__summary-title">Ваш заказ</h3>

            <div className="cart__promo">
              <input
                type="text"
                className="cart__promo-input"
                placeholder="Введите промокод"
                value={promoInput}
                onChange={e => setPromoInput(e.target.value)}
              />
              <button className="cart__promo-btn" onClick={handleApplyPromo}>
                Применить
              </button>
              {errorMessage && (
                <p className="cart__promo-error">{errorMessage}</p>
              )}
              {discountApplied && (
                <p className="cart__promo-success">
                  Промокод применён! Скидка 20%
                </p>
              )}
            </div>

            <div className="cart__summary-row">
              <span>Товары ({items.length})</span>
              <span>{subtotal} ₽</span>
            </div>

            {discountApplied && (
              <div className="cart__summary-row cart__summary-row--discount">
                <span>Скидка 20%</span>
                <span>-{Math.round(discount)} ₽</span>
              </div>
            )}

            <div className="cart__summary-row cart__summary-row--total">
              <span>Итого</span>
              <span className="cart__summary-total">
                {discountApplied && (
                  <span className="cart__summary-old-price">
                    {Math.round(subtotal)} ₽
                  </span>
                )}
                <span className="cart__summary-new-price">
                  {Math.round(total)} ₽
                </span>
              </span>
            </div>

            <button className="btn btn--primary btn--large cart__checkout-btn">
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
