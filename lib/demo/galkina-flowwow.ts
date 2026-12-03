import type { DemoCatalogItem } from "./catalog";

const CAT: Record<string, string> = {
  "Бенто-торты": "Бенто",
  Торты: "Торты",
  Капкейки: "Капкейки",
  "Свадебные торты": "Свадьба",
  "Наборы сладостей": "Наборы",
  "Детские торты": "Детские",
  Пирожные: "Пирожные",
  Шоколад: "Шоколад",
};

type Raw = [string, string, number, string, string];

const RAW: Raw[] = [
  ["bento-tort-2657", "Бенто-торт ягодный", 2800, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/60/1694342372_81286760.jpg"],
  ["bento-tort-s-vashey-nadpisyu-3005", "Бенто-торт с вашей надписью", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/70/1727623673_33967470.jpg"],
  ["mussoviy-tort-serdce-5378", "Муссовый торт «сердце» 14 февраля", 2200, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/29/1738845891_25344829.jpg"],
  ["bento-tort-na-8-marta-6193", "Бенто-торт на 8 марта", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/79/1740811567_98136979.jpg"],
  ["bento-tort-s-cvetami-na-1-7973", "Бенто-торт с цветами", 3000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/35/1770394037_47802035.jpg"],
  ["bento-tort-na-den-materi-5425", "Бенто-торт маме на день матери", 2200, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/06/1700895686_36239006.jpg"],
  ["trendoviy-bento-tort-na-14-fev", "Бенто со скрытой надписью", 2300, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/54/1706787826_78830354.jpg"],
  ["bento-tort-na-8-marta-6442", "Бенто-торт на 8 марта с цветами", 2200, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/52/1709635738_63409952.jpg"],
  ["bento-tort-38880", "Бенто-торт с ягодами", 3000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/33/1720201246_52416933.jpg"],
  ["bento-tort-53474", "Бенто-торт «мечтай смело»", 2100, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/46/1721128053_95861146.jpg"],
  ["bento-tort-serdce-parnyu-devus", "Бенто-торт «сердце»", 2200, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/50/1738838376_75473850.jpg"],
  ["bento-tort-dlya-devochki-3266", "Бенто-торт для девочки", 2100, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/13/1698927168_74629113.jpg"],
  ["bento-tort-s-vashim-dizaynom-7045", "Бенто-торт с вашим дизайном и надписью", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/26/1699214821_66730326.jpg"],
  ["bento-tort-na-14-fevralya-7539", "Бенто-торт на 14 февраля", 1800, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/81/1706034605_51872181.jpg"],
  ["bento-tort-na-den-rozhdenie-9626", "Бенто-торт на день рождения", 2300, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/68/1717704359_47156768.jpg"],
  ["bento-tort-budu-vsegda-po-1198", "Бенто-торт подруге «буду поддерживать тебя»", 2200, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/03/1732640873_72577403.jpg"],
  ["bento-tort-mame-6966", "Бенто-торт маме «спасибо, что ты есть»", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/34/1731930899_92309734.jpg"],
  ["bento-tort-na-23-fevralya-1575", "Бенто-торт на 23 февраля", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/90/1771341067_99541390.jpg"],
  ["bento-tort-mame-i-babushke-8951", "Бенто-торт маме и бабушке", 2000, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/44/1756631191_13003644.jpg"],
  ["bento-tort-cvetok-v-gorshke-na", "Бенто-торт «цветок в горшке»", 2300, "Бенто-торты", "https://content2.flowwow-images.com/data/flowers/524x524/42/1763794085_83449342.jpg"],
  ["otkrytiy-medovik-7811", "Открытый медовик с клубникой", 3200, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/51/1717257661_48090851.jpg"],
  ["medoviy-tort-na-8-marta-8173", "Медовый торт с ягодами", 3000, "Торты", "https://content3.flowwow-images.com/data/flowers/524x524/65/1740811278_6091165.jpg"],
  ["tort-cifra-6886", "Торт-цифра", 3000, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/47/1695061309_68189647.jpg"],
  ["medovaya-cifra-8-3277", "Медовая цифра", 3000, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/51/1710053081_52302351.jpg"],
  ["tort-8775", "Торт", 2600, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/47/1694342777_26964547.jpg"],
  ["tort-na-den-rozhdenie-5183", "Торт на день рождения мальчику, девочке", 3200, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/86/1695062121_96241286.jpg"],
  ["tort-tri-shokolada-7556", "Торт три шоколада", 3000, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/17/1695734514_39711517.jpg"],
  ["tort-na-1-mesyac-3880", "Торт на 1 месяц", 2700, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/01/1697485103_79501301.jpg"],
  ["tort-ty-teper-babka-ty-teper-s", "Торт «ты теперь бабка»", 2600, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/96/1729965292_26696696.jpg"],
  ["tort-lyubimoy-lyubimomu-v-stil", "Торт в стиле «космос»", 2800, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/48/1734381092_27718648.jpg"],
  ["tort-na-14-letnie-3091", "Торт на 14-летие", 4700, "Торты", "https://content3.flowwow-images.com/data/flowers/524x524/36/1717256984_8807336.jpg"],
  ["tort-na-den-rozhdenie-hap-8662", "Торт «happy birthday»", 4800, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/98/1768502434_87332898.jpg"],
  ["tort-na-den-rozhdenie-1164", "Торт на день рождения", 2700, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/78/1697485509_10025078.jpg"],
  ["tort-na-30-let-6783", "Торт на 30 лет", 2700, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/88/1705600648_56014688.jpg"],
  ["tort-s-matom", "Торт с матом", 2500, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/70/1705600830_71791670.jpg"],
  ["medovik-lyublyu", "Медовик", 3000, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/79/1705867587_36345379.jpg"],
  ["tort-na-23-fevralya-1269", "Торт «или ты хотел носки»", 2500, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/73/1708240820_48447773.jpg"],
  ["tort-na-den-rozhdenie-4241", "Торт на день рождения с шуткой", 2500, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/82/1717704378_66974182.jpg"],
  ["tort-kosmos-1019", "Торт «космос»", 2600, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/02/1717704743_91011802.jpg"],
  ["tort-na-den-rozhdenie-3792", "Торт на день рождения с цифрами", 2500, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/74/1717704947_28667174.jpg"],
  ["tort-na-gender-pati-s-shokolad", "Торт на гендер-пати с шоколадными шарами", 5700, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/00/1768502313_63001700.jpg"],
  ["tort-s-koronoy-5083", "Торт с короной", 6000, "Торты", "https://content2.flowwow-images.com/data/flowers/524x524/28/1762774539_73960528.jpg"],
  ["kapkeyki-na-8-marta-7868", "Капкейки с клубникой", 2200, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/05/1732717167_23024905.jpg"],
  ["kapkeyki-mame-5386", "Капкейки с клубникой на день рождения", 1600, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/69/1732440227_90330469.jpg"],
  ["kapkeyki-na-devichnik-5077", "Капкейки на девичник", 2300, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/60/1695065489_14916760.jpg"],
  ["kapkeyki-4716", "Капкейки", 3500, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/23/1697484838_88950123.jpg"],
  ["kapkeyki-s-yagodami-7143", "Капкейки с ягодами", 2300, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/90/1705869344_85153390.jpg"],
  ["kapkeyki-7300", "Капкейки на день рождения дочки", 2300, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/62/1694193895_53281562.jpg"],
  ["kapkeyki-kosmos-9772", "Капкейки космос", 4000, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/43/1705599555_70615043.jpg"],
  ["kapkeyki-7002", "Капкейки на праздник", 3000, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/64/1705868351_72159164.jpg"],
  ["kapkeyki-na-23-fevralya-2385", "Капкейки на 23 февраля", 3000, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/77/1739647568_49983177.jpg"],
  ["kapkeyki-23-fevralya-muzhu-par", "Капкейки «23 февраля»", 2300, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/02/1739691987_98814802.jpg"],
  ["kapkeyki-na-den-materi-4891", "Капкейки маме", 2000, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/16/1700898825_22256316.jpg"],
  ["kapkeyki-na-23-fevralya-8108", "Капкейки с инструментами", 2200, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/26/1708058918_79747526.jpg"],
  ["kapkeyki-na-23-fevralya-s-inst", "Капкейки с инструментами для папы", 1500, "Капкейки", "https://content2.flowwow-images.com/data/flowers/524x524/32/1771341888_58102932.jpg"],
  ["svadebniy-tort-s-lyagushkami-1198", "Свадебный торт с лягушками", 14000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/01/1786342412_31221401.jpg"],
  ["svadebniy-tort-7954", "Свадебный торт минимализм", 8500, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/40/1746946321_85497640.jpg"],
  ["svadebniy-tort-s-rozami-7148", "Свадебный торт с розами", 11000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/72/1754735397_66402772.jpg"],
  ["svadebniy-tort-9778", "Свадебный торт", 16000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/92/1784803260_80173292.jpg"],
  ["svadebniy-tort-7154", "Двухъярусный торт с мастичным декором", 11000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/64/1720200914_15560864.jpg"],
  ["dvuhyarusniy-svadebniy-tort-6405", "Двухъярусный свадебный торт", 11000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/58/1746949916_26909258.jpg"],
  ["svadebniy-tort-s-topperom-kolc", "Свадебный торт с топпером «кольца»", 10200, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/54/1754732103_32408054.jpg"],
  ["svadebniy-tort-3731", "Двухъярусный торт", 19000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/23/1721127765_13374423.jpg"],
  ["svadebniy-tort-s-cvetami-5328", "Свадебный торт с цветами", 19000, "Свадебные торты", "https://content2.flowwow-images.com/data/flowers/524x524/04/1786348897_60648504.jpg"],
  ["nabor-bento-tort-i-kapkeyki-5951", "Набор бенто и капкейки", 4300, "Наборы сладостей", "https://content2.flowwow-images.com/data/flowers/524x524/80/1710062801_35442280.jpg"],
  ["nabor-k-dnyu-uchitelya", "Набор бенто + капкейки", 4300, "Наборы сладостей", "https://content2.flowwow-images.com/data/flowers/524x524/66/1727807531_33299066.jpg"],
  ["nabor-bentokapkeyki-zhene-muzh", "Набор бенто + капкейки на 14 февраля", 3500, "Наборы сладостей", "https://content2.flowwow-images.com/data/flowers/524x524/62/1738523514_74082162.jpg"],
  ["nabor-bentokapkeyki-mame", "Набор бенто + капкейки маме", 4000, "Наборы сладостей", "https://content2.flowwow-images.com/data/flowers/524x524/39/1717959579_38624439.jpg"],
  ["tort-na-1-god-6609", "Торт на годик мальчику", 5500, "Детские торты", "https://content2.flowwow-images.com/data/flowers/524x524/83/1718364603_46027783.jpg"],
  ["tort-na-godik-5524", "Торт на годик", 4800, "Детские торты", "https://content2.flowwow-images.com/data/flowers/524x524/79/1720201076_21111879.jpg"],
  ["tort-na-den-rozhdenie-1823", "Торт на день рождения мальчику", 4300, "Детские торты", "https://content2.flowwow-images.com/data/flowers/524x524/12/1720202183_39092412.jpg"],
  ["tort-futbolistu-7372", "Торт футболисту", 6000, "Детские торты", "https://content2.flowwow-images.com/data/flowers/524x524/96/1781859380_90249696.jpg"],
  ["pirozhnoe-kartoshka-s-kar-2025", "Пирожное «картошка»", 1500, "Пирожные", "https://content2.flowwow-images.com/data/flowers/524x524/06/1729242699_13272506.jpg"],
  ["shokoladniy-pistolet-4615", "Шоколадный пистолет", 1500, "Шоколад", "https://content2.flowwow-images.com/data/flowers/524x524/93/1708432481_29890993.jpg"],
];

const EXTRA: Record<string, string[]> = {
  "otkrytiy-medovik-7811": [
    "https://content2.flowwow-images.com/data/flowers/1000x1000/20/1717257661_44689520.jpg",
  ],
};

export const galkinaProducts: DemoCatalogItem[] = RAW.map(
  ([id, title, price, group, image]) => {
    const category = CAT[group] ?? group;
    const extra = EXTRA[id] ?? [];
    return {
      id,
      title,
      price,
      image,
      gallery: extra,
      category,
      available: true,
      blurb: "",
      detail:
        "Цена за этот вид, как на фото. Начинка не меняет сумму. Если нужен другой декор, напишите в заявке.",
    };
  }
);
