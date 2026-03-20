import React from 'react';

import { MOVIE_LISTS, TOP_LISTS } from '../../constants';
import Cart from './Cart/Cart';
import Delivery from './Delivery/Delivery';
import MovieDetail from './MovieDetail';
import Movies from './Movies';
import MoviesListMain from './MoviesListMain';
import MoviesListTop from './MoviesListTop';
import NameDetail from './NameDetail/NameDetail';

export const routes = [
  {
    path: '/',
    element: <Movies />,
  },
  ...TOP_LISTS.map(el => ({
    path: el.url,
    element: <MoviesListTop />,
  })),
  ...MOVIE_LISTS.map(el => ({
    path: el.url,
    element: <MoviesListMain />,
  })),
  {
    path: '/film/:id',
    element: <MovieDetail />,
  },
  {
    path: '/name/:id',
    element: <NameDetail />,
  },
  {
    path: '/cart',
    element: <Cart />,
  },
  {
    path: '/delivery',
    element: <Delivery />,
  },
];
