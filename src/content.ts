// All page text lives here, in Vietnamese and English.
// Edit a sentence here and every page that uses it changes.

export type Lang = 'vi' | 'en';
export type T = { vi: string; en: string };

export const UI = {
  page: { vi: 'TRANG', en: 'PAGE' },
  back: { vi: 'QUAY LẠI', en: 'BACK' },
  home: { vi: 'VỀ TRANG CHỦ', en: 'BACK TO HOME' },
  booth: { vi: 'GIAN', en: 'BOOTH' },
  thanks: { vi: 'LỜI CẢM ƠN', en: 'THANK YOU' },
  toBooth1: { vi: 'ĐẾN GIAN 1', en: 'TO BOOTH 1' },
};

export const WELCOME = {
  kicker: { vi: 'Festival OCOP Đồng Nai 2026', en: 'Đồng Nai OCOP Festival 2026' },
  hook: { vi: 'Đất lành, trái ngọt', en: 'Taste Đồng Nai' },
  hookSub: { vi: 'Taste Đồng Nai', en: 'Đất lành, trái ngọt' },
  market: {
    vi: 'Từ Mạch Nguồn đến Thương Hiệu',
    en: 'Đồng Nai Flavour Market: From Roots to Brands',
  },
  intro: {
    vi: 'Có những hương vị phải đi một quãng đường rất dài mới đến được tay bạn. Hôm nay, chúng tôi mời bạn đi ngược lại quãng đường ấy.',
    en: 'Some flavours travel a long way to reach you. Today, we invite you to trace that journey back.',
  },
  ocopTitle: { vi: 'Mỗi xã, một niềm tự hào', en: 'Every place has its pride' },
  ocopBody: {
    vi: 'OCOP – Mỗi xã một sản phẩm – gìn giữ, nâng tầm và lan tỏa sản vật đặc trưng của từng địa phương, công nhận từ 3 đến 5 sao.',
    en: 'OCOP – One Commune, One Product – preserves, elevates and shares each locality’s signature products, rated from 3 to 5 stars.',
  },
  four: { vi: 'Bốn thương hiệu. Bốn câu chuyện.\nMột quê hương.', en: 'Four brands. Four stories.\nOne homeland.' },
  fourSub: {
    vi: 'Do chính các bạn học sinh Đồng Nai ấp ủ và kiến tạo.',
    en: 'Conceived and built by Đồng Nai students themselves.',
  },
  cta: { vi: 'Lên đường thôi!', en: 'Let’s go!' },
};

export const JOURNEY = {
  kicker: { vi: 'Your Journey', en: 'Hành trình của bạn' },
  title: { vi: 'Hành trình của bạn', en: 'Your Journey' },
  passport: { vi: 'Hộ chiếu hương vị', en: 'Flavour Passport' },
  intro: {
    vi: 'Cầm Passport trên tay, bạn chính thức trở thành một nhà thám hiểm hương vị.',
    en: 'Passport in hand, you’re now an official flavour explorer.',
  },
  stages: [
    {
      tag: 'START',
      title: { vi: 'Nhận hộ chiếu hương vị', en: 'Get your Flavour Passport' },
      body: {
        vi: 'Ghé Trạm khởi hành để nhận Passport, người bạn đồng hành ghi dấu từng bước khám phá.',
        en: 'Stop at the Starting Station to collect your Passport, the companion that records every step.',
      },
    },
    {
      tag: 'DISCOVER',
      title: { vi: 'Đi – Nếm – Hỏi', en: 'Visit – Taste – Ask' },
      body: {
        vi: 'Ghé lần lượt 4 gian hàng, nghe Advisor kể chuyện và tìm 3 bí mật. Trả lời đủ, bạn nhận con dấu của gian.',
        en: 'Visit the 4 booths, listen to the Advisors and uncover 3 secrets. Answer them all to earn the booth’s stamp.',
      },
    },
    {
      tag: 'CHECK-OUT',
      title: { vi: 'Đặt hương vị lên bản đồ', en: 'Put flavours on the map' },
      body: {
        vi: 'Đủ 4 dấu → nộp Passport → nhận sticker → dán đúng xã, phường trên Bản đồ hương vị Đồng Nai.',
        en: '4 stamps → hand in your Passport → get stickers → place them on the right commune of the Đồng Nai Flavour Map.',
      },
    },
    {
      tag: 'FINISH',
      title: { vi: 'Cùng nhau khép lại', en: 'Close the journey together' },
      body: {
        vi: 'Trở về nơi bắt đầu, cùng ngắm tấm bản đồ được lấp đầy và chụp ảnh lưu niệm.',
        en: 'Return to where it began, admire the completed map and take a souvenir photo.',
      },
    },
  ],
  www: [
    { icon: '📍', k: 'Where', q: { vi: 'Trồng ở đâu?', en: 'Grown where?' } },
    { icon: '🌱', k: 'How', q: { vi: 'Làm ra sao?', en: 'Made how?' } },
    { icon: '✨', k: 'Why', q: { vi: 'Vì sao đặc biệt?', en: 'Why special?' } },
  ],
  tipLabel: { vi: 'Mẹo nhỏ:', en: 'Tip:' },
  tip: {
    vi: 'Đừng ngại hỏi nhé! Các Advisor luôn có những câu chuyện mà không tấm bảng nào kể hết.',
    en: 'Don’t be shy! Our Advisors have stories no sign could ever tell.',
  },
  quote: {
    vi: 'Mỗi con dấu là một câu chuyện… và mỗi bước chân là một lần chạm vào hồn quê Đồng Nai.',
    en: 'Every stamp tells a story… and every step is a touch of Đồng Nai’s soul.',
  },
};

export type Product = { icon: string; name: T };

export type Brand = {
  id: string;
  name: string;
  short: string;
  color: string;
  logo: string;
  quote: T;
  storyTitle: T;
  story: T;
  products: Product[];
  places: T;
  markLabel: string;
  markTitle: T;
  mark: T;
  slogan: T;
  cta: T;
};

export const BRANDS: Brand[] = [
  {
    id: 'mui',
    name: 'MÚI.',
    short: 'MÚI',
    color: '#D9731F',
    logo: 'img/mui',
    quote: { vi: 'Có những vị ngọt cần được bóc thật chậm.', en: 'Some sweetness is worth peeling slowly.' },
    storyTitle: { vi: 'Câu chuyện cái tên', en: 'The story of the name' },
    story: {
      vi: 'Dân gian vẫn khen trái bưởi ngon là “ngọt từng múi”. MÚI. chọn lời khen mộc mạc ấy làm tên, như một lời hứa giữ chất lượng đến từng múi nhỏ. Dấu chấm sau tên là lời khẳng định: ngon trọn vẹn.',
      en: 'Folk wisdom praises a good pomelo as “sweet in every segment”. MÚI. takes that humble praise as its name, a promise of quality down to the smallest segment. The full stop says it all: wholly delicious.',
    },
    products: [
      { icon: 'pomelo', name: { vi: 'Bưởi Tân Triều', en: 'Tân Triều pomelo' } },
      { icon: 'mango', name: { vi: 'Xoài', en: 'Mango' } },
      { icon: 'banana', name: { vi: 'Chuối sấy dẻo vị gừng', en: 'Ginger dried banana' } },
    ],
    places: {
      vi: 'Từ những vườn bưởi Tân Triều bên dòng sông Đồng Nai đến miệt vườn La Ngà, Bàu Hàm, Gia Kiệm. Mỗi sản phẩm là một lát cắt tươi mới của trái cây quê hương, dành cho thế hệ Gen Z yêu khám phá.',
      en: 'From the Tân Triều pomelo orchards along the Đồng Nai River to the gardens of La Ngà, Bàu Hàm and Gia Kiệm. Each one is a fresh slice of local fruit, made for Gen Z explorers.',
    },
    markLabel: 'GI · OCOP',
    markTitle: { vi: 'Dấu ấn chất lượng', en: 'Quality marks' },
    mark: {
      vi: 'Bưởi Tân Triều được bảo hộ chỉ dẫn địa lý; chuối sấy dẻo vị gừng đạt chứng nhận OCOP.',
      en: 'Tân Triều pomelo holds a geographical indication; the ginger dried banana is OCOP-certified.',
    },
    slogan: { vi: 'Ngọt từng múi – Trọn vị quê hương.', en: 'Sweet in every segment – The whole taste of home.' },
    cta: {
      vi: 'Ghé MÚI., bóc một múi, nếm thử rồi hỏi Advisor bí mật của vị ngọt ấy!',
      en: 'Visit MÚI., peel a segment, take a bite and ask the Advisor for the secret!',
    },
  },
  {
    id: 'gaigai',
    name: 'GAI GAI CLUB',
    short: 'GAI',
    color: '#D7323F',
    logo: 'img/gaigai',
    quote: { vi: 'Đừng vội đánh giá qua lớp vỏ.', en: 'Never judge a fruit by its spikes.' },
    storyTitle: { vi: 'Câu chuyện cái tên', en: 'The story of the name' },
    story: {
      vi: 'Gai gai là lớp áo xù xì mà thiên nhiên khoác lên những trái ngon nhất của miền Đông. Gai bên ngoài để che chở, ngọt bên trong để trao đi. Club dành cho ai đủ tò mò để vượt qua lớp gai.',
      en: '“Gai gai” – spiky – is the rugged coat nature gives the finest fruits of the Southeast. The spikes protect; the sweetness is for sharing. The Club is for anyone curious enough to get past the spikes.',
    },
    products: [
      { icon: 'rambutan', name: { vi: 'Chôm chôm', en: 'Rambutan' } },
      { icon: 'durian', name: { vi: 'Sầu riêng', en: 'Durian' } },
      { icon: 'jackfruit', name: { vi: 'Mít', en: 'Jackfruit' } },
    ],
    places: {
      vi: 'Từ vùng vườn quanh Long Khánh: Bình Lộc, Xuân Quế, Cẩm Mỹ. Dành cho Gen Alpha và những gia đình thích đi vườn cuối tuần.',
      en: 'From the orchards around Long Khánh: Bình Lộc, Xuân Quế and Cẩm Mỹ. Made for Gen Alpha and families who love weekend orchard trips.',
    },
    markLabel: 'GI',
    markTitle: { vi: 'Dấu ấn chất lượng', en: 'Quality marks' },
    mark: {
      vi: 'Chôm chôm Long Khánh được bảo hộ chỉ dẫn địa lý.',
      en: 'Long Khánh rambutan holds a geographical indication.',
    },
    slogan: { vi: 'Gai bên ngoài – Ngọt bên trong.', en: 'Spiky outside – Sweet inside.' },
    cta: {
      vi: 'Sẵn sàng gia nhập Club chưa? “Vượt gai” cùng chúng tôi và nhận con dấu thành viên!',
      en: 'Ready to join the Club? Brave the spikes and earn your member’s stamp!',
    },
  },
  {
    id: 'naipantry',
    name: 'NAI PANTRY',
    short: 'NAI',
    color: '#A63A22',
    logo: 'img/naipantry',
    quote: { vi: 'Mở tủ ra là thấy quê nhà.', en: 'Open the cupboard, find home.' },
    storyTitle: { vi: 'Câu chuyện cái tên', en: 'The story of the name' },
    story: {
      vi: '“Nai” là Đồng Nai thân thương. “Pantry” là góc bếp nơi mỗi nhà cất giữ món ngon. NAI PANTRY muốn đưa tinh hoa Đồng Nai vào từng bữa cơm, để hương vị quê nhà theo người đi xa.',
      en: '“Nai” is our beloved Đồng Nai; a “pantry” is where every family keeps its treasured foods. NAI PANTRY brings the finest of Đồng Nai to every meal, so the taste of home travels with those far away.',
    },
    products: [
      { icon: 'pepper', name: { vi: 'Hồ tiêu', en: 'Pepper' } },
      { icon: 'coffee', name: { vi: 'Cà phê', en: 'Coffee' } },
      { icon: 'cacao', name: { vi: 'Ca cao', en: 'Cacao' } },
      { icon: 'mushroom', name: { vi: 'Nấm mèo', en: 'Wood ear mushroom' } },
    ],
    places: {
      vi: 'Từ phía Đông và Đông Bắc: Lộc Ninh, Bù Đăng, Định Quán, Long Khánh. Dành cho người Việt xa quê và những đầu bếp nước ngoài.',
      en: 'From the East and Northeast: Lộc Ninh, Bù Đăng, Định Quán and Long Khánh. Made for Vietnamese abroad and chefs around the world.',
    },
    markLabel: 'CHỦ LỰC',
    markTitle: { vi: 'Dấu ấn chất lượng', en: 'Quality marks' },
    mark: {
      vi: 'Hồ tiêu, cà phê, ca cao là những cây trồng chủ lực của Đồng Nai.',
      en: 'Pepper, coffee and cacao are among Đồng Nai’s key crops.',
    },
    slogan: { vi: 'Tinh hoa Đồng Nai – Vẹn tròn bữa cơm nhà.', en: 'The finest of Đồng Nai – For every family table.' },
    cta: {
      vi: 'Ghé NAI PANTRY, chọn một hương vị quê nhà và nghe Advisor kể hành trình từ vườn vào bếp.',
      en: 'Visit NAI PANTRY, pick a taste of home and hear its journey from farm to kitchen.',
    },
  },
  {
    id: 'origin',
    name: 'ORIGIN CODE',
    short: 'ORI',
    color: '#6B3A22',
    logo: 'img/origin',
    quote: { vi: 'Mỗi sản phẩm đều cất giữ một mật mã.', en: 'Every product holds a secret code.' },
    storyTitle: { vi: 'Câu chuyện cái tên', en: 'The story of the name' },
    story: {
      vi: 'ORIGIN CODE là “mã nguồn cội”. Đằng sau mỗi sản phẩm là một mật mã gồm vùng đất, con người và mùa vụ. Giải mã nó, bạn sẽ thêm tin yêu và tự hào về nông sản quê hương.',
      en: 'ORIGIN CODE means “the code of origin”. Behind every product is a code made of land, people and harvest. Crack it, and you’ll trust and take pride in local produce.',
    },
    products: [
      { icon: 'cashew', name: { vi: 'Hạt điều', en: 'Cashew' } },
      { icon: 'jelly', name: { vi: 'Sữa ong chúa', en: 'Royal jelly' } },
      { icon: 'pollen', name: { vi: 'Phấn hoa', en: 'Bee pollen' } },
    ],
    places: {
      vi: 'Từ phía Bắc: Bù Gia Mập, Bình Phước, Phú Riềng, Đồng Xoài. Món quà khô, gọn, dễ xách tay cho du khách quốc tế qua sân bay Long Thành.',
      en: 'From the North: Bù Gia Mập, Bình Phước, Phú Riềng and Đồng Xoài. Light, compact gifts for international travellers flying through Long Thành Airport.',
    },
    markLabel: 'OCOP',
    markTitle: { vi: 'Dấu ấn chất lượng', en: 'Quality marks' },
    mark: {
      vi: 'Điều rang muối và điều tẩm vị đạt chứng nhận OCOP.',
      en: 'Salted roasted cashews and flavoured cashews are OCOP-certified.',
    },
    slogan: { vi: 'Minh bạch nguồn cội – Vững bền niềm tin.', en: 'Clear roots – Lasting trust.' },
    cta: {
      vi: 'Trở thành người giải mã! Hỏi Advisor để lần theo dấu vết sản phẩm về tận quê hương của nó.',
      en: 'Become a code-breaker! Ask the Advisor and follow the product’s trail back to its roots.',
    },
  },
];

export const BOOTH = {
  products: { vi: 'Hương vị bạn sẽ gặp', en: 'Flavours you’ll meet' },
  stampTitle: { vi: 'Ô dấu của bạn', en: 'Your stamp' },
  stampBody: {
    vi: 'Tìm đủ Where – How – Why rồi nhận con dấu của gian vào Passport giấy.',
    en: 'Find the Where – How – Why, then get the booth’s stamp in your paper Passport.',
  },
  stampDone: { vi: 'Đã ghé gian này', en: 'Booth visited' },
};

export const THANKS = {
  kicker: { vi: 'Thank you', en: 'Lời tri ân' },
  title: { vi: 'Cảm ơn bạn', en: 'Thank you' },
  sub: { vi: 'đã đi cùng chúng tôi đến cuối hành trình!', en: 'for walking this journey with us!' },
  map: { vi: 'Bản đồ hương vị Đồng Nai', en: 'Đồng Nai Flavour Map' },
  done: { vi: 'DẤU · ĐÃ GHÉ', en: 'STAMPS · VISITED' },
  body: {
    vi: 'Mỗi chiếc sticker trên Bản đồ hương vị hôm nay là một dấu chân khám phá. Mang theo một chút Đồng Nai về nhà nhé: trong vị giác, trong ký ức, và trong những câu chuyện bạn sẽ kể lại.',
    en: 'Every sticker on today’s Flavour Map is a footprint of discovery. Take a little Đồng Nai home with you: in your taste, your memories and the stories you’ll tell.',
  },
  gratitude: {
    vi: 'Trân trọng cảm ơn Quý đại biểu, quý thầy cô, các Advisor, những nhà sáng lập trẻ và từng vị khách đã cùng làm nên Festival.',
    en: 'Our heartfelt thanks to our distinguished guests, teachers, Advisors, young founders and every visitor who made this Festival.',
  },
  quote: {
    vi: 'Mỗi hương vị đều mang một câu chuyện… và mỗi thế hệ đều có trách nhiệm viết tiếp câu chuyện quê hương.',
    en: 'Every flavour carries a story… and every generation is entrusted with continuing the story of its homeland.',
  },
  motto: { vi: 'Từ tinh hoa bản địa\nđến thương hiệu tương lai.', en: 'From local roots\nto future brands.' },
  place: { vi: 'Trảng Bom, ngày 05 tháng 12 năm 2026.', en: 'Trảng Bom, 5 December 2026.' },
};
