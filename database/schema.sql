DROP TABLE IF EXISTS providers;

CREATE TABLE providers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  city VARCHAR(50) NOT NULL,
  rating NUMERIC(2,1) CHECK (rating >= 0 AND rating <= 5),
  price_from INTEGER CHECK (price_from >= 0),
  phone VARCHAR(10) NOT NULL
);
