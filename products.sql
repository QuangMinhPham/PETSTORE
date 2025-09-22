create table products
(
    product_id        int auto_increment
        primary key,
    product_name      varchar(255)                                                                                                                                                                                                                                                             not null,
    price             decimal(10, 2)                                                                                                                                                                                                                                                           not null,
    product_linkImage varchar(255) default 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fvi.pngtree.com%2Ffreepng%2Fcry-cloud-vector_9192557.html&psig=AOvVaw0Bk_kf0YCDf2Q9BQEHqAnq&ust=1729839452763000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCNjC8rC4pokDFQAAAAAdAAAAABAI' not null,
    description       varchar(255)                                                                                                                                                                                                                                                             null,
    quantityInStock   int          default 1                                                                                                                                                                                                                                                   not null,
    quantitySaled     int          default 0                                                                                                                                                                                                                                                   not null
);

INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (1, 'PetHoodies', 20.20, 'images/item1.jpg', null, 1, 0);
INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (2, 'DogHoodies', 24.68, 'images/item2.jpg', null, 1, 0);
INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (3, 'Clothes1', 15.00, 'images/item3.jpg', null, 1, 0);
INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (4, 'Clothes2', 27.99, 'images/item4.jpg', null, 1, 0);
INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (5, 'Clothes3', 50.75, 'images/item5.jpg', null, 1, 0);
INSERT INTO web.products (product_id, product_name, price, product_linkImage, description, quantityInStock, quantitySaled) VALUES (6, 'Clothes4', 28.00, 'images/item6.jpg', null, 1, 0);
