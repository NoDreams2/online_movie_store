import AnimationIcon from '@mui/icons-material/Animation';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import DiscountIcon from '@mui/icons-material/Discount';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MovieIcon from '@mui/icons-material/Movie';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SecurityIcon from '@mui/icons-material/Security';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { addToCart } from '../../../features/cartSlice';
import { useGetFilmsTopQuery } from '../../../services/kinopoiskApi';
import ErrorMessage from '../../ui/ErrorMessage/ErrorMessage';
import Loader from '../../ui/Loader/Loader';

import './movies.scss';

export default function Movies() {
  const dispatch = useDispatch();

  const {
    data: popularData,
    isLoading,
    error,
  } = useGetFilmsTopQuery({
    type: 'TOP_POPULAR_MOVIES',
    page: 1,
  });

  const { data: bestData } = useGetFilmsTopQuery({
    type: 'TOP_250_MOVIES',
    page: 1,
  });

  const handleAddToCart = movie => {
    dispatch(
      addToCart({
        id: movie.kinopoiskId,
        name: movie.nameRu || movie.nameEn || movie.nameOriginal,
        price: 1000,
        poster: movie.posterUrlPreview,
      }),
    );
  };

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message="Не удалось загрузить фильмы" />;

  const popularMovies = popularData?.items?.slice(0, 8) || [];
  const bestMovies = bestData?.items?.slice(0, 4) || [];

  const PROMO_CODE = 'FILMORA20';

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content-main">
            <h1 className="hero__title">
              Фильмы на любой вкус
              <span className="hero__title-accent">на DVD и Blu-ray</span>
            </h1>
            <p className="hero__subtitle">
              Тысячи фильмов и сериалов в коллекции. Оригинальные диски с
              доставкой по всей России.
            </p>
            <div className="hero__buttons">
              <Link to="/films" className="btn btn--primary">
                <PlayArrowIcon />В каталог
              </Link>
              <Link to="/popular" className="btn btn--outline">
                Популярное
              </Link>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-number">10 000+</span>
                <span className="hero__stat-label">дисков</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-number">500+</span>
                <span className="hero__stat-label">новинок</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-number">50 000+</span>
                <span className="hero__stat-label">клиентов</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__bg">
          <div className="hero__overlay"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Почему выбирают нас</h2>
          <div className="features__grid">
            <div className="feature">
              <div className="feature__icon">
                <LocalShippingIcon />
              </div>
              <h3 className="feature__title">Быстрая доставка</h3>
              <p className="feature__text">
                Доставляем по всей России от 2 дней. Бесплатная доставка от 3000
                ₽.
              </p>
            </div>
            <div className="feature">
              <div className="feature__icon">
                <SecurityIcon />
              </div>
              <h3 className="feature__title">Оригинальные диски</h3>
              <p className="feature__text">
                Только лицензионные DVD и Blu-ray. Гарантия качества.
              </p>
            </div>
            <div className="feature">
              <div className="feature__icon">
                <CreditCardIcon />
              </div>
              <h3 className="feature__title">Удобная оплата</h3>
              <p className="feature__text">
                Карты, электронные кошельки, наложенный платеж.
              </p>
            </div>
            <div className="feature">
              <div className="feature__icon">
                <MovieIcon />
              </div>
              <h3 className="feature__title">Blu-ray и DVD</h3>
              <p className="feature__text">
                Огромный выбор фильмов на всех носителях. Коллекционные издания.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Banner Section */}
      <section className="promo">
        <div className="container">
          <div className="promo__content">
            <div className="promo__info">
              <span className="promo__badge">Промокод</span>
              <h2 className="promo__title">-20% на первую покупку</h2>
              <p className="promo__text">
                Используйте промокод при оформлении заказа в корзине
              </p>
              <div className="promo__code">
                <span className="promo__code-text">{PROMO_CODE}</span>
                <button
                  className="promo__copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(PROMO_CODE);
                    alert('Промокод скопирован!');
                  }}
                >
                  Скопировать
                </button>
              </div>
            </div>
            <div className="promo__image">
              <DiscountIcon className="promo__icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Links */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Навигация по каталогу</h2>
          <div className="categories__grid">
            <Link to="/films" className="category-card">
              <MovieIcon className="category-card__icon" />
              <h3 className="category-card__title">Фильмы</h3>
              <p className="category-card__text">
                Тысячи фильмов на любой вкус
              </p>
            </Link>

            <Link to="/serials" className="category-card">
              <LiveTvIcon className="category-card__icon" />
              <h3 className="category-card__title">Сериалы</h3>
              <p className="category-card__text">Лучшие сериалы всех времён</p>
            </Link>

            <Link to="/cartoons" className="category-card">
              <AnimationIcon className="category-card__icon" />
              <h3 className="category-card__title">Мультфильмы</h3>
              <p className="category-card__text">Для детей и взрослых</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Movies Section */}
      <section className="movies-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Популярные фильмы</h2>
              <p className="section-subtitle">Выбор наших покупателей</p>
            </div>
            <Link to="/popular" className="section-link">
              Смотреть все
              <TrendingUpIcon />
            </Link>
          </div>

          <div className="movies-grid">
            {popularMovies.map(movie => (
              <div key={movie.kinopoiskId} className="movie-card">
                <Link
                  to={`/film/${movie.kinopoiskId}`}
                  className="movie-card__link"
                >
                  <div className="movie-card__poster">
                    <img
                      src={movie.posterUrlPreview}
                      alt={movie.nameRu || movie.nameEn}
                      onError={e => {
                        e.target.src =
                          'https://via.placeholder.com/300x450?text=No+Poster';
                      }}
                    />
                    {movie.ratingKinopoisk && (
                      <div className="movie-card__rating">
                        <StarIcon />
                        <span>{movie.ratingKinopoisk.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                  <div className="movie-card__info">
                    <h3 className="movie-card__title">
                      {movie.nameRu || movie.nameEn}
                    </h3>
                    <p className="movie-card__year">{movie.year}</p>
                  </div>
                </Link>
                <div className="movie-card__footer">
                  <span className="movie-card__price">
                    {movie.price || 1000} ₽
                  </span>
                  <button
                    className="btn btn--small btn--primary"
                    onClick={() => handleAddToCart(movie)}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Movies Section */}
      {bestMovies.length > 0 && (
        <section className="top-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Топ-250 Кинопоиска</h2>
                <p className="section-subtitle">Лучшие фильмы на дисках</p>
              </div>
              <Link to="/best" className="section-link">
                Смотреть все
                <TrendingUpIcon />
              </Link>
            </div>

            <div className="top-grid">
              {bestMovies.map((movie, index) => (
                <div key={movie.kinopoiskId} className="top-card">
                  <div className="top-card__number">{index + 1}</div>
                  <Link
                    to={`/film/${movie.kinopoiskId}`}
                    className="top-card__link"
                  >
                    <img
                      src={movie.posterUrlPreview}
                      alt={movie.nameRu || movie.nameEn}
                      className="top-card__poster"
                      onError={e => {
                        e.target.src =
                          'https://via.placeholder.com/80x120?text=No+Poster';
                      }}
                    />
                    <div className="top-card__info">
                      <h4 className="top-card__title">
                        {movie.nameRu || movie.nameEn}
                      </h4>
                      <p className="top-card__year">{movie.year}</p>
                      <div className="top-card__rating">
                        <StarIcon />
                        <span>
                          {movie.ratingKinopoisk?.toFixed(1) || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </Link>
                  <button
                    className="top-card__btn"
                    onClick={() => handleAddToCart(movie)}
                  >
                    <span>Купить</span>
                    <span>{movie.price || 1000} ₽</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="reviews">
        <div className="container">
          <h2 className="section-title">Отзывы наших клиентов</h2>
          <p className="section-subtitle">Более 50 000 довольных покупателей</p>

          <div className="reviews__grid">
            <div className="review">
              <div className="review__header">
                <div className="review__avatar">АП</div>
                <div>
                  <h4 className="review__name">Алексей Петров</h4>
                  <div className="review__stars">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="star star--filled" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="review__text">
                "Отличный магазин! Большой выбор дисков, быстрая доставка. Уже
                купил больше 20 фильмов, все оригинальные."
              </p>
            </div>

            <div className="review">
              <div className="review__header">
                <div className="review__avatar">ЕС</div>
                <div>
                  <h4 className="review__name">Екатерина Смирнова</h4>
                  <div className="review__stars">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="star star--filled" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="review__text">
                "Купила несколько дисков в подарок. Качество отличное, упаковка
                надёжная. Буду заказывать ещё!"
              </p>
            </div>

            <div className="review">
              <div className="review__header">
                <div className="review__avatar">МИ</div>
                <div>
                  <h4 className="review__name">Михаил Иванов</h4>
                  <div className="review__stars">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="star star--filled" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="review__text">
                "Коллекционирую фильмы на Blu-ray. Здесь огромный выбор, цены
                приятные, доставка быстрая. Рекомендую!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta__content">
            <h2 className="cta__title">Пополните свою коллекцию</h2>
            <p className="cta__text">Тысячи фильмов на дисках уже ждут вас</p>
            <Link to="/films" className="btn btn--primary btn--large">
              <NewReleasesIcon />
              Перейти к каталогу
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
