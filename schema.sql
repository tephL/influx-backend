CREATE DATABASE shop_db;

CREATE TABLE roles(
    role_id SERIAL, 
    name VARCHAR, 

    CONSTRAINT pk_role PRIMARY KEY (role_id) 
);

CREATE TABLE users(
    user_id SERIAL,
    email VARCHAR NOT NULL,
    hashed_password VARCHAR NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    archived_at TIMESTAMPTZ,
    role_id INT,

    CONSTRAINT pk_user PRIMARY KEY(user_id), 
    CONSTRAINT uq_email UNIQUE (email), 
    CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

CREATE TABLE products(
    product_id SERIAL, 
    name VARCHAR NOT NULL, 
    price NUMERIC NOT NULL, 
    created_at TIMESTAMPTZ DEFAULT NOW(),
    archived_at TIMESTAMPTZ,
    user_id INT,

    CONSTRAINT pk_product PRIMARY KEY (product_id),
    CONSTRAINT fk_product_user FOREIGN KEY (user_id)
        REFERENCES users(user_id)
);
