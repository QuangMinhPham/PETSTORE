use web;

show tables ;
SHOW CREATE TABLE users_accounts;
select * from cart;
select * from products;
select * from wishlist;
select * from product_pet_type;
select * from pet_types;
select * from product_categories;

alter table cart
drop foreign key cart_ibfk_2;

truncate table products;

CREATE TABLE Product_Categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    parent_id INT DEFAULT NULL,
    FOREIGN KEY (parent_id) REFERENCES Product_Categories(category_id)
);

CREATE TABLE Pet_Types (
    pet_type_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE Product_Pet_Type (
    product_id INT,
    category_id INT,
    pet_type_id INT,
    FOREIGN KEY (product_id) REFERENCES Products(product_id) on update cascade on delete cascade ,
    FOREIGN KEY (category_id) REFERENCES Product_Categories(category_id) on update cascade ,
    FOREIGN KEY (pet_type_id) REFERENCES Pet_Types(pet_type_id) on update cascade
);
drop table product_pet_type;

alter table product_pet_type
add constraint fk_product_id foreign key (product_id) references products(product_id)

insert pet_types(name)
values ('Dog'),
       ('Cat'),
       ('Fish'),
       ('Bird'),
       ('All'),
       ('Others');

insert product_categories(name)
values('Clothing'),
      ('Foodies'),
      ('Toys'),
      ('Accessories'),
      ('Caring and Hygienic'),
      ('Health and Medicine'),
      ('Barns and Cages'),
      ('Eating Utensils'),
      ('Beauty Products'),
      ('Other Products');

insert into products(product_name, price, product_linkImage)
values ('')


select products.product_id , Product_Categories.category_id
     , Product_Categories.name, Pet_Types.pet_type_id, Pet_Types.name
from products
join Product_Pet_Type on products.product_id = Product_Pet_Type.product_id
join product_categories on Product_Pet_Type.category_id = Product_Categories.category_id
join pet_types on Product_Pet_Type.pet_type_id = Pet_Types.pet_type_id;


select products.product_id , Product_Categories.category_id
     , Product_Categories.name, Pet_Types.pet_type_id, Pet_Types.name
from products
join Product_Pet_Type on products.product_id = Product_Pet_Type.product_id
join product_categories on Product_Pet_Type.category_id = Product_Categories.category_id
join pet_types on Product_Pet_Type.pet_type_id = Pet_Types.pet_type_id
where Product_Pet_Type.category_id=1
;

select products.product_id, product_name, product_linkImage, price
from products
join product_pet_type on products.product_id = Product_Pet_Type.product_id
join product_categories on product_pet_type.category_id = product_categories.category_id
where Product_Pet_Type.category_id=1;

# INSERT INTO products (product_name, price, product_linkImage, description, quantityInStock)

insert into product_pet_type(category_id,pet_type_id)