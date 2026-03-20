import React from 'react';

import './delivery.scss';

export default function Delivery() {
  return (
    <div className="delivery">
      <h1 className="delivery__title">Условия доставки</h1>
      <div className="delivery__content">
        <p>Мы осуществляем доставку по всей России.</p>
        <h3>Способы доставки:</h3>
        <ul>
          <li>Курьером по Москве – 1-2 дня, 300 ₽</li>
          <li>Почтой России – 5-10 дней, 200 ₽</li>
          <li>Самовывоз (Москва, ул. Примерная, д.1) – бесплатно</li>
        </ul>
        <h3>Сроки доставки:</h3>
        <p>Товары отправляются в течение 1-2 рабочих дней после оплаты.</p>
        <h3>Оплата:</h3>
        <p>Наличными курьеру или банковской картой на сайте.</p>
      </div>
    </div>
  );
}
