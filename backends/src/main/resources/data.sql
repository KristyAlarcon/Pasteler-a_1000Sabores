INSERT IGNORE INTO categoria (id, nombre) VALUES
(1, 'Tortas Cuadradas'),
(2, 'Tortas Circulares'),
(3, 'Postres Individuales'),
(4, 'Productos Sin Azúcar'),
(5, 'Pastelería Tradicional'),
(6, 'Productos Sin Gluten'),
(7, 'Productos Vegana'),
(8, 'Tortas Especiales');

INSERT IGNORE INTO producto (codigo, nombre, tipo, precio, descripcion, icono, categoria_id) VALUES
('TC001', 'Torta Cuadrada de Chocolate', 'cuadrada', 45000, 'Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.', 'cake', 1),
('TC002', 'Torta Cuadrada de Frutas', 'cuadrada', 50000, 'Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.', 'cake', 1),
('TT001', 'Torta Circular de Vainilla', 'circular', 40000, 'Bizcocho de vainilla clásico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasión.', 'cake', 2),
('TT002', 'Torta Circular de Manjar', 'circular', 42000, 'Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos.', 'cake', 2),
('PI001', 'Mousse de Chocolate', 'individual', 5000, 'Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.', 'icecream', 3),
('PI002', 'Tiramisú Clásico', 'individual', 5500, 'Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.', 'icecream', 3),
('PSA001', 'Torta Sin Azúcar de Naranja', NULL, 48000, 'Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables.', 'eco', 4),
('PSA002', 'Cheesecake Sin Azúcar', NULL, 47000, 'Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.', 'eco', 4),
('PT001', 'Empanada de Manzana', NULL, 3000, 'Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.', 'bakery_dining', 5),
('PT002', 'Tarta de Santiago', NULL, 6000, 'Tradicional tarta española hecha con almendras, azúcar y huevos, una delicia para los amantes de los postres clásicos.', 'bakery_dining', 5),
('PG001', 'Brownie Sin Gluten', NULL, 4000, 'Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor.', 'grain', 6),
('PG002', 'Pan Sin Gluten', NULL, 3500, 'Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.', 'grain', 6),
('PV001', 'Torta Vegana de Chocolate', NULL, 50000, 'Torta de chocolate húmeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos.', 'spa', 7),
('PV002', 'Galletas Veganas de Avena', NULL, 4500, 'Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.', 'spa', 7),
('TE001', 'Torta Especial de Cumpleaños', NULL, 55000, 'Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.', 'celebration', 8),
('TE002', 'Torta Especial de Boda', NULL, 60000, 'Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.', 'celebration', 8);

INSERT IGNORE INTO usuario (id_usuario, nombre, apellido, run, fecha_nacimiento, correo, password, codigo_promocional, es_estudiante_duoc, descuento, rol) VALUES
(1, 'Administrador', 'Mil Sabores', '11.111.111-1', '1990-01-01', 'admin@milsabores.cl', '$2a$10$lZRO1PVJxH.oE6Kh.LcBHuBXN7CvkOMud7DidyVexci.YUAKNo/l2', NULL, false, 0, 'ADMIN');
