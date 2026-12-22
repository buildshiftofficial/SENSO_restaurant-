// Replace with real details before any real-world use.
export const contact={phone:'+919897XXXXXX',phoneLabel:'+91 9897XXXXXX',whatsapp:'919897XXXXXX',email:'hello@example.com'}
export const cats=['Antipasti','Pasta','Pizza','Main Course','Desserts','Beverages']
const raw=`0|Burrata e Pomodoro|Creamy burrata, slow-roasted tomatoes, basil oil|850
0|Carpaccio di Barbabietola|Shaved beetroot, goat cheese, toasted walnut|690
0|Calamari Fritti|Crisp squid, lemon, saffron aioli|790
1|Tagliolini al Tartufo|Hand-cut ribbons, black truffle, aged parmesan|1450
1|Cacio e Pepe|Tonnarelli, pecorino, cracked black pepper|890
1|Ravioli di Zucca|Pumpkin ravioli, brown butter, sage|950
2|Margherita|San Marzano tomato, fior di latte, basil|750
2|Funghi e Tartufo|Wild mushrooms, fontina, truffle oil|990
2|Diavola|Spicy salami, tomato, smoked mozzarella|950
3|Branzino al Limone|Pan-roasted sea bass, fennel, lemon butter|1850
3|Agnello Brasato|Braised lamb shank, soft polenta, red wine jus|1950
3|Melanzane alla Parmigiana|Layered aubergine, tomato, parmesan|990
4|Tiramisù|Espresso-soaked savoiardi, mascarpone, cocoa|550
4|Panna Cotta|Vanilla bean cream, seasonal fruit|490
4|Torta al Cioccolato|Warm dark chocolate cake, sea salt|590
5|Limonata della Casa|Fresh lemon, rosemary, soda|320
5|Espresso|Single-origin, short and dark|220
5|Negroni Analcolico|Bitter orange and botanicals, alcohol-free|450`
export const menu=raw.split('\n').map(l=>{const[c,name,desc,price]=l.split('|');return{cat:cats[c],name,desc,price:+price,img:name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z]+/g,'-')}})
export const gallery=[['hero','The dining room by candlelight'],['pasta','Fresh pasta at the pass'],['private','The private dining table'],['story','Kneading dough in the kitchen'],['dessert','Tiramisù'],['bar','The bar at dusk']]
