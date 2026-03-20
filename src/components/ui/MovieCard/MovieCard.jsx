import classNames from 'classnames';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { addToCart } from '../../../features/cartSlice';
import RatingBadge from '../../common/RatingBadge';

import './movie-card.scss';

export default function MovieCard({ movie }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const pathParts = location.pathname.split('/');
  const lastPathParts = pathParts[pathParts.length - 1];
  const isLastSegmentNumber =
    !isNaN(lastPathParts) && lastPathParts.trim() !== '/';

  const handleAddToCart = e => {
    e.preventDefault();
    dispatch(
      addToCart({
        id: movie.kinopoiskId,
        name: movie.nameRu || movie.nameEn || movie.nameOriginal,
        price: 1000,
        poster: movie.posterUrlPreview,
      }),
    );
  };

  return (
    <div
      className={classNames('movie-card__container', {
        ['movie-card__container_size']: isLastSegmentNumber,
      })}
      key={movie.kinopoiskId}
    >
      <Link to={`/film/${movie.kinopoiskId}`}>
        <div
          className={classNames('movie-card__img-container', {
            ['movie-card__img-container_darkened']: isLastSegmentNumber,
          })}
        >
          <img
            className={classNames('movie-card__img', {
              ['movie-card__img_size']: isLastSegmentNumber,
            })}
            src={movie.posterUrlPreview}
            alt={movie.nameRu}
          />
          {movie.ratingKinopoisk && (
            <RatingBadge rating={movie.ratingKinopoisk} />
          )}
        </div>
      </Link>
      <div>
        <h4
          className={classNames('movie-card__title', {
            ['movie-card__title_size']: isLastSegmentNumber,
          })}
        >
          {movie.nameRu || movie.nameEn || movie.nameOriginal}
        </h4>
        {movie.genres && movie.genres.length > 0 && (
          <p className={'movie-card__genre'}>
            {movie.year + ', '}
            {movie.genres.map(genre => genre.genre).join(', ')}
          </p>
        )}
        <div className="movie-card__price-row">
          <span className="movie-card__price">1000 ₽</span>
          <button className="button button_small" onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
