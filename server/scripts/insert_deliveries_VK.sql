INSERT INTO deliveries VALUES
--VK
('43112b36-7f63-11f1-abeb-e43d1aa285d6','ceskaPostaBalikovna','0f18a066-e062-40b4-b45a-7189543fb716'),
('430dad03-7f63-11f1-abeb-e43d1aa285d6','pplParcelshop','0f18a066-e062-40b4-b45a-7189543fb716'),
('430dac6e-7f63-11f1-abeb-e43d1aa285d6','ppl','0f18a066-e062-40b4-b45a-7189543fb716'),
('43113202-7f63-11f1-abeb-e43d1aa285d6','custom','0f18a066-e062-40b4-b45a-7189543fb716'),
('430cf515-7f63-11f1-abeb-e43d1aa285d6','vlastniVydejniMista','0f18a066-e062-40b4-b45a-7189543fb716'),
('430cf05b-7f63-11f1-abeb-e43d1aa285d6','balikovnaNaAdresu','0f18a066-e062-40b4-b45a-7189543fb716'),
-- FS
('70717aa0-7f63-11f1-87e9-e43d1aa285d6','ceskaPostaBalikovna','7f51c5ab-612e-46d2-b8ce-43c99b8775a6'),
('7071796f-7f63-11f1-87e9-e43d1aa285d6','pplParcelshop','7f51c5ab-612e-46d2-b8ce-43c99b8775a6'),
('707178d1-7f63-11f1-87e9-e43d1aa285d6','ppl','7f51c5ab-612e-46d2-b8ce-43c99b8775a6'),
('70717b37-7f63-11f1-87e9-e43d1aa285d6','custom','7f51c5ab-612e-46d2-b8ce-43c99b8775a6'),
('70715488-7f63-11f1-87e9-e43d1aa285d6','vlastniVydejniMista','7f51c5ab-612e-46d2-b8ce-43c99b8775a6'),
('70712aec-7f63-11f1-87e9-e43d1aa285d6','balikovnaNaAdresu','7f51c5ab-612e-46d2-b8ce-43c99b8775a6')


PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=pckg_scanner
PGUSER=postgres
PGPASSWORD=root

NUXT_API_URL_VK=https://www.vcelikramek.cz/request.php?action=GetOrders&version=v2.0&password=
NUXT_API_URL_FS=https://www.formysvicky.cz/request.php?action=GetOrders&version=v2.0&password=
NUXT_API_TOKEN_VK=084e44860e966f124c5d6282b462d11f
NUXT_API_TOKEN_FS=ad5229134048de0e07466c075788e6da
NUXT_APP_SECRET=VK:iDMj0Book0Hr~;aj7EfMO;Jucm-I1SmWDAhJLSx2SmZa4bgBXM2m;L'1,@:FS

#https://www.vcelikramek.cz/request.php?action=GetOrders&version=v2.0&password=084e44860e966f124c5d6282b462d11f
#https://www.formysvicky.cz/request.php?action=GetOrders&version=v2.0&password=ad5229134048de0e07466c075788e6da