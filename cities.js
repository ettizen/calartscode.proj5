/* Cities with 50,000+ people. Source: GeoNames (geonames.org), CC BY 4.0.
   Each line: name | country code | US state | latitude | longitude | standard UTC offset | population (thousands) */
const COUNTRY_NAMES = {"AE":"United Arab Emirates","AF":"Afghanistan","AG":"Antigua and Barbuda","AL":"Albania","AM":"Armenia","AO":"Angola","AR":"Argentina","AT":"Austria","AU":"Australia","AZ":"Azerbaijan","BA":"Bosnia and Herzegovina","BB":"Barbados","BD":"Bangladesh","BE":"Belgium","BF":"Burkina Faso","BG":"Bulgaria","BH":"Bahrain","BI":"Burundi","BJ":"Benin","BN":"Brunei","BO":"Bolivia","BR":"Brazil","BS":"Bahamas","BT":"Bhutan","BW":"Botswana","BY":"Belarus","BZ":"Belize","CA":"Canada","CD":"DR Congo","CF":"Central African Republic","CG":"Congo","CH":"Switzerland","CI":"Ivory Coast","CL":"Chile","CM":"Cameroon","CN":"China","CO":"Colombia","CR":"Costa Rica","CU":"Cuba","CV":"Cabo Verde","CW":"Curacao","CY":"Cyprus","CZ":"Czechia","DE":"Germany","DJ":"Djibouti","DK":"Denmark","DO":"Dominican Republic","DZ":"Algeria","EC":"Ecuador","EE":"Estonia","EG":"Egypt","EH":"Western Sahara","ER":"Eritrea","ES":"Spain","ET":"Ethiopia","FI":"Finland","FJ":"Fiji","FR":"France","GA":"Gabon","GB":"United Kingdom","GE":"Georgia","GF":"French Guiana","GH":"Ghana","GM":"Gambia","GN":"Guinea","GP":"Guadeloupe","GQ":"Equatorial Guinea","GR":"Greece","GT":"Guatemala","GW":"Guinea-Bissau","GY":"Guyana","HK":"Hong Kong","HN":"Honduras","HR":"Croatia","HT":"Haiti","HU":"Hungary","ID":"Indonesia","IE":"Ireland","IL":"Israel","IN":"India","IQ":"Iraq","IR":"Iran","IS":"Iceland","IT":"Italy","JM":"Jamaica","JO":"Jordan","JP":"Japan","KE":"Kenya","KG":"Kyrgyzstan","KH":"Cambodia","KM":"Comoros","KP":"North Korea","KR":"South Korea","KW":"Kuwait","KZ":"Kazakhstan","LA":"Laos","LB":"Lebanon","LK":"Sri Lanka","LR":"Liberia","LS":"Lesotho","LT":"Lithuania","LU":"Luxembourg","LV":"Latvia","LY":"Libya","MA":"Morocco","MD":"Moldova","ME":"Montenegro","MG":"Madagascar","MK":"North Macedonia","ML":"Mali","MM":"Myanmar","MN":"Mongolia","MO":"Macao","MQ":"Martinique","MR":"Mauritania","MU":"Mauritius","MV":"Maldives","MW":"Malawi","MX":"Mexico","MY":"Malaysia","MZ":"Mozambique","NA":"Namibia","NC":"New Caledonia","NE":"Niger","NG":"Nigeria","NI":"Nicaragua","NL":"The Netherlands","NO":"Norway","NP":"Nepal","NZ":"New Zealand","OM":"Oman","PA":"Panama","PE":"Peru","PG":"Papua New Guinea","PH":"Philippines","PK":"Pakistan","PL":"Poland","PR":"Puerto Rico","PS":"Palestine","PT":"Portugal","PY":"Paraguay","QA":"Qatar","RE":"Reunion","RO":"Romania","RS":"Serbia","RU":"Russia","RW":"Rwanda","SA":"Saudi Arabia","SB":"Solomon Islands","SD":"Sudan","SE":"Sweden","SG":"Singapore","SI":"Slovenia","SK":"Slovakia","SL":"Sierra Leone","SN":"Senegal","SO":"Somalia","SR":"Suriname","SS":"South Sudan","ST":"Sao Tome and Principe","SV":"El Salvador","SY":"Syria","SZ":"Eswatini","TD":"Chad","TG":"Togo","TH":"Thailand","TJ":"Tajikistan","TL":"Timor Leste","TM":"Turkmenistan","TN":"Tunisia","TR":"Turkey","TT":"Trinidad and Tobago","TW":"Taiwan","TZ":"Tanzania","UA":"Ukraine","UG":"Uganda","US":"United States","UY":"Uruguay","UZ":"Uzbekistan","VE":"Venezuela","VI":"U.S. Virgin Islands","VN":"Vietnam","XK":"Kosovo","YE":"Yemen","YT":"Mayotte","ZA":"South Africa","ZM":"Zambia","ZW":"Zimbabwe"};
const CITY_DATA = `Shanghai|CN||31.222|121.458|8|24874
Beijing|CN||39.907|116.397|8|18961
Shenzhen|CN||22.546|114.068|8|17494
Guangzhou|CN||23.117|113.25|8|16097
Kinshasa|CD||-4.328|15.314|1|16000
Istanbul|TR||41.014|28.95|3|15702
Lagos|NG||6.454|3.395|1|15388
Ho Chi Minh City|VN||10.823|106.63|7|14003
Chengdu|CN||30.667|104.067|8|13568
Lahore|PK||31.558|74.351|5|13004
Mumbai|IN||19.073|72.883|5.5|12692
São Paulo|BR||-23.547|-46.636|-3|12400
Mexico City|MX||19.428|-99.128|-6|12294
Karachi|PK||24.861|67.01|5|11624
Tianjin|CN||39.142|117.177|8|11090
Delhi|IN||28.652|77.231|5.5|11035
Wuhan|CN||30.583|114.267|8|10393
Moscow|RU||55.752|37.618|3|10381
Dhaka|BD||23.71|90.407|6|10356
Seoul|KR||37.566|126.978|9|10349
Tokyo|JP||35.69|139.692|9|9733
Dongguan|CN||23.018|113.749|8|9645
Cairo|EG||30.063|31.25|2|9607
Xi’an|CN||34.258|108.929|8|9600
Johannesburg|ZA||-26.202|28.044|2|9418
Nanjing|CN||32.062|118.778|8|9315
Hangzhou|CN||30.294|120.161|8|9236
Foshan|CN||23.027|113.131|8|9043
London|GB||51.509|-0.126|0|8962
New York City|US|NY|40.714|-74.006|-5|8804
Jakarta|ID||-6.215|106.845|7|8540
Bengaluru|IN||12.972|77.594|5.5|8495
Hanoi|VN||21.024|105.841|7|8054
Taipei|TW||25.053|121.526|8|7872
Lima|PE||-12.043|-77.028|-5|7737
Bogotá|CO||4.61|-74.082|-5|7674
Chongqing|CN||29.56|106.558|8|7458
Hong Kong|HK||22.278|114.175|8|7396
Baghdad|IQ||33.341|44.401|3|7216
Wuzhong|CN||37.987|106.201|8|7203
Qingdao|CN||36.065|120.38|8|7172
Tehran|IR||35.694|51.422|3.5|7153
Shenyang|CN||41.792|123.433|8|7050
Hyderabad|IN||17.384|78.456|5.5|6993
Rio de Janeiro|BR||-22.906|-43.182|-3|6748
Suzhou|CN||31.304|120.595|8|6716
Puxi|CN||31.244|121.466|8|6684
Ahmedabad|IN||23.026|72.587|5.5|6358
Abidjan|CI||5.354|-4.002|0|6321
Pudong|CN||31.24|121.501|8|5682
Sydney|AU||-33.868|151.207|10|5639
Singapore|SG||1.29|103.85|8|5639
Melbourne|AU||-37.814|144.963|10|5436
Dar es Salaam|TZ||-6.823|39.27|3|5384
Saint Petersburg|RU||59.939|30.314|3|5352
Alexandria|EG||31.202|29.916|2|5264
Harbin|CN||45.75|126.65|8|5243
Bangkok|TH||13.754|100.501|7|5104
Hefei|CN||31.864|117.281|8|5050
Dalian|CN||38.912|121.602|8|4914
Kano|NG||12.0|8.517|1|4910
Santiago|CL||-33.457|-70.648|-4|4837
Cape Town|ZA||-33.926|18.423|2|4773
Peshawar|PK||34.008|71.578|5|4759
Changchun|CN||43.88|125.323|8|4715
Jeddah|SA||21.49|39.186|3|4697
Chennai|IN||13.088|80.278|5.5|4681
Kolkata|IN||22.563|88.363|5.5|4631
Xiamen|CN||24.48|118.082|8|4617
Surat|IN||21.196|72.83|5.5|4591
Yangon|MM||16.805|96.156|6.5|4478
Bao'an|CN||22.552|113.883|8|4477
Kabul|AF||34.528|69.172|4.5|4435
Nairobi|KE||-1.283|36.817|3|4397
Wuxi|CN||31.569|120.289|8|4397
Giza|EG||30.009|31.209|2|4367
Jinan|CN||36.668|116.997|8|4336
Taiyuan|CN||37.869|112.56|8|4304
Zhengzhou|CN||34.758|113.649|8|4254
Bamako|ML||12.609|-7.975|0|4228
Riyadh|SA||24.688|46.722|3|4206
New Taipei City|TW||25.062|121.457|8|4004
New Territories|HK||22.424|114.111|8|3984
Shijiazhuang|CN||38.041|114.479|8|3939
Chattogram|BD||22.338|91.832|6|3920
Addis Ababa|ET||9.025|38.747|3|3860
Kunming|CN||25.039|102.718|8|3855
Zhongshan|CN||22.523|113.379|8|3842
Nanning|CN||22.817|108.317|8|3840
Shantou|CN||23.355|116.679|8|3839
Los Angeles|US|CA|34.052|-118.244|-8|3821
Faisalabad|PK||31.416|73.09|5|3800
Dubai|AE||25.077|55.309|4|3790
Yokohama|JP||35.433|139.65|9|3777
Fuzhou|CN||26.061|119.306|8|3740
Ningbo|CN||29.878|121.549|8|3731
Casablanca|MA||33.588|-7.611|1|3666
Ibadan|NG||7.378|3.906|1|3649
Puyang|CN||29.457|119.889|8|3590
Ankara|TR||39.92|32.854|3|3517
Shiyan|CN||32.648|110.778|8|3460
Berlin|DE||52.524|13.411|1|3426
Tangshan|CN||39.644|118.183|8|3372
Rawalpindi|PK||33.597|73.048|5|3358
Lüliang|CN||37.519|111.144|8|3346
Durban|ZA||-29.858|31.029|2|3338
Changzhou|CN||31.774|119.954|8|3291
Busan|KR||35.102|129.03|9|3285
Madrid|ES||40.416|-3.703|1|3256
Pyongyang|KP||39.034|125.754|9|3222
Zibo|CN||36.791|118.063|8|3129
Pune|IN||18.52|73.855|5.5|3124
Bursa|TR||40.196|29.06|3|3102
Changsha|CN||28.199|112.971|8|3094
Quezon City|PH||14.649|121.051|8|3084
Jaipur|IN||26.92|75.788|5.5|3046
Guiyang|CN||26.583|106.717|8|3037
Ürümqi|CN||43.801|87.6|6|3029
Surabaya|ID||-7.249|112.751|7|3018
Incheon|KR||37.456|126.705|9|3015
Lanzhou|CN||36.057|103.84|8|3000
Caracas|VE||10.488|-66.879|-4|3000
Kyiv|UA||50.455|30.524|2|2952
İzmir|TR||38.413|27.138|3|2938
Huizhou|CN||23.111|114.415|8|2900
Buenos Aires|AR||-34.613|-58.377|-3|2891
Haikou|CN||20.034|110.347|8|2873
Taichung|TW||24.147|120.684|8|2850
Kanpur|IN||26.465|80.35|5.5|2823
Toronto|CA||43.706|-79.399|-5|2794
Quito|EC||-0.23|-78.525|-5|2782
Brisbane|AU||-27.468|153.028|10|2780
Luanda|AO||-8.837|13.234|1|2776
Osaka|JP||34.694|135.501|9|2754
Linyi|CN||35.063|118.343|8|2744
Baoding|CN||38.873|115.462|8|2740
Kaohsiung|TW||22.616|120.313|8|2738
Brooklyn|US|NY|40.65|-73.95|-5|2736
Guayaquil|EC||-2.196|-79.886|-5|2724
Belo Horizonte|BR||-19.921|-43.938|-3|2722
Minhang|CN||31.109|121.375|8|2717
Bazhong|CN||31.869|106.744|8|2713
Salvador|BR||-12.976|-38.491|-3|2712
Abuja|NG||9.058|7.495|1|2690
Gazipur|BD||23.998|90.422|6|2675
Chicago|US|IL|41.85|-87.65|-6|2664
Wenzhou|CN||27.999|120.667|8|2650
Bekasi|ID||-6.235|106.99|7|2648
Dakar|SN||14.694|-17.444|0|2647
Haiphong|VN||20.865|106.683|7|2625
Yunfu|CN||22.928|112.038|8|2613
Navi Mumbai|IN||19.037|73.016|5.5|2600
Mogadishu|SO||2.037|45.344|3|2587
Kumasi|GH||6.688|-1.624|0|2545
Bandung|ID||-6.922|107.607|7|2528
Gujranwala|PK||32.156|74.187|5|2511
Huai'an|CN||33.589|119.019|8|2494
Medan|ID||3.583|98.667|7|2486
Lucknow|IN||26.839|80.923|5.5|2472
Ouagadougou|BF||12.366|-1.534|0|2415
Nagpur|IN||21.146|79.085|5.5|2406
Fortaleza|BR||-3.717|-38.543|-3|2400
Cali|CO||3.431|-76.52|-5|2393
Perth|AU||-31.952|115.861|8|2384
Daegu|KR||35.87|128.591|9|2366
Algiers|DZ||36.732|3.087|1|2364
Nanchang|CN||28.684|115.853|8|2358
Baku|AZ||40.378|49.892|4|2351
Hohhot|CN||40.811|111.652|8|2350
Nagoya|JP||35.181|136.906|9|2332
Rome|IT||41.892|12.511|1|2319
Queens|US|NY|40.681|-73.837|-5|2317
Houston|US|TX|29.763|-95.363|-6|2314
Mashhad|IR||36.298|59.606|3.5|2307
Shaoxing|CN||30.002|120.579|8|2300
Nantong|CN||32.03|120.875|8|2273
Baoshan|CN||31.408|121.49|8|2266
Kowloon|HK||22.317|114.183|8|2232
Yantai|CN||37.476|121.441|8|2228
Gaziantep|TR||37.059|37.383|3|2222
Lubumbashi|CD||-11.661|27.479|2|2222
Manaus|BR||-3.102|-60.025|-4|2220
Lusaka|ZM||-15.407|28.287|2|2212
Brasília|BR||-15.78|-47.93|-3|2208
Zhuhai|CN||22.277|113.568|8|2207
Santo Domingo|DO||18.472|-69.892|-4|2202
Lomé|TG||6.129|1.222|0|2188
Multan|PK||30.197|71.478|5|2170
Havana|CU||23.133|-82.383|-5|2164
Depok|ID||-6.4|106.819|7|2164
Baotou|CN||40.652|109.844|8|2150
Paris|FR||48.853|2.349|1|2139
Coimbatore|IN||11.006|76.966|5.5|2137
Qingyang|CN||35.71|107.645|8|2125
Port Harcourt|NG||4.777|7.013|1|2120
Pretoria|ZA||-25.745|28.188|2|2113
Córdoba|AR||-31.406|-64.189|-3|2107
Mbuji-Mayi|CD||-6.136|23.59|2|2101
Aleppo|SY||36.201|37.161|3|2098
Kunshan|CN||31.378|120.954|8|2092
Al Mawşil al Jadīdah|IQ||36.333|43.106|3|2066
Weifang|CN||36.71|119.102|8|2044
Zunyi|CN||27.687|106.907|8|2038
Al Başrah al Qadīmah|IQ||30.503|47.815|3|2015
La Paz|BO||-16.5|-68.15|-4|2005
Lianyungang|CN||34.598|119.216|8|2001
Medellín|CO||6.245|-75.572|-5|2000
Indore|IN||22.718|75.833|5.5|1994
Brazzaville|CG||-4.266|15.283|1|1982
Tashkent|UZ||41.265|69.216|5|1978
Ganzhou|CN||25.847|114.933|8|1977
Almaty|KZ||43.252|76.912|5|1977
Khartoum|SD||15.552|32.532|2|1975
Hamburg|DE||53.551|9.993|1|1974
Sapporo|JP||43.067|141.35|9|1974
Songjiang|CN||31.034|121.223|8|1974
Accra|GH||5.556|-0.197|0|1963
Curitiba|BR||-25.428|-49.273|-3|1949
Ordos|CN||39.609|109.782|8|1941
Sanaa|YE||15.355|44.206|3|1937
Conakry|GN||9.538|-13.677|0|1928
Tangerang|ID||-6.178|106.63|7|1928
Tijuana|MX||32.503|-117.004|-8|1923
Hyderabad|PK||25.397|68.377|5|1921
Beirut|LB||33.893|35.502|2|1916
Jieyang|CN||23.542|116.366|8|1899
Jilin|CN||43.847|126.561|8|1896
Jiading|CN||31.386|121.245|8|1886
Bucharest|RO||44.432|26.106|2|1877
Camayenne|GN||9.535|-13.688|0|1871
Kakamega|KE||0.284|34.752|3|1868
Shangqiu|CN||34.414|115.656|8|1860
Nanchong|CN||30.795|106.085|8|1859
Tainan|TW||22.991|120.213|8|1857
Datong|CN||40.094|113.291|8|1850
Kaduna|NG||10.526|7.439|1|1850
Omdurman|SD||15.645|32.478|2|1850
Davao|PH||7.073|125.613|8|1849
Thāne|IN||19.197|72.964|5.5|1841
Iztapalapa|MX||19.355|-99.062|-6|1835
Diyarbakır|TR||37.914|40.217|3|1834
Santa Cruz de la Sierra|BO||-17.786|-63.181|-4|1831
Vadodara|IN||22.299|73.208|5.5|1822
Adana|TR||36.986|35.325|3|1817
Nanyang|CN||33.005|112.547|8|1812
Abu Dhabi|AE||24.451|54.397|4|1807
Palembang|ID||-2.917|104.746|7|1801
Sharjah|AE||25.334|55.412|4|1800
Bhopal|IN||23.255|77.403|5.5|1798
Jiangmen|CN||22.583|113.083|8|1795
Benin City|NG||6.338|5.626|1|1782
Jiangyin|CN||31.911|120.263|8|1780
Fuyang|CN||32.9|115.817|8|1769
Montréal|CA||45.509|-73.588|-5|1763
Bayan Nur|CN||40.741|107.386|8|1760
Maracaibo|VE||10.642|-71.611|-4|1753
Chaozhou|CN||23.654|116.623|8|1751
Minsk|BY||53.9|27.567|3|1742
Budapest|HU||47.498|19.04|1|1741
Qingyuan|CN||23.7|113.033|8|1738
Tai’an|CN||36.185|117.12|8|1735
Rasapūdipalem|IN||17.733|83.316|5.5|1728
Pimpri-Chinchwad|IN||18.619|73.804|5.5|1728
Caloocan|PH||14.65|120.968|8|1713
Warsaw|PL||52.23|21.012|1|1702
Soweto|ZA||-26.268|27.858|2|1695
Semarang|ID||-6.993|110.421|7|1695
Puebla|MX||19.048|-98.207|-6|1692
Vienna|AT||48.208|16.372|1|1691
Barcelona|ES||41.389|2.159|1|1686
Patna|IN||25.594|85.136|5.5|1684
Mosul|IQ||36.335|43.119|3|1683
Kallakurichi|IN||11.734|78.959|5.5|1683
Kampala|UG||0.316|32.582|3|1681
Xining|CN||36.626|101.757|8|1677
Changshu|CN||31.646|120.742|8|1677
Huainan|CN||32.626|116.997|8|1667
Rabat|MA||34.013|-6.833|1|1656
Recife|BR||-8.054|-34.881|-3|1653
Phoenix|US|AZ|33.448|-112.074|-7|1650
Suzhou|CN||33.636|116.979|8|1648
Ecatepec de Morelos|MX||19.605|-99.061|-6|1645
Lu’an|CN||31.736|116.517|8|1644
Valencia|VE||10.162|-68.0|-4|1619
Ludhiana|IN||30.912|75.854|5.5|1619
Yancheng|CN||33.358|120.157|8|1616
Novosibirsk|RU||55.023|82.932|7|1613
Erbil|IQ||36.191|44.009|3|1613
Fukuoka|JP||33.6|130.417|9|1612
Taizhou|CN||32.491|119.908|8|1607
Daqing|CN||46.583|125.0|8|1604
Manila|PH||14.604|120.982|8|1600
Wuhu|CN||31.353|118.429|8|1598
Santiago de Querétaro|MX||20.588|-100.388|-6|1594
Dazhou|CN||31.211|107.463|8|1589
Yangzhou|CN||32.397|119.436|8|1584
León de los Aldama|MX||21.122|-101.683|-6|1580
Makkah|SA||21.427|39.826|3|1579
Philadelphia|US|PA|39.952|-75.164|-5|1574
Phnom Penh|KH||11.562|104.916|7|1574
Guilin|CN||25.28|110.296|8|1572
Damascus|SY||33.51|36.291|3|1569
Quetta|PK||30.184|67.001|5|1566
Zhaoqing|CN||23.049|112.461|8|1553
Onitsha|NG||6.15|6.786|1|1553
Mianyang|CN||31.468|104.682|8|1550
Auckland|NZ||-36.849|174.763|12|1547
Isfahan|IR||32.652|51.675|3.5|1547
Wanzhou|CN||30.765|108.396|8|1546
Astana|KZ||51.18|71.446|5|1544
Harare|ZW||-17.828|31.053|2|1543
Monrovia|LR||6.301|-10.797|0|1543
Putian|CN||25.439|119.01|8|1539
Kawasaki|JP||35.521|139.717|9|1538
Goiânia|BR||-16.679|-49.254|-3|1536
San Antonio|US|TX|29.424|-98.494|-6|1527
Kobe|JP||34.691|135.183|9|1525
Stockholm|SE||59.329|18.069|1|1515
Ciudad Juárez|MX||31.72|-106.461|-7|1512
Cần Thơ|VN||10.037|105.788|7|1507
Munich|DE||48.137|11.575|1|1505
Khulna|BD||22.81|89.564|6|1501
Belém|BR||-1.456|-48.504|-3|1500
Yekaterinburg|RU||56.857|60.615|5|1495
Porto Alegre|BR||-30.033|-51.23|-3|1488
Yinchuan|CN||38.468|106.273|8|1488
Manhattan|US|NY|40.783|-73.966|-5|1488
Nashik|IN||19.997|73.791|5.5|1486
Taizhou|CN||28.663|121.433|8|1486
Asunción|PY||-25.286|-57.647|-3|1482
Yiwu|CN||29.315|120.077|8|1481
Zapopan|MX||20.721|-103.387|-6|1476
Makassar|ID||-5.149|119.432|8|1474
Adelaide|AU||-34.929|138.599|9.5|1469
Quanzhou|CN||24.914|118.586|8|1469
Madurai|IN||9.919|78.12|5.5|1466
Jinhua|CN||29.107|119.644|8|1464
Kyoto|JP||35.021|135.754|9|1464
Cixi|CN||30.176|121.246|8|1458
Changde|CN||29.032|111.698|8|1457
Kuala Lumpur|MY||3.141|101.687|8|1454
Kayseri|TR||38.732|35.485|3|1452
Kaifeng|CN||34.799|114.307|8|1452
Anshan|CN||41.124|122.99|8|1450
Karaj|IR||35.833|50.992|3.5|1448
Kathmandu|NP||27.702|85.321|5.75|1442
Daejeon|KR||36.349|127.385|9|1441
Baoji|CN||34.368|107.237|8|1438
Suqian|CN||33.949|118.296|8|1438
Liuzhou|CN||24.324|109.407|8|1437
Tirunelveli|IN||8.727|77.684|5.5|1436
Konya|TR||37.871|32.485|3|1434
Zhangjiagang|CN||31.865|120.539|8|1432
Agra|IN||27.183|78.017|5.5|1430
South Tangerang|ID||-6.289|106.718|7|1430
Tabriz|IR||38.08|46.292|3.5|1425
Kharkiv|UA||49.982|36.255|2|1421
Jinjiang|CN||24.82|118.574|8|1416
Faridabad|IN||28.411|77.313|5.5|1414
Bozhou|CN||33.877|115.77|8|1409
Qujing|CN||25.483|103.783|8|1408
San Diego|US|CA|32.716|-117.165|-8|1404
Gwangju|KR||35.155|126.916|9|1401
Zhanjiang|CN||21.234|110.387|8|1401
Fushun|CN||41.887|123.944|8|1401
Rājkot|IN||22.292|70.793|5.5|1391
Luoyang|CN||34.673|112.437|8|1391
Guadalajara|MX||20.677|-103.347|-6|1386
The Bronx|US|NY|40.85|-73.866|-5|1385
Guankou|CN||28.159|113.627|8|1380
Huế|VN||16.462|107.595|7|1380
Milan|IT||45.464|9.19|1|1371
Najafgarh|IN||28.609|76.98|5.5|1365
N'Djamena|TD||12.107|15.044|1|1360
Handan|CN||36.61|114.488|8|1358
Bannu|PK||32.985|70.604|5|1358
Yichang|CN||30.714|111.285|8|1350
Antananarivo|MG||-18.914|47.536|3|1350
Heze|CN||35.239|115.474|8|1347
Abobo|CI||5.416|-4.016|0|1340
Jamshedpur|IN||22.803|86.185|5.5|1339
Douala|CM||4.048|9.704|1|1338
Antalya|TR||36.908|30.696|3|1335
Basrah|IQ||30.509|47.78|3|1327
Dallas|US|TX|32.783|-96.807|-6|1326
Saitama|JP||35.908|139.657|9|1325
Gorakhpur|IN||29.448|75.672|5.5|1325
Niamey|NE||13.514|2.11|1|1324
Liupanshui|CN||26.594|104.833|8|1321
Taguig|PH||14.524|121.079|8|1308
Maoming|CN||21.666|110.914|8|1308
Calgary|CA||51.05|-114.085|-7|1307
Tripoli|LY||32.887|13.187|2|1303
Madinah|SA||24.469|39.614|3|1300
Yaoundé|CM||3.867|11.517|1|1299
Batam|ID||1.149|104.025|7|1297
Qinzhou|CN||21.982|108.651|8|1296
Luohe|CN||33.574|114.033|8|1295
Xiangyang|CN||32.042|112.145|8|1295
Yangjiang|CN||21.856|111.963|8|1293
Yixing|CN||31.361|119.82|8|1286
Pimpri|IN||18.623|73.807|5.5|1285
Da Nang|VN||16.068|108.221|7|1276
Amman|JO||31.955|35.945|3|1276
Budta|PH||7.204|124.44|8|1274
Belgrade|RS||44.804|20.465|1|1274
Biên Hòa|VN||10.945|106.824|7|1272
Qingpu|CN||31.154|121.114|8|1271
Montevideo|UY||-34.903|-56.188|-3|1271
Xuchang|CN||34.032|113.863|8|1266
Kalyān|IN||19.244|73.136|5.5|1262
Zigong|CN||29.342|104.777|8|1262
Nizhniy Novgorod|RU||56.329|44.002|3|1259
Jepara|ID||-6.592|110.671|7|1258
Maputo|MZ||-25.966|32.583|2|1255
Xuzhou|CN||34.204|117.284|8|1254
Dammam|SA||26.434|50.103|3|1253
Ra’s Bayrūt|LB||33.9|35.483|2|1252
Neijiang|CN||29.584|105.062|8|1251
Shiraz|IR||29.61|52.531|3.5|1250
Heshan|CN||28.569|112.347|8|1250
Dombivali|IN||19.217|73.083|5.5|1247
Kananga|CD||-5.896|22.417|2|1247
Kazan|RU||55.789|49.122|3|1244
Jining|CN||35.405|116.581|8|1241
Barquisimeto|VE||10.065|-69.357|-4|1241
Shubrā al Khaymah|EG||30.125|31.251|2|1240
Putuo|CN||31.251|121.39|8|1239
Port-au-Prince|HT||18.543|-72.339|-5|1235
Suwon|KR||37.291|127.009|9|1235
Xinyang|CN||32.123|114.066|8|1230
Liaocheng|CN||36.451|116.002|8|1230
Jinzhong|CN||37.684|112.755|8|1227
Callao|PE||-12.052|-77.135|-5|1226
Meerut|IN||28.98|77.706|5.5|1223
Virār|IN||19.456|72.811|5.5|1222
Nowrangapur|IN||19.231|82.548|5.5|1221
Karbala|IQ||32.616|44.025|3|1219
Changzhi|CN||36.184|113.105|8|1215
Tianshui|CN||34.58|105.742|8|1213
Sadr City|IQ||33.389|44.458|3|1212
Yangpu|CN||31.262|121.519|8|1211
Mombasa|KE||-4.055|39.664|3|1208
Mandalay|MM||21.975|96.084|6.5|1208
Srinagar|IN||34.086|74.806|5.5|1206
Barranquilla|CO||10.969|-74.781|-5|1206
Chelyabinsk|RU||55.161|61.429|5|1202
Mérida|MX||20.967|-89.623|-6|1201
Hiroshima|JP||34.4|132.45|9|1201
Santiago de los Caballeros|DO||19.45|-70.691|-4|1200
Shymkent|KZ||42.31|69.6|5|1200
Weinan|CN||34.504|109.509|8|1199
Ghāziābād|IN||28.665|77.439|5.5|1199
Matola|MZ||-25.962|32.459|2|1199
Dhanbad|IN||23.798|86.43|5.5|1196
Arequipa|PE||-16.399|-71.537|-5|1196
Hong Kong Island|HK||22.263|114.184|8|1196
Fes|MA||34.033|-5.0|1|1192
Gustavo Adolfo Madero|MX||19.494|-99.111|-6|1186
Nouakchott|MR||18.086|-15.979|0|1185
Kisangani|CD||0.515|25.191|2|1182
Jiaxing|CN||30.752|120.75|8|1180
Aurangabad|IN||19.878|75.342|5.5|1175
Zhongwei|CN||37.511|105.191|8|1175
Omsk|RU||54.992|73.369|6|1172
Pikine|SN||14.765|-17.391|0|1171
Guarulhos|BR||-23.463|-46.533|-3|1170
Pekanbaru|ID||0.517|101.442|7|1168
Panjin|CN||41.121|122.074|8|1166
Bandar Lampung|ID||-5.429|105.261|7|1166
Prague|CZ||50.088|14.421|1|1166
Varanasi|IN||25.317|83.01|5.5|1164
Jiujiang|CN||29.705|116.002|8|1164
Samara|RU||53.208|50.136|4|1163
Aba|NG||5.107|7.367|1|1160
Amritsar|IN||31.622|74.875|5.5|1159
Birmingham|GB||52.481|-1.9|0|1158
Copenhagen|DK||55.676|12.566|1|1154
Sofia|BG||42.698|23.324|2|1153
Anyang|CN||36.096|114.383|8|1147
Yerevan|AM||40.178|44.513|4|1145
Luohu District|CN||22.547|114.131|8|1144
Vijayawada|IN||16.507|80.647|5.5|1143
Fengxiang|CN||30.858|121.468|8|1141
Bijie|CN||27.302|105.286|8|1137
Monterrey|MX||25.684|-100.317|-6|1136
Kigali|RW||-1.95|30.059|2|1133
Rostov-on-Don|RU||47.22|39.708|3|1130
Zhuzhou|CN||27.833|113.15|8|1130
Malingao|PH||7.161|124.475|8|1122
Touba|SN||14.862|-15.875|0|1121
Ufa|RU||54.743|55.968|5|1121
Ranchi|IN||23.343|85.309|5.5|1120
Shangrao|CN||28.452|117.943|8|1116
Lilongwe|MW||-13.967|33.787|2|1116
Huaibei|CN||33.974|116.792|8|1113
Maiduguri|NG||11.847|13.157|1|1110
Xuhui|CN||31.196|121.447|8|1110
Meishan|CN||30.044|103.837|8|1108
Mwanza|TZ||-2.517|32.9|3|1105
Ulsan|KR||35.537|129.317|9|1098
Sendai|JP||38.267|140.867|9|1097
Krasnoyarsk|RU||56.037|92.931|7|1091
Fuzhou|CN||27.96|116.333|8|1090
Guigang|CN||23.116|109.595|8|1086
Oslo|NO||59.913|10.746|1|1083
Jabalpur|IN||23.167|79.95|5.5|1082
Ilorin|NG||8.497|4.542|1|1080
Aden|YE||12.78|45.039|3|1080
Bogor|ID||-6.594|106.789|7|1078
Ciudad Nezahualcoyotl|MX||19.401|-99.015|-6|1077
Hengyang|CN||26.889|112.619|8|1076
Prayagraj|IN||25.445|81.843|5.5|1073
Trujillo|PE||-8.116|-79.03|-5|1068
Visakhapatnam|IN||17.68|83.202|5.5|1063
Goyang-si|KR||37.656|126.835|9|1062
Yulin|CN||22.631|110.147|8|1057
Jodhpur|IN||26.268|73.006|5.5|1056
Gwalior|IN||26.23|78.173|5.5|1054
Jingzhou|CN||30.35|112.19|8|1052
Gqeberha|ZA||-33.961|25.615|2|1050
Tbilisi|GE||41.691|44.834|4|1049
Voronezh|RU||51.668|39.192|3|1048
Xinxiang|CN||35.19|113.802|8|1047
Yichun|CN||27.833|114.4|8|1046
Sokoto|NG||13.063|5.243|1|1040
Jos|NG||9.928|8.892|1|1040
Tangier|MA||35.767|-5.8|1|1035
Teni|IN||10.011|77.478|5.5|1035
Xianyang|CN||34.338|108.703|8|1034
Mexicali|MX||32.628|-115.454|-8|1033
Pointe-Noire|CG||-4.776|11.864|1|1032
Maceió|BR||-9.666|-35.735|-3|1032
Campinas|BR||-22.906|-47.061|-3|1032
Sanya|CN||18.254|109.509|8|1031
Rangpur|BD||25.747|89.252|6|1031
Kirkuk|IQ||35.468|44.392|3|1031
Ashgabat|TM||37.95|58.383|5|1030
Shaoguan|CN||24.8|113.583|8|1028
Howrah|IN||22.577|88.319|5.5|1028
Raipur|IN||21.233|81.633|5.5|1027
Changwon|KR||35.228|128.681|9|1026
Longyan|CN||25.075|117.018|8|1025
Köln|DE||50.933|6.95|1|1025
Dublin|IE||53.333|-6.249|0|1024
Tiruchirappalli|IN||10.816|78.697|5.5|1023
Yongzhou|CN||26.424|111.613|8|1021
Brussels|BE||50.85|4.349|1|1019
Zamboanga|PH||6.91|122.074|8|1019
Ottawa|CA||45.411|-75.698|-5|1017
Huzhou|CN||30.87|120.093|8|1016
Volgograd|RU||48.714|44.498|3|1014
Khartoum North|SD||15.649|32.535|2|1012
Edmonton|CA||53.55|-113.469|-7|1011
Odesa|UA||46.486|30.744|2|1011
Wuwei|CN||37.927|102.632|8|1010
Jacksonville|US|FL|30.332|-81.656|-5|1010
Fort Worth|US|TX|32.725|-97.321|-6|1008
Hanzhong|CN||33.075|107.022|8|1007
Hezhou|CN||24.404|111.567|8|1005
Pest|HU||47.5|19.083|1|1002
Kota|IN||25.183|75.839|5.5|1002
Zhu Cheng City|CN||35.995|119.403|8|1000
Shivaji Nagar|IN||18.53|73.853|5.5|1000
Dongying|CN||37.463|118.492|8|999
Luzhou|CN||28.89|105.426|8|999
San Jose|US|CA|37.339|-121.895|-8|997
Sholapur|IN||17.672|75.91|5.5|997
Marrakesh|MA||31.634|-8.0|1|996
Guatemala City|GT||14.641|-90.513|-6|995
Meizhou|CN||24.289|116.118|8|992
Yueyang|CN||29.375|113.095|8|991
Laiwu|CN||36.193|117.657|8|990
Benxi|CN||41.289|123.765|8|988
Esenyurt|TR||41.027|28.677|3|984
Perm|RU||58.01|56.25|5|982
Zaria|NG||11.111|7.723|1|980
Kennedy|CO||4.617|-74.146|-5|980
Chiba|JP||35.6|140.117|9|980
Pingdingshan|CN||33.731|113.316|8|979
Ciudad Guayana|VE||8.351|-62.641|-4|978
Sargodha|PK||32.086|72.674|5|976
Austin|US|TX|30.267|-97.743|-6|974
Managua|NI||12.133|-86.25|-6|973
Bengbu|CN||32.941|117.361|8|973
Salé|MA||34.053|-6.798|1|972
Jerusalem|IL||31.769|35.216|2|972
Chandigarh|IN||30.736|76.788|5.5|971
Dnipro|UA||48.467|35.041|2|969
Cebu City|PH||10.317|123.891|8|965
Sanhe|CN||39.98|117.069|8|965
Tiruppur|IN||11.115|77.355|5.5|963
Guwahati|IN||26.184|91.746|5.5|962
Xiangtan|CN||27.85|112.9|8|959
Linfen|CN||36.089|111.519|8|959
Victoria|HK||22.288|114.144|8|957
Zhenjiang|CN||32.211|119.455|8|951
Enugu|NG||6.441|7.499|1|950
Rosario|AR||-32.947|-60.639|-3|948
Sulţānah|SA||24.493|39.586|3|947
Huludao|CN||40.752|120.836|8|944
Hubballi|IN||15.348|75.134|5.5|944
Padang|ID||-0.949|100.354|7|943
Kitakyushu|JP||33.852|130.85|9|941
Taiz|YE||13.58|44.021|3|941
Setagaya|JP||35.642|139.647|9|940
Kingston|JM||17.997|-76.794|-5|938
Jing’an|CN||31.22|121.416|8|936
Baoshan|CN||25.116|99.164|8|936
Rui’an|CN||27.776|120.659|8|927
Chihuahua|MX||28.635|-106.089|-6|926
Nay Pyi Taw|MM||19.745|96.13|6.5|925
Eskişehir|TR||39.777|30.521|3|922
Mysuru|IN||12.298|76.639|5.5|921
Salem|IN||11.654|78.155|5.5|917
São Luís|BR||-2.53|-44.303|-3|917
Seongnam-si|KR||37.439|127.138|9|915
Cartagena|CO||10.398|-75.493|-5|915
Antipolo|PH||14.626|121.123|8|914
Columbus|US|OH|39.961|-82.999|-5|913
Sialkot|PK||32.493|74.531|5|912
Charlotte|US|NC|35.227|-80.843|-5|911
Laibin|CN||23.747|109.222|8|910
Warri|NG||5.517|5.75|1|910
Naples|IT||40.852|14.268|1|909
Xiaogan|CN||30.927|113.922|8|908
Campo Grande|BR||-20.443|-54.646|-4|906
Ziyang|CN||30.121|104.648|8|906
Bobo-Dioulasso|BF||11.181|-4.295|0|905
Bahawalpur|PK||29.398|71.675|5|904
Quzhou|CN||28.959|118.869|8|903
Blantyre|MW||-15.785|35.009|2|903
Donetsk|UA||48.023|37.802|2|902
Abū Ghurayb|IQ||33.306|44.185|3|900
Qom|IR||34.64|50.876|3.5|900
Bishkek|KG||42.87|74.59|6|900
Zaozhuang|CN||34.865|117.554|8|900
Krasnodar|RU||45.045|38.982|3|900
Natal|BR||-5.795|-35.209|-3|897
Pingxiang|CN||27.617|113.854|8|894
Malang|ID||-7.98|112.63|7|889
Cancún|MX||21.174|-86.847|-5|889
Indianapolis|US|IN|39.768|-86.158|-5|888
Gurugram|IN||28.46|77.026|5.5|887
Bhubaneswar|IN||20.272|85.834|5.5|885
Zhoushan|CN||29.989|122.205|8|883
Qiqihar|CN||47.339|123.962|8|882
Mulenvos|AO||-8.867|13.334|1|882
Sulaymaniyah|IQ||35.565|45.433|3|878
Marseille|FR||43.297|5.381|1|877
Puning|CN||23.311|116.169|8|875
Bhiwandi|IN||19.3|73.059|5.5|874
Soshanguve|ZA||-25.473|28.099|2|872
Teresina|BR||-5.089|-42.802|-3|871
Ankang|CN||32.68|109.017|8|870
Jalandhar|IN||31.326|75.579|5.5|869
Rotterdam|NL||51.922|4.479|1|868
Langfang|CN||39.521|116.715|8|868
Viana|AO||-8.906|13.375|1|866
Jiaozuo|CN||35.239|113.239|8|865
Samarinda|ID||-0.492|117.146|8|865
Rohini|IN||28.743|77.068|5.5|860
Wanxian|CN||30.816|108.374|8|860
Guang’an|CN||30.474|106.637|8|858
Johor Bahru|MY||1.466|103.758|8|858
Arifwala|PK||30.291|73.066|5|854
Pasig City|PH||14.587|121.061|8|853
Cheongju-si|KR||36.637|127.49|9|852
Kanayannur|IN||9.967|76.267|5.5|851
Tegucigalpa|HN||14.082|-87.207|-6|851
Bucheon-si|KR||37.499|126.783|9|851
Thanh Hóa|VN||19.8|105.767|7|850
Turin|IT||45.07|7.687|1|847
Al Ain City|AE||24.192|55.761|4|847
Libreville|GA||0.392|9.454|1|846
Saratov|RU||51.54|45.99|4|845
Ulan Bator|MN||47.908|106.883|8|845
Weihai|CN||37.509|122.114|8|844
Takeo|KH||10.991|104.785|7|844
Nova Iguaçu|BR||-22.759|-43.451|-3|843
Cochabamba|BO||-17.382|-66.16|-4|841
Ahvaz|IR||31.319|48.684|3.5|841
Vientiane|LA||17.967|102.6|7|841
Zhabei|CN||31.259|121.46|8|840
Xinyu|CN||27.804|114.933|8|839
Pietermaritzburg|ZA||-29.617|30.393|2|839
Yibin|CN||28.759|104.64|8|836
Naucalpan de Juárez|MX||19.479|-99.24|-6|834
Kampung Baru Subang|MY||3.15|101.533|8|834
Bouaké|CI||7.694|-5.03|0|832
Taicang|CN||31.448|121.094|8|831
San Francisco|US|CA|37.775|-122.419|-8|828
Sakai|JP||34.582|135.467|9|826
Valencia|ES||39.474|-0.38|1|824
Jinshan|CN||30.836|121.294|8|823
Chenzhou|CN||25.8|113.033|8|823
Duque de Caxias|BR||-22.786|-43.312|-3|818
João Pessoa|BR||-7.115|-34.863|-3|818
Bukavu|CD||-2.491|28.843|2|817
Kraków|PL||50.061|19.937|1|817
Barcelona|VE||10.138|-64.688|-4|815
Bangui|CF||4.361|18.555|1|812
Hermosillo|MX||29.089|-110.967|-7|812
Bhayandar|IN||19.302|72.851|5.5|809
Culiacán|MX||24.802|-107.394|-7|808
Petaling Jaya|MY||3.107|101.607|8|808
Anqing|CN||30.514|117.047|8|804
Oran|DZ||35.699|-0.636|1|803
Freetown|SL||8.487|-13.236|0|803
San Pedro Sula|HN||15.506|-88.026|-6|801
Narela|IN||28.853|77.093|5.5|800
Xingtai|CN||37.062|114.493|8|799
Niigata|JP||37.923|139.041|9|798
Muscat|OM||23.584|58.408|4|797
Zarqa|JO||32.073|36.088|3|793
Çankaya|TR||39.918|32.863|3|792
Küçükçekmece|TR||40.991|28.771|3|792
Hamamatsu|JP||34.7|137.733|9|792
Kolwezi|CD||-10.715|25.467|2|790
Vinh|VN||18.673|105.692|7|790
Thiruvananthapuram|IN||8.486|76.949|5.5|788
Zhaotong|CN||27.317|103.717|8|788
Panzhihua|CN||26.585|101.713|8|787
Chuzhou|CN||32.322|118.298|8|783
Seattle|US|WA|47.606|-122.332|-8|781
Port Said|EG||31.265|32.302|2|781
Cúcuta|CO||7.907|-72.505|-5|777
Homs|SY||34.724|36.726|3|775
Xuancheng|CN||30.953|118.755|8|774
Ibb|YE||13.967|44.183|3|772
Tasikmalaya|ID||-7.327|108.221|7|771
Nampula|MZ||-15.116|39.267|2|770
Shangyu|CN||30.016|120.871|8|770
Bujumbura|BI||-3.382|29.361|2|769
Tyumen|RU||57.152|65.527|5|768
Erzurum|TR||39.909|41.277|3|768
Anshun|CN||26.25|105.933|8|765
Dodoma|TZ||-6.172|35.739|3|765
Rajshahi|BD||24.374|88.601|6|764
Dera Ismail Khan|PK||31.831|70.902|5|763
Sorocaba|BR||-23.502|-47.458|-3|762
Wuzhou|CN||23.481|111.288|8|762
Ipoh|MY||4.584|101.083|8|760
Qinhuangdao|CN||39.941|119.589|8|760
Benghazi|LY||32.115|20.069|2|757
Alīgarh|IN||27.881|78.075|5.5|753
Shaoyang|CN||27.238|111.462|8|753
Malatya|TR||38.35|38.317|3|750
Winnipeg|CA||49.884|-97.147|-6|750
Ōta|JP||35.561|139.716|9|748
Andijon|UZ||40.783|72.351|5|748
Bareilly|IN||28.367|79.432|5.5|745
Buraydah|SA||26.326|43.975|3|745
São Bernardo do Campo|BR||-23.694|-46.565|-3|743
Hegang|CN||47.347|130.29|8|743
Morelia|MX||19.701|-101.184|-6|743
Riga|LV||56.946|24.106|2|743
Amsterdam|NL||52.374|4.89|1|742
Cagayan de Oro|PH||8.482|124.647|8|742
Ma’anshan|CN||31.686|118.51|8|742
Shah Alam|MY||3.085|101.533|8|741
Bağcılar|TR||41.039|28.857|3|740
Shizuishan|CN||38.981|106.389|8|739
Kumamoto|JP||32.806|130.692|9|739
Oyo|NG||7.854|3.932|1|736
Serang|ID||-6.115|106.154|7|736
Torreón|MX||25.544|-103.419|-6|735
Deyang|CN||31.13|104.382|8|735
Abeokuta|NG||7.156|3.345|1|735
Al Ḩudaydah|YE||14.798|42.955|3|735
Yangquan|CN||37.858|113.563|8|731
Akure|NG||7.253|5.193|1|730
Denver|US|CO|39.739|-104.985|-7|729
Osasco|BR||-23.532|-46.792|-3|729
Kikolo|AO||-8.781|13.334|1|728
Maianga|AO||-8.847|13.237|1|728
São José dos Campos|BR||-23.179|-45.887|-3|727
Álvaro Obregón|MX||19.359|-99.203|-6|727
Aihara|JP||35.6|139.317|9|725
Evaton|ZA||-26.533|27.85|2|725
Valenzuela|PH||14.7|120.967|8|725
Muzaffarābād|PK||34.37|73.471|5|725
Okayama|JP||34.65|133.933|9|725
San Luis Potosí|MX||22.152|-100.971|-6|723
Aguascalientes|MX||21.883|-102.284|-6|722
General Santos|PH||6.113|125.172|8|722
Zhumadian|CN||32.984|114.026|8|722
Morādābād|IN||28.839|78.777|5.5|721
Sagamihara|JP||35.567|139.242|9|721
Mississauga|CA||43.579|-79.658|-5|718
Lviv|UA||49.838|24.023|2|717
Namangan|UZ||40.998|71.673|5|713
Zaporizhzhya|UA||47.852|35.117|2|710
Zanzibar|TZ||-6.164|39.198|3|710
Saltillo|MX||25.426|-100.98|-6|710
Latakia|SY||35.531|35.791|3|709
Subang Jaya|MY||3.044|101.581|8|708
Warangal|IN||18.0|79.583|5.5|705
Paranaque City|PH||14.482|121.017|8|703
Tolyatti|RU||53.53|49.346|4|703
Santo Domingo Oeste|DO||18.5|-70.0|-4|701
Santo Domingo Este|DO||18.485|-69.848|-4|700
Dhārāvi|IN||19.05|72.867|5.5|700
Battagram|PK||34.677|73.023|5|700
Suez|EG||29.974|32.526|2|700
Changzhi|CN||35.209|111.739|8|700
Ribeirão Preto|BR||-21.177|-47.81|-3|699
Agadir|MA||30.42|-9.598|1|698
Edogawe|JP||35.692|139.873|9|698
Sarajevo|BA||43.849|18.356|1|697
Balikpapan|ID||-1.268|116.829|8|695
Adachi|JP||35.763|139.808|9|695
Changning|CN||31.217|121.421|8|695
Bauchi|NG||10.31|9.844|1|694
Shizuoka|JP||34.983|138.383|9|693
Tunis|TN||36.819|10.166|1|693
Zhangjiakou|CN||40.783|114.871|8|693
Washington|US|DC|38.895|-77.036|-5|690
Nashville|US|TN|36.166|-86.784|-6|689
Fuxin|CN||42.016|121.659|8|689
Ta’if|SA||21.27|40.416|3|689
Changsha|CN||22.381|112.685|8|688
Huangshi|CN||30.247|115.048|8|688
Liaoyang|CN||41.272|123.173|8|688
Hlaingthaya|MM||16.85|96.067|6.5|688
Beira|MZ||-19.844|34.839|2|688
Hongkou|CN||31.25|121.489|8|688
Zaragoza|ES||41.656|-0.877|1|687
Sevilla|ES||37.383|-5.973|1|687
Baise|CN||23.89|106.627|8|686
Pontianak|ID||-0.032|109.325|7|686
Situbondo|ID||-7.706|114.01|7|686
Agege|NG||6.616|3.333|1|684
Binzhou|CN||37.367|118.017|8|683
Oklahoma City|US|OK|35.468|-97.516|-6|681
Yuncheng|CN||35.023|110.993|8|680
Dezhou|CN||37.447|116.367|8|680
Dushanbe|TJ||38.536|68.779|5|679
Cotonou|BJ||6.365|2.418|1|679
El Paso|US|TX|31.759|-106.487|-7|679
Gorakhpur|IN||26.766|83.369|5.5|674
Guadalupe|MX||25.677|-100.259|-6|674
Wrocław|PL||51.103|17.03|1|673
Denpasar|ID||-8.65|115.217|8|670
Guntur|IN||16.3|80.457|5.5|670
Katsina|NG||12.991|7.602|1|670
Sanmenxia|CN||34.781|111.193|8|669
E’zhou|CN||30.396|114.887|8|669
Madīnat an Naşr|EG||30.067|31.3|2|668
Camama|AO||-8.936|13.265|1|667
Tabuk|SA||28.4|36.572|3|667
Kitwe|ZM||-12.802|28.213|2|666
Bulawayo|ZW||-20.15|28.583|2|666
Mudanjiang|CN||44.548|129.626|8|666
Aracaju|BR||-10.911|-37.072|-3|665
Athens|GR||37.984|23.728|2|664
Zagreb|HR||45.814|15.978|1|664
Leshan|CN||29.562|103.764|8|663
Santo André|BR||-23.664|-46.538|-3|662
Vancouver|CA||49.25|-123.119|-8|662
Rizhao|CN||35.414|119.529|8|662
Helsinki|FI||60.17|24.935|2|659
Cheonan|KR||36.806|127.152|9|659
Acapulco de Juárez|MX||16.849|-99.909|-6|659
Banjarmasin|ID||-3.32|114.591|8|658
Puducherry|IN||11.934|79.83|5.5|657
Suining|CN||30.508|105.573|8|657
Brampton|CA||43.683|-79.766|-5|656
Golfe|AO||-8.866|13.262|1|656
Puyang|CN||35.756|115.044|8|656
Soacha|CO||4.579|-74.217|-5|655
Boston|US|MA|42.358|-71.06|-5|654
Tlalnepantla|MX||19.54|-99.195|-6|653
Jājmau|IN||26.43|80.409|5.5|653
Portland|US|OR|45.523|-122.676|-8|653
Calumbo|AO||-9.147|13.419|1|652
Tlaquepaque|MX||20.641|-103.293|-6|650
Frankfurt am Main|DE||50.116|8.684|1|650
Macau|MO||22.201|113.546|8|649
Palermo|IT||38.117|13.364|1|648
Izhevsk|RU||56.852|53.199|4|648
Colombo|LK||6.935|79.849|5.5|648
Maturín|VE||9.746|-63.183|-4|647
Amravati|IN||20.933|77.75|5.5|647
Detroit|US|MI|42.331|-83.046|-5|646
Osogbo|NG||7.771|4.557|1|645
Honchō|JP||35.701|139.986|9|645
Bikaner|IN||28.018|73.315|5.5|644
Jaboatão dos Guararapes|BR||-8.113|-35.015|-3|644
Hoji ya Henda|AO||-8.805|13.29|1|642
Las Vegas|US|NV|36.175|-115.137|-8|642
New South Memphis|US|TN|35.087|-90.057|-6|642
Hwaseong-si|KR||37.207|126.817|9|641
Gold Coast|AU||-28.0|153.431|10|641
Łódź|PL||51.771|19.474|1|640
Jeonju|KR||35.822|127.149|9|638
Chongming|CN||31.619|121.696|8|638
Al Aḩmadī|KW||29.077|48.084|3|637
Cuenca|EC||-2.895|-78.996|-5|637
Chisinau|MD||47.009|28.859|2|636
Likasi|CD||-10.983|26.738|2|636
Jambi City|ID||-1.6|103.617|7|635
Hebi|CN||35.732|114.286|8|635
Comilla|BD||23.462|91.185|6|635
Tshikapa|CD||-6.416|20.8|2|635
Chunian|PK||30.966|73.979|5|634
Kochi|IN||9.94|76.26|5.5|634
Memphis|US|TN|35.15|-90.049|-6|633
Jingmen|CN||31.034|112.205|8|633
Barnaul|RU||53.362|83.728|7|632
Dandong|CN||40.129|124.395|8|632
Piura|PE||-5.182|-80.657|-5|630
Bhilai|IN||21.209|81.428|5.5|628
Ndola|ZM||-12.959|28.637|2|628
Contagem|BR||-19.932|-44.054|-3|627
Ulyanovsk|RU||54.328|48.387|4|627
Djibouti|DJ||11.589|43.145|3|627
Glasgow|GB||55.865|-4.258|0|626
Panshan|CN||41.188|122.049|8|625
Louisville|US|KY|38.254|-85.759|-5|624
Irkutsk|RU||52.296|104.291|8|624
Ansan-si|KR||37.324|126.822|9|623
Al Mansurah|EG||31.036|31.381|2|622
Kermanshah|IR||34.314|47.065|3.5|621
Feira de Santana|BR||-12.267|-38.967|-3|620
Jiaozhou|CN||36.284|120.003|8|619
Düsseldorf|DE||51.223|6.779|1|619
Suizhou|CN||31.711|113.363|8|619
Villa Nueva|GT||14.525|-90.585|-6|618
Khabarovsk|RU||48.462|135.097|10|618
Cuiabá|BR||-15.596|-56.097|-4|618
Arusha|TZ||-3.367|36.683|3|618
Las Piñas|PH||14.451|120.983|8|616
Chizhou|CN||30.661|117.478|8|615
Coyoacán|MX||19.347|-99.162|-6|614
Stuttgart|DE||48.782|9.177|1|613
Ya'an|CN||29.985|102.999|8|612
Cuttack|IN||20.465|85.879|5.5|610
Borivli|IN||19.235|72.86|5.5|610
Chiclayo|PE||-6.77|-79.855|-5|609
Yaroslavl|RU||57.63|39.874|3|609
Gothenburg|SE||57.707|11.967|1|608
Kawaguchi|JP||35.805|139.711|9|607
Bukit Rahman Putra|MY||3.217|101.561|8|607
Jhang Sadr|PK||31.27|72.317|5|607
Ha'il|SA||27.522|41.691|3|606
Bhavnagar|IN||21.763|72.153|5.5|606
Benoni|ZA||-26.188|28.321|2|605
Vladivostok|RU||43.106|131.874|10|605
Jinzhou|CN||41.108|121.142|8|604
Tuxtla|MX||16.754|-93.116|-6|604
Kryvyy Rih|UA||47.906|33.394|2|604
Sanming|CN||26.249|117.619|8|602
Islamabad|PK||33.721|73.043|5|602
Sāngli|IN||16.854|74.564|5.5|601
Jamnagar|IN||22.473|70.067|5.5|601
Lubango|AO||-14.917|13.492|1|601
Pokhara|NP||28.267|83.969|5.75|600
Shuangyashan|CN||46.677|131.133|8|600
Borama|SO||9.936|43.183|3|598
Pallabi|BD||23.825|90.37|6|598
Luancheng|CN||37.885|114.646|8|597
Makhachkala|RU||42.978|47.5|3|596
Anyang-si|KR||37.392|126.927|9|596
Huambo|AO||-12.776|15.739|1|595
Samarkand|UZ||39.655|66.964|5|595
Mengzi|CN||23.368|103.382|8|595
Kagoshima|JP||31.567|130.55|9|595
Mukalla|YE||14.542|49.124|3|595
Rasht|IR||37.276|49.589|3.5|595
Mar del Plata|AR||-38.0|-57.556|-3|593
Essen|DE||51.457|7.012|1|593
Al Maḩallah al Kubrá|EG||30.971|31.167|2|593
Málaga|ES||36.72|-4.42|1|592
Shekhupura|PK||31.713|73.986|5|591
Yingkou|CN||40.665|122.232|8|591
Zhangzhou|CN||24.513|117.656|8|590
Reynosa|MX||26.08|-98.285|-6|589
Thuận An|VN||10.924|106.714|7|589
Dortmund|DE||51.515|7.466|1|588
Suginami|JP||36.201|140.284|9|588
Baltimore|US|MD|39.29|-76.612|-5|586
Itabashi|JP||35.749|139.715|9|584
New Kingston|JM||18.007|-76.783|-5|584
Pelentong|MY||1.524|103.824|8|584
Cimahi|ID||-6.872|107.543|7|582
Londrina|BR||-23.31|-51.163|-3|581
Bucaramanga|CO||7.125|-73.119|-5|581
Genoa|IT||44.405|8.944|1|580
Hachiōji|JP||35.656|139.324|9|579
Malacca|MY||2.196|102.24|8|579
Nha Trang|VN||12.245|109.194|7|579
Kerman|IR||30.283|57.079|3.5|578
Orūmīyeh|IR||37.553|45.076|3.5|577
Bahçelievler|TR||41.002|28.86|3|577
Tanta|EG||30.788|31.002|2|577
Jammu|IN||32.735|74.862|5.5|576
Iskandar Puteri|MY||1.393|103.623|8|576
Calamba|PH||14.212|121.165|8|575
Tlalpan|MX||19.295|-99.162|-6|575
Herāt|AF||34.348|62.2|4.5|574
Gujrat|PK||32.574|74.075|5|574
Tomsk|RU||56.5|84.982|7|574
Umraniye|TR||41.016|29.125|3|573
Shihezi|CN||44.302|86.037|6|573
South Boston|US|MA|42.333|-71.049|-5|571
Nakuru|KE||-0.307|36.072|3|571
Hamilton|CA||43.25|-79.85|-5|569
Irbid|JO||32.556|35.85|3|569
Manchester|GB||53.481|-2.237|0|569
Kota Bharu|MY||6.124|102.243|8|569
Surrey|CA||49.106|-122.825|-8|568
Meknes|MA||33.894|-5.547|1|568
Puente Alto|CL||-33.612|-70.576|-4|568
Nyala|SD||12.049|24.881|2|566
Dresden|DE||51.051|13.738|1|565
Orenburg|RU||51.767|55.099|5|565
Albuquerque|US|NM|35.084|-106.651|-7|565
Bokāro|IN||23.669|86.152|5.5|564
Asmara|ER||15.338|38.932|3|564
Sukkur|PK||27.703|68.859|5|564
Uberlândia|BR||-18.919|-48.277|-3|564
Milwaukee|US|WI|43.039|-87.906|-6|564
Chợ Lớn|VN||10.75|106.65|7|561
Wenchang|CN||19.552|110.803|8|561
Ile-Ife|NG||7.482|4.56|1|560
Gombe|NG||10.29|11.167|1|560
Hamhŭng|KP||39.918|127.536|9|559
Kemerovo|RU||55.354|86.104|7|559
Nasiriyah|IQ||31.058|46.257|3|558
Bloemfontein|ZA||-29.121|26.214|2|557
Sheffield|GB||53.383|-1.466|0|556
Santiago de Cuba|CU||20.023|-75.822|-5|556
Siping|CN||43.161|124.378|8|556
Cuautitlán Izcalli|MX||19.644|-99.216|-6|555
Benguela|AO||-12.577|13.403|1|555
Chuxiong|CN||25.036|101.546|8|555
Balbala|DJ||11.562|43.107|3|554
Huaihua|CN||27.563|110.004|8|553
Muntinlupa|PH||14.39|121.047|8|552
Bình Thạnh|VN||10.811|106.706|7|552
Zahedan|IR||29.496|60.863|3.5|552
Banqiao|TW||25.014|121.467|8|551
Nanded|IN||19.16|77.315|5.5|551
Kozhikode|IN||11.248|75.78|5.5|550
Ulanqab|CN||40.993|113.133|8|550
Cabinda|AO||-5.562|12.195|1|550
Ajegunle|NG||6.452|3.331|1|550
Pristina|XK||42.673|21.167|1|550
Jiamusi|CN||46.797|130.311|8|550
Korla|CN||41.761|86.152|6|549
Kolhāpur|IN||16.696|74.232|5.5|549
Porto Velho|BR||-8.762|-63.904|-4|549
San Miguel de Tucumán|AR||-26.816|-65.211|-3|549
Kuantan|MY||3.808|103.326|8|548
Sevastopol|UA||44.608|33.521|3|548
Nellore|IN||14.45|79.987|5.5|548
Mirpur Model Thana|BD||23.809|90.361|6|547
Bremen|DE||53.076|8.807|1|547
Wanning|CN||18.799|110.384|8|546
Owerri|NG||5.484|7.033|1|545
Kota Kuala Muda|MY||5.588|100.371|8|545
Sungai Petani|MY||5.647|100.488|8|545
Xinzhou|CN||38.409|112.733|8|545
Kotō|JP||32.779|130.745|9|544
Kalaburagi|IN||17.336|76.838|5.5|543
Tucson|US|AZ|32.222|-110.926|-7|543
Selayang Baru Utara|MY||3.255|101.667|8|542
Vilnius|LT||54.689|25.28|2|542
Ajmer|IN||26.452|74.639|5.5|542
Pingdu|CN||36.784|119.946|8|542
Fresno|US|CA|36.748|-119.772|-8|542
Mbeya|TZ||-8.9|33.45|3|542
Juiz de Fora|BR||-21.764|-43.35|-3|541
Calabar|NG||4.959|8.327|1|540
Oujda|MA||34.681|-1.909|1|540
Novokuznetsk|RU||53.758|87.136|7|540
Ryazan’|RU||54.627|39.704|3|539
Ji’an|CN||27.117|114.979|8|539
Sahiwal|PK||31.974|72.331|5|538
Sahiwal|PK||30.666|73.102|5|538
Mersin|TR||36.812|34.639|3|538
Nilüfer|TR||40.214|28.916|3|536
Leeds|GB||53.796|-1.548|0|536
Poznań|PL||52.407|16.93|1|536
Guli|CN||28.882|120.033|8|536
Aqsu|CN||41.184|80.279|6|536
Ebute Ikorodu|NG||6.601|3.488|1|536
Tanggu|CN||39.021|117.647|8|535
Pasir Gudang|MY||1.462|103.905|8|535
Astrakhan|RU||46.35|48.041|4|534
Okara|PK||30.81|73.452|5|534
Nansana|UG||0.364|32.529|3|533
Kimhae|KR||35.234|128.881|9|532
Ar Raqqah|SY||35.953|39.008|3|532
Québec|CA||46.812|-71.215|-5|532
Cuauhtémoc|MX||19.445|-99.146|-6|532
Shangluo|CN||33.867|109.931|8|532
Himeji|JP||34.817|134.7|9|530
Ibagué|CO||4.436|-75.203|-5|530
Antwerp|BE||51.22|4.4|1|529
Assiut|EG||27.181|31.184|2|529
Hamadān|IR||34.799|48.515|3.5|528
Qionghai|CN||19.242|110.464|8|528
Cangzhou|CN||38.311|116.853|8|528
Mohammadpur|BD||24.898|88.528|6|528
Surakarta|ID||-7.556|110.832|7|527
San Salvador|SV||13.689|-89.187|-6|526
Beihai|CN||21.483|109.115|8|525
Van|TR||38.495|43.383|3|525
Sacramento|US|CA|38.582|-121.494|-8|525
Thủ Đức|VN||10.849|106.772|7|525
Üsküdar|TR||41.023|29.014|3|524
Penza|RU||53.196|45.011|3|524
Mazār-e Sharīf|AF||36.709|67.111|4.5|523
Kandahār|AF||31.613|65.71|4.5|523
Hengshui|CN||37.739|115.683|8|522
Dehradun|IN||30.324|78.034|5.5|522
Erode|IN||11.343|77.727|5.5|522
Lyon|FR||45.749|4.848|1|521
Salta|AR||-24.806|-65.42|-3|521
Serra|BR||-20.129|-40.308|-3|521
Esenler|TR||41.044|28.876|3|520
Daxing’anling|CN||52.334|124.712|8|520
Qui Nhon|VN||13.776|109.224|7|519
Al Fayyum|EG||29.31|30.842|2|519
Durgapur|IN||23.516|87.308|5.5|519
Utsunomiya|JP||36.567|139.883|9|519
Victoria de Durango|MX||24.02|-104.658|-6|519
Lisbon|PT||38.725|-9.15|0|518
Rahim Yar Khan|PK||28.42|70.303|5|517
Ulhasnagar|IN||19.217|73.15|5.5|517
Guangyuan|CN||32.442|105.823|8|516
Loni|IN||28.751|77.29|5.5|516
Siliguri|IN||26.71|88.429|5.5|516
Nuremberg|DE||49.454|11.078|1|516
Ujjain|IN||23.182|75.776|5.5|515
Hannover|DE||52.371|9.733|1|515
Edinburgh|GB||55.952|-3.196|0|515
Macapá|BR||0.039|-51.066|-3|513
Xianning|CN||29.843|114.322|8|513
Toulouse|FR||43.604|1.444|1|512
Thembisa|ZA||-25.996|28.227|2|512
Carrefour|HT||18.533|-72.4|-5|511
Matsuyama|JP||33.839|132.766|9|511
Bilimora|IN||20.77|72.961|5.5|511
Kasur|PK||31.119|74.45|5|511
Atlanta|US|GA|33.749|-84.388|-5|511
Aparecida de Goiânia|BR||-16.823|-49.244|-3|511
Heroica Matamoros|MX||25.88|-97.504|-6|511
Makati City|PH||14.55|121.033|8|510
Buda|HU||47.5|19.033|1|510
Tonghua|CN||41.72|125.926|8|510
Mianzhu, Deyang, Sichuan|CN||31.338|104.221|8|510
Naberezhnyye Chelny|RU||55.737|52.42|3|510
Lipetsk|RU||52.588|39.552|3|510
Kikwit|CD||-5.041|18.816|1|509
Florianópolis|BR||-27.597|-48.549|-3|509
Banan|CN||29.379|106.54|8|509
Newcastle|AU||-32.93|151.78|10|508
Tuen Mun|HK||22.392|113.972|8|508
Zhangye|CN||38.934|100.452|8|507
Kirov|RU||58.598|49.658|3|507
Kashgar|CN||39.467|75.987|6|507
Mukim Pulai|MY||1.533|103.667|8|506
Najrān|SA||17.493|44.128|3|506
Karol Bāgh|IN||28.651|77.191|5.5|505
Zhoukou|CN||33.633|114.633|8|505
Leipzig|DE||51.34|12.371|1|505
Pingliang|CN||35.539|106.686|8|505
Huangpu|CN||31.238|121.478|8|505
Kalininskiy|RU||59.997|30.39|3|505
Duisburg|DE||51.432|6.765|1|504
Āsansol|IN||23.683|86.983|5.5|504
Arāk|IR||34.095|49.698|3.5|504
Maipú|CL||-33.514|-70.765|-4|504
Homyel'|BY||52.434|30.975|3|501
Aktobe|KZ||50.28|57.207|5|501
Kota Kinabalu|MY||5.975|116.072|8|500
Talatona|AO||-8.918|13.186|1|500
Kampung Larkin Lama|MY||1.502|103.744|8|500
Kota Damansara|MY||3.155|101.58|8|500
Jalalpur Pirwala|PK||29.505|71.222|5|500
Mangaluru|IN||12.917|74.856|5.5|499
Zhucheng|CN||35.995|119.397|8|499
Santa Marta|CO||11.239|-74.194|-5|499
Matsudo|JP||35.78|139.901|9|499
Hāthazāri|BD||22.505|91.813|6|498
Lapu-Lapu City|PH||10.31|123.949|8|498
Karagandy|KZ||49.802|73.102|5|498
Loudi|CN||27.734|111.994|8|497
Liverpool|GB||53.411|-2.978|0|497
Ichikawa|JP||35.734|139.906|9|497
Bāndarban|BD||22.195|92.219|6|495
Sha Tin|HK||22.383|114.183|8|495
Dera Ghazi Khan|PK||30.046|70.64|5|494
Higashiosaka|JP||34.667|135.583|9|494
Pindi Bhattian|PK||31.898|73.273|5|493
Cheboksary|RU||56.132|47.246|3|492
Pohang|KR||36.029|129.365|9|492
Shanwei|CN||22.782|115.347|8|492
Montería|CO||8.751|-75.878|-5|491
Ruiru|KE||-1.147|36.961|3|490
Valledupar|CO||10.465|-73.253|-5|490
Belagavi|IN||15.852|74.504|5.5|490
Ajman|AE||25.402|55.479|4|490
Jianshui|CN||24.277|101.224|8|490
Sancaktepe|TR||41.002|29.232|3|490
Port Sudan|SD||19.617|37.216|2|490
Toluca|MX||19.288|-99.653|-6|489
Ciudad López Mateos|MX||19.558|-99.257|-6|489
Al Khuşūş|EG||30.153|31.315|2|489
Jeju City|KR||33.51|126.522|9|489
Gdańsk|PL||54.352|18.649|1|487
Miami|US|FL|25.774|-80.194|-5|487
Omaha|US|NE|41.256|-95.94|-6|486
Nishinomiya|JP||34.716|135.332|9|486
Masina|CD||-4.384|15.391|1|485
Sahāranpur|IN||29.968|77.545|5.5|485
Vellore|IN||12.918|79.133|5.5|485
Kurashiki|JP||34.583|133.767|9|484
Campos dos Goytacazes|BR||-21.752|-41.33|-3|484
Angeles City|PH||15.15|120.583|8|483
Bhātpāra|IN||22.866|88.401|5.5|483
Jijiga|ET||9.35|42.8|3|483
Tula|RU||54.196|37.618|3|483
Najaf|IQ||32.026|44.346|3|483
Raleigh|US|NC|35.772|-78.639|-5|482
Imus|PH||14.43|120.937|8|482
Xichang|CN||27.896|102.263|8|482
Malegaon|IN||20.55|74.535|5.5|481
São José do Rio Preto|BR||-20.82|-49.379|-3|480
Karabağlar|TR||38.382|27.132|3|479
Okene|NG||7.551|6.236|1|479
Uijeongbu-si|KR||37.742|127.047|9|479
Bristol|GB||51.455|-2.597|0|479
East London|ZA||-33.015|27.912|2|479
Chéngguān Qū|CN||29.638|91.044|8|478
Yazd|IR||31.897|54.367|3.5|478
Hargeysa|SO||9.56|44.065|3|478
Ōita|JP||33.233|131.6|9|478
Jincheng|CN||35.502|112.833|8|477
Taoyuan|TW||24.994|121.297|8|476
Eldoret|KE||0.52|35.27|3|476
Kansas City|US|MO|39.1|-94.579|-6|475
Yan’an|CN||36.599|109.492|8|475
Kaliningrad|RU||54.706|20.511|2|475
Skopje|MK||41.996|21.431|1|475
Kupang|ID||-10.171|123.607|8|475
Vereeniging|ZA||-26.673|27.926|2|475
The Hague|NL||52.077|4.299|1|474
Long Beach|US|CA|33.767|-118.189|-8|474
Gaya|IN||24.797|85.004|5.5|474
Iloilo|PH||10.697|122.564|8|474
Shouguang|CN||36.88|118.737|8|474
Jingdezhen|CN||29.295|117.208|8|474
Murcia|ES||37.987|-1.13|1|472
Mesa|US|AZ|33.422|-111.823|-7|472
Halifax|CA||44.643|-63.577|-4|472
Morogoro|TZ||-6.821|37.661|3|471
Marikina City|PH||14.648|121.113|8|471
Kenitra|MA||34.261|-6.58|1|471
Seeb|OM||23.67|58.189|4|471
Jiaojiang|CN||28.698|121.473|8|471
Cilegon|ID||-6.014|106.054|7|470
Mykolayiv|UA||46.976|31.993|2|470
Fukuyama|JP||34.483|133.367|9|469
Staten Island|US|NY|40.562|-74.14|-5|469
Nanping|CN||26.645|118.174|8|468
Pereira|CO||4.814|-75.695|-5|467
Ciudad Apodaca|MX||25.781|-100.189|-6|467
São João de Meriti|BR||-22.804|-43.372|-3|467
Ambattur|IN||13.098|80.162|5.5|466
Belford Roxo|BR||-22.764|-43.399|-3|466
Kanazawa|JP||36.6|136.617|9|466
Gonder|ET||12.6|37.467|3|466
Mandaluyong City|PH||14.583|121.041|8|466
Mixco|GT||14.631|-90.607|-6|466
Longshan|CN||42.885|125.137|8|465
Ikare|NG||7.526|5.753|1|465
Nova Vida|AO||-8.906|13.222|1|465
Vũng Tàu|VN||10.346|107.084|7|465
Maracay|VE||10.25|-67.595|-4|465
Tamale|GH||9.401|-0.839|0|464
Heyuan|CN||23.733|114.683|8|464
Dĩ An|VN||10.907|106.769|7|463
Kira|UG||0.4|32.633|3|463
Esna|EG||25.293|32.554|2|463
Joinville|BR||-26.304|-48.846|-3|461
Huangshan|CN||29.711|118.312|8|461
Ḩamāh|SY||35.132|36.758|3|461
Jalgaon|IN||21.003|75.566|5.5|460
Kurnool|IN||15.829|78.036|5.5|460
Yola|NG||9.208|12.481|1|460
Rạch Giá|VN||10.012|105.081|7|460
Amagasaki|JP||34.717|135.417|9|460
Manado|ID||1.482|124.849|8|459
Santo Domingo de los Colorados|EC||-0.254|-79.176|-5|459
Ţarţūs|SY||34.889|35.887|3|458
Mek'ele|ET||13.497|39.475|3|458
Nazrēt|ET||8.55|39.267|3|457
Colorado Springs|US|CO|38.834|-104.821|-7|457
Niterói|BR||-22.883|-43.104|-3|456
Huancayo|PE||-12.069|-75.21|-5|456
Al Hillah|IQ||32.464|44.42|3|456
Mbandaka|CD||0.049|18.26|1|455
Malanje|AO||-9.54|16.341|1|455
Namp’o|KP||38.737|125.408|9|455
Ciudad General Escobedo|MX||25.797|-100.318|-6|455
Bacolod City|PH||10.667|122.95|8|455
Virginia Beach|US|VA|36.853|-75.978|-5|455
Wafangdian|CN||39.618|122.008|8|454
Mansilingan|PH||10.631|122.979|8|454
Kahama|TZ||-3.833|32.6|3|454
Hsinchu|TW||24.804|120.969|8|454
Katsushika|JP||35.733|139.85|9|453
Rāmgundam|IN||18.801|79.452|5.5|452
Batman|TR||37.887|41.132|3|452
Yongji|CN||34.866|110.44|8|452
Lishui|CN||28.46|119.91|8|451
Udaipur|IN||24.586|73.713|5.5|451
Warder|ET||6.974|45.341|3|450
Wenshan City|CN||23.363|104.25|8|450
Eslamshahr|IR||35.552|51.235|3.5|450
Juba|SS||4.852|31.582|2|450
Muratpaşa|TR||36.892|30.765|3|450
Bắc Giang|VN||21.273|106.195|7|450
Şanlıurfa|TR||37.167|38.794|3|450
Chengde|CN||40.952|117.959|8|449
Kursk|RU||51.727|36.185|3|449
Maheshtala|IN||22.509|88.253|5.5|448
Nam Định|VN||20.434|106.177|7|448
Constantine|DZ||36.365|6.615|1|448
Patiāla|IN||30.336|76.392|5.5|446
Boksburg|ZA||-26.212|28.26|2|445
Basuo|CN||19.103|108.666|8|444
Ensenada|MX||31.871|-116.601|-8|444
Elazığ|TR||38.674|39.223|3|443
Jundiaí|BR||-23.186|-46.884|-3|443
Xochimilco|MX||19.255|-99.104|-6|442
Shyamnagar|IN||22.833|88.367|5.5|442
Dasmariñas|PH||14.329|120.937|8|442
Zhangjiajie|CN||29.129|110.478|8|442
Mataram|ID||-8.583|116.117|8|441
Korhogo|CI||9.458|-5.63|0|441
Fujisawa|JP||35.349|139.477|9|440
Bissau|GW||11.864|-15.598|0|440
Sandakan|MY||5.84|118.118|8|439
Mawlamyine|MM||16.491|97.628|6.5|439
Laval|CA||45.57|-73.692|-5|438
Palma|ES||39.569|2.65|1|438
Sunch’ŏn|KP||39.432|125.933|9|437
Sultangazi|TR||41.107|28.868|3|437
Uyo|NG||5.051|7.934|1|437
Bei’an|CN||48.267|126.6|8|436
Davangere|IN||14.467|75.927|5.5|435
Ado-Ekiti|NG||7.623|5.221|1|435
Manizales|CO||5.067|-75.507|-5|434
Masan|KR||35.127|126.831|9|434
Buôn Ma Thuột|VN||12.667|108.038|7|434
Ananindeua|BR||-1.366|-48.372|-3|434
Stavropol|RU||45.034|41.964|3|434
Shuozhou|CN||39.316|112.422|8|434
Kashiwa|JP||35.862|139.977|9|433
Ogbomoso|NG||8.134|4.24|1|433
Tel Aviv|IL||32.081|34.781|2|433
Goma|CD||-1.674|29.228|2|433
Buenaventura|CO||3.583|-77.0|-5|432
Welkom|ZA||-27.977|26.735|2|432
Sham Shui Po|HK||22.33|114.159|8|431
Machida|JP||35.54|139.451|9|431
Venustiano Carranza|MX||19.444|-99.105|-6|431
Zagazig|EG||30.588|31.502|2|430
Vinnytsya|UA||49.232|28.469|2|430
Ismailia|EG||30.604|32.272|2|429
Ningde|CN||26.662|119.523|8|429
Akola|IN||20.71|76.998|5.5|429
Kima Kieza|AO||-8.834|13.295|1|429
Cusco|PE||-13.532|-71.967|-5|428
Jiuquan|CN||39.743|98.517|8|428
Veracruz|MX||19.181|-96.143|-6|428
East Jerusalem|PS||31.783|35.234|2|428
Bryansk|RU||53.271|34.321|3|427
Maltepe|TR||40.936|29.155|3|427
Sumgayit|AZ||40.59|49.669|4|427
Tando Bago|PK||24.789|68.965|5|427
Kuala Terengganu|MY||5.33|103.141|8|426
Toyota|JP||35.083|137.15|9|426
Matadi|CD||-5.839|13.463|1|426
Al Kharj|SA||24.155|47.335|3|425
Wong Tai Sin|HK||22.35|114.183|8|425
Minna|NG||9.615|6.548|1|425
Mandaluyong|PH||14.578|121.035|8|425
Xalapa de Enríquez|MX||19.531|-96.916|-6|425
Rajpur Sonarpur|IN||22.438|88.432|5.5|424
Bratislava|SK||48.148|17.107|1|424
Taman Petaling|MY||3.199|101.65|8|423
Shinagawa|JP||33.636|133.006|9|422
Al Ḩasakah|SY||36.502|40.748|3|422
Luxor|EG||25.699|32.642|2|422
London|CA||42.983|-81.233|-5|422
Awasa|ET||7.062|38.476|3|422
Chimoio|MZ||-19.116|33.483|2|422
Tando Allahyar|PK||25.46|68.717|5|422
Daloa|CI||6.877|-6.45|0|422
Dingxi|CN||35.571|104.623|8|421
Bamenda|CM||5.96|10.146|1|420
Tver|RU||56.858|35.901|3|420
Thái Nguyên|VN||21.594|105.848|7|420
Boa Vista|BR||2.82|-60.673|-4|420
Rio Branco|BR||-9.975|-67.81|-5|419
Oakland|US|CA|37.804|-122.271|-8|419
Christchurch|NZ||-43.533|172.633|12|419
Korba|IN||22.346|82.696|5.5|419
Takamatsu|JP||34.333|134.05|9|419
Kowloon City|HK||22.33|114.192|8|419
Santos|BR||-23.961|-46.334|-3|419
Tirana|AL||41.327|19.819|1|418
Mauá|BR||-23.668|-46.461|-3|418
San Juan|PR||18.466|-66.106|-4|418
Alor Setar|MY||6.121|100.36|8|418
Tongchuan|CN||34.899|108.951|8|418
Pasay|PH||14.537|121.001|8|417
Nuevo Laredo|MX||27.476|-99.516|-6|416
Toyama|JP||36.7|137.217|9|416
Tétouan|MA||35.578|-5.368|1|416
Zürich|CH||47.367|8.55|1|415
Beylikdüzü|TR||40.982|28.64|3|415
Việt Trì|VN||21.323|105.402|7|415
Azcapotzalco|MX||19.487|-99.186|-6|415
Tampa|US|FL|27.948|-82.458|-5|415
Montes Claros|BR||-16.735|-43.862|-3|414
Bunamwaya|UG||0.253|32.557|3|413
Magnitogorsk|RU||53.398|59.007|5|413
Tulsa|US|OK|36.154|-95.993|-6|413
Jhānsi|IN||25.459|78.58|5.5|413
Tseung Kwan O|HK||22.328|114.25|8|413
Ciudad Bolívar|VE||8.124|-63.547|-4|413
Kampung Kangkar Teberau|MY||1.532|103.755|8|412
Koumassi|CI||5.297|-3.968|0|412
San Nicolás de los Garza|MX||25.742|-100.302|-6|412
Guyuan|CN||36.007|106.281|8|412
Wandsbek|DE||53.583|10.083|1|411
Minneapolis|US|MN|44.98|-93.264|-6|411
Jayapura|ID||-2.534|140.718|9|411
Thoothukudi|IN||8.767|78.134|5.5|411
Ardabīl|IR||38.25|48.293|3.5|411
Ballari|IN||15.142|76.924|5.5|410
Chaoyang|CN||41.57|120.459|8|410
Gaza|PS||31.502|34.467|2|410
Maringá|BR||-23.425|-51.939|-3|410
Yokosuka|JP||35.284|139.667|9|409
Kom Ombo|EG||24.477|32.946|2|409
Saltivka|UA||50.022|36.349|2|409
Nagasaki|JP||32.75|129.883|9|409
Gujangbagh|CN||37.109|79.934|6|409
Tonalá|MX||20.623|-103.242|-6|409
Panama City|PA||8.994|-79.52|-5|408
Piracicaba|BR||-22.725|-47.649|-3|407
Uvira|CD||-3.395|29.138|2|407
Hirakata|JP||34.814|135.649|9|406
Ivanovo|RU||57.0|40.973|3|406
Cumaná|VE||10.464|-64.179|-4|406
Newcastle|ZA||-27.758|29.932|2|405
Gumi|KR||36.114|128.336|9|405
Jixi|CN||45.293|130.962|8|404
Kuching|MY||1.55|110.333|8|403
Gifu|JP||35.423|136.76|9|403
Caruaru|BR||-8.283|-35.976|-3|402
Tongling|CN||30.95|117.783|8|402
Tarlac City|PH||15.48|120.598|8|402
Toyonaka|JP||34.782|135.469|9|402
Kassala|SD||15.451|36.4|2|401
Miyazaki|JP||31.917|131.417|9|401
Lekki|NG||6.446|3.477|1|401
Antofagasta|CL||-23.651|-70.398|-4|401
Wah Cantt|PK||33.771|72.751|5|401
Bhāgalpur|IN||25.244|86.972|5.5|400
Agartala|IN||23.836|91.279|5.5|400
Dayrah|AE||25.271|55.302|4|400
West Jerusalem|IL||31.782|35.22|2|400
Bida|NG||9.08|6.01|1|400
Bunia|CD||1.559|30.252|2|399
Antakya|TR||36.207|36.157|3|399
Quận Mười|VN||10.768|106.666|7|399
Sunshine Coast|AU||-26.657|153.08|10|399
Kisumu|KE||-0.102|34.762|3|398
Luhansk|UA||48.568|39.306|2|398
Bengkulu|ID||-3.8|102.266|7|397
Barinas|VE||8.621|-70.231|-4|397
Wichita|US|KS|37.692|-97.338|-6|396
Al Hoceïma|MA||35.252|-3.937|1|396
Szczecin|PL||53.429|14.553|1|396
Delmas|HT||18.545|-72.3|-5|395
Vila Velha|BR||-20.33|-40.292|-3|395
Bologna|IT||44.494|11.339|1|395
Sejong|KR||36.592|127.292|9|395
Cazenga|AO||-8.838|13.284|1|394
Samsun|TR||41.28|36.336|3|394
Tallinn|EE||59.437|24.754|2|394
Tanga|TZ||-5.069|39.099|3|393
El Obeid|SD||13.184|30.217|2|393
Diadema|BR||-23.686|-46.623|-3|393
Lobito|AO||-12.364|13.536|1|393
Saurimo|AO||-9.661|20.392|1|393
Bello|CO||6.337|-75.558|-5|393
Pasto|CO||1.215|-77.278|-5|393
Gaomi|CN||36.383|119.753|8|392
Santa Fe|AR||-31.649|-60.709|-3|391
San-Pédro|CI||4.749|-6.636|0|391
Makurdi|NG||7.734|8.521|1|390
Palu|ID||-0.908|119.871|8|390
Takoradi|GH||4.898|-1.76|0|389
Samut Prakan|TH||13.598|100.597|7|389
Arlington|US|TX|32.736|-97.108|-6|388
Khamis Mushait|SA||18.3|42.733|3|388
Ambato|EC||-1.249|-78.617|-5|387
Carapicuíba|BR||-23.523|-46.835|-3|387
Petrolina|BR||-9.399|-40.501|-3|387
Ojo de Agua|MX||19.68|-99.01|-6|386
Windhoek|NA||-22.559|17.083|2|386
Abomey-Calavi|BJ||6.449|2.356|1|386
Bochum|DE||51.482|7.216|1|386
Suita|JP||34.761|135.516|9|386
Benito Juárez|MX||19.373|-99.156|-6|385
Sector 3|RO||44.423|26.169|2|385
Chak Jhumra|PK||31.568|73.183|5|385
Kahramanmaraş|TR||37.585|36.926|3|385
Chongzuo|CN||22.382|107.368|8|385
Grajaú|BR||-23.77|-46.671|-3|385
Okazaki|JP||34.95|137.167|9|385
Xico|MX||19.27|-98.951|-6|384
Iztacalco|MX||19.395|-99.098|-6|384
Kākināda|IN||16.96|82.238|5.5|384
Betim|BR||-19.968|-44.198|-3|384
Las Palmas de Gran Canaria|ES||28.102|-15.416|0|384
Cotabato|PH||7.224|124.246|8|383
Bawshar|OM||23.578|58.4|4|383
Latur|IN||18.397|76.568|5.5|383
Tanzhou|CN||22.255|113.467|8|382
Wellington|NZ||-41.287|174.776|12|382
Mazatlán|MX||23.222|-106.419|-7|382
Caxias do Sul|BR||-29.168|-51.179|-3|381
Nizhny Tagil|RU||57.919|59.965|5|381
Irapuato|MX||20.671|-101.356|-6|381
Ichinomiya|JP||35.3|136.8|9|380
Aswān|EG||24.091|32.899|2|380
Brno|CZ||49.195|16.608|1|379
Bauru|BR||-22.315|-49.061|-3|379
Iaşi|RO||47.167|27.6|2|379
Krugersdorp|ZA||-26.086|27.775|2|379
Pānihāti|IN||22.691|88.374|5.5|379
Shibganj|BD||25.001|89.323|6|379
Iquitos|PE||-3.748|-73.253|-5|378
Toyohashi|JP||34.767|137.383|9|377
Hechuan|CN||29.992|106.265|8|377
Pétionville|HT||18.512|-72.285|-5|377
Utrecht|NL||52.091|5.122|1|376
Rajamahendravaram|IN||17.005|81.778|5.5|376
Yogyakarta|ID||-7.801|110.365|7|376
Dhule|IN||20.901|74.777|5.5|376
Minato|JP||34.215|135.15|9|375
Puchong|MY||3.0|101.617|8|375
Ondo|NG||7.093|4.835|1|375
Rohtak|IN||28.894|76.589|5.5|374
Bhawana|PK||31.569|72.649|5|374
Rustenburg|ZA||-25.668|27.242|2|374
Bakersfield|US|CA|35.373|-119.019|-8|374
Xuanhua|CN||40.612|115.065|8|373
Emalahleni|ZA||-25.871|29.233|2|373
Bafoussam|CM||5.478|10.418|1|373
Thủ Dầu Một|VN||10.98|106.652|7|373
Takasaki|JP||36.333|139.017|9|373
Seremban|MY||2.73|101.938|8|373
Miguel Hidalgo|MX||19.434|-99.2|-6|373
Nagano|JP||36.65|138.183|9|373
Tawau|MY||4.245|117.891|8|373
Cardiff|GB||51.48|-3.18|0|372
Dachang|CN||31.309|121.415|8|372
Đống Đa|VN||21.013|105.825|7|372
Chitungwiza|ZW||-18.013|31.076|2|371
Fenghuang|CN||27.936|109.6|8|370
Umuahia|NG||5.525|7.495|1|370
Puerto La Cruz|VE||10.214|-64.633|-4|370
Uşak|TR||38.674|29.406|3|369
Bharatpur|NP||27.68|84.436|5.75|369
Itaquaquecetuba|BR||-23.486|-46.348|-3|369
Natore|BD||24.411|88.987|6|369
6th of October City|EG||29.817|31.05|2|369
Leicester|GB||52.639|-1.132|0|369
Desna|UA||50.522|30.682|2|368
Sector 6|RO||44.436|26.016|2|368
Canberra|AU||-35.283|149.128|10|368
Avellaneda|AR||-34.66|-58.367|-3|368
Nara-shi|JP||34.685|135.805|9|367
Florence|IT||43.779|11.246|1|367
Ahilyanagar|IN||19.095|74.738|5.5|367
Kollam|IN||8.881|76.585|5.5|367
Huanggang|CN||30.451|114.87|8|367
Olinda|BR||-8.009|-34.855|-3|367
Bradford|GB||53.794|-1.752|0|366
Sukabumi|ID||-6.918|106.927|7|366
Bilāspur|IN||22.08|82.155|5.5|366
Malabon|PH||14.673|120.94|8|366
Cleveland|US|OH|41.499|-81.695|-5|365
Iseyin|NG||7.97|3.596|1|365
Etobicoke|CA||43.644|-79.57|-5|365
Yenagoa|NG||4.927|6.268|1|365
Gboko|NG||7.323|9.001|1|365
Samba|AO||-8.88|13.196|1|365
Pyeongtaek|KR||36.995|127.089|9|365
Petare|VE||10.477|-66.808|-4|365
Bến Cát|VN||11.15|106.6|7|365
Anqiu|CN||36.434|119.192|8|364
Alanya|TR||36.544|32.0|3|364
Larkana|PK||27.559|68.212|5|364
Al Qadarif|SD||14.035|35.383|2|364
Hrodna|BY||53.676|23.829|3|364
Cibinong|ID||-6.482|106.854|7|363
Nawabshah|PK||26.239|68.404|5|363
New Orleans|US|LA|29.955|-90.075|-6|363
Keelung|TW||25.131|121.741|8|362
Malmö|SE||55.606|13.001|1|362
Jizhou|CN||37.551|115.569|8|362
Manukau City|NZ||-36.993|174.88|12|362
Maradi|NE||13.5|7.102|1|362
Burewala|PK||30.167|72.65|5|362
Ataşehir|TR||40.983|29.117|3|362
Blumenau|BR||-26.919|-49.066|-3|361
Nanqiao|CN||30.916|121.449|8|361
Mingora|PK||34.779|72.363|5|361
Wuppertal|DE||51.256|7.148|1|361
Ulan-Ude|RU||51.826|107.6|8|360
Huocheng|CN||44.053|80.872|6|360
Ijebu Ode|NG||6.819|3.917|1|360
Maseru|LS||-29.317|27.483|2|360
Bhilwara|IN||25.347|74.641|5.5|359
Aurora|US|CO|39.729|-104.832|-7|359
Vitebsk|BY||55.19|30.205|3|359
Franca|BR||-20.539|-47.401|-3|359
Sultanbeyli|TR||40.961|29.271|3|358
Taraz|KZ||42.898|71.373|5|358
Yangsan|KR||35.342|129.034|9|358
Dniprovskyi|UA||50.454|30.601|2|358
San Jose del Monte|PH||14.814|121.045|8|358
Abū al-Kahṣīb|IQ||30.443|47.878|3|358
Gwangmyeong|KR||37.477|126.866|9|358
Zanjan|IR||36.676|48.496|3.5|357
Neiva|CO||2.93|-75.28|-5|357
Iwaki|JP||37.05|140.883|9|357
Vladimir|RU||56.139|40.4|3|357
Tete|MZ||-16.156|33.587|2|357
Bacoor|PH||14.459|120.939|8|357
Wakayama|JP||34.233|135.167|9|357
Brahmapur|IN||19.312|84.793|5.5|357
Fengshan|TW||22.627|120.361|8|356
Fatih|TR||41.023|28.941|3|356
Caucaia|BR||-3.736|-38.653|-3|356
Misratah|LY||32.375|15.093|2|356
Cuíto|AO||-12.383|16.933|1|355
Benito Juarez|MX||19.398|-99.158|-6|355
Kyzylorda|KZ||44.853|65.509|5|355
Sinjhoro|PK||26.03|68.809|5|355
Kawagoe|JP||35.909|139.485|9|355
Takatsuki|JP||34.848|135.617|9|354
Muzaffarpur|IN||26.123|85.391|5.5|354
Tapachula|MX||14.905|-92.259|-6|354
Lhoka|CN||29.243|91.772|8|354
Villahermosa|MX||17.986|-92.939|-6|354
Cariacica|BR||-20.264|-40.42|-3|353
Setapak|MY||3.207|101.727|8|353
Mahilyow|BY||53.909|30.34|3|353
Bandar Abbas|IR||27.186|56.281|3.5|352
Pravyi Bereh|UA||47.115|37.585|2|352
Yunusobod|UZ||41.371|69.279|5|352
Ras Al Khaimah|AE||25.79|55.943|4|352
Cabimas|VE||10.399|-71.452|-4|352
Kendari|ID||-3.978|122.515|8|351
Honolulu|US|HI|21.307|-157.858|-10|351
Anaheim|US|CA|33.835|-117.915|-8|351
Tarsus|TR||36.918|34.893|3|351
Pengze|CN||29.899|116.546|8|350
Bahir Dar|ET||11.594|37.391|3|350
Punāsa|IN||22.235|76.393|5.5|350
Al Maḩmūdīyah|IQ||33.062|44.366|3|350
Diepsloot|ZA||-25.933|28.012|2|350
Xilinhot|CN||43.939|116.07|8|350
Praia Grande|BR||-24.006|-46.403|-3|350
Quelimane|MZ||-17.879|36.888|2|350
Arkhangel’sk|RU||64.546|40.552|3|350
Muzaffarnagar|IN||29.471|77.703|5.5|350
Hulunbuir|CN||49.211|119.756|8|349
Dumai|ID||1.667|101.443|7|349
Shinjuku|JP||35.691|139.709|9|349
Sikasso|ML||11.318|-5.667|0|349
Sanandaj|IR||35.315|46.999|3.5|349
Chita|RU||52.043|113.492|9|349
San Pedro|PH||14.36|121.047|8|349
Campina Grande|BR||-7.231|-35.881|-3|349
Alicante|ES||38.345|-0.481|1|349
Bimbo|CF||4.257|18.416|1|349
Kalemyo|MM||23.19|94.064|6.5|349
Belfast|GB||54.597|-5.925|0|348
Long Bien|VN||21.033|105.9|7|348
Camagüey|CU||21.381|-77.917|-5|348
Daye|CN||30.083|114.95|8|347
Bilbao|ES||43.263|-2.925|1|347
Ambon|ID||-3.696|128.183|9|347
Brest|BY||52.109|23.717|3|347
Chifeng|CN||42.268|118.964|8|347
Central Coast|AU||-33.43|151.371|10|347
Corrientes|AR||-27.468|-58.834|-3|346
Hŭngnam|KP||39.842|127.632|9|346
Avadi|IN||13.115|80.11|5.5|346
Yunlong|CN||34.253|117.252|8|345
Koshigaya|JP||35.89|139.789|9|345
Coventry|GB||52.407|-1.512|0|345
Belgorod|RU||50.603|36.581|3|345
Toamasina|MG||-18.149|49.402|3|345
Logan City|AU||-27.639|153.109|10|345
Ōtsu|JP||35.0|135.867|9|345
Kosti|SD||13.163|32.663|2|345
Qitaihe|CN||45.768|130.995|8|345
Doha|QA||25.285|51.531|3|345
Kadapa|IN||14.48|78.823|5.5|345
Nakano|JP||35.704|139.669|9|345
Cirebon|ID||-6.706|108.557|7|345
Turmero|VE||10.229|-67.474|-4|345
Tokorozawa|JP||35.799|139.469|9|344
Cabanatuan City|PH||15.486|120.966|8|344
Pizhou|CN||34.311|117.95|8|343
Darnytsya|UA||50.416|30.695|2|343
Dire Dawa|ET||9.593|41.866|3|343
Annaba|DZ||36.9|7.767|1|343
Nice|FR||43.703|7.266|1|343
Iligan|PH||8.229|124.243|8|343
Soledad|CO||10.918|-74.765|-5|343
Temara|MA||33.929|-6.907|1|342
Shiqi|CN||22.517|113.385|8|342
Paulista|BR||-7.941|-34.873|-3|342
Obalende|NG||6.447|3.415|1|342
Kukatpally|IN||17.485|78.414|5.5|342
Laixi|CN||36.859|120.527|8|341
Dihok|IQ||36.866|42.988|3|341
Kaluga|RU||54.531|36.27|3|341
Bắc Từ Liêm|VN||21.065|105.747|7|341
Celaya|MX||20.522|-100.814|-6|340
Serekunda|GM||13.438|-16.678|0|340
Kafrul|BD||23.788|90.374|6|340
Karşıyaka|TR||38.458|27.114|3|340
Ḩadā’iq al Qubbah|EG||30.088|31.284|2|340
Makiyivka|UA||48.048|37.926|2|339
West Raleigh|US|NC|35.787|-78.664|-5|339
Cuernavaca|MX||18.926|-99.231|-6|339
Markham|CA||43.867|-79.266|-5|339
Kaesŏng|KP||37.971|126.554|9|338
Uberaba|BR||-19.748|-47.932|-3|338
Tungi|BD||23.892|90.402|6|338
Krasnogvargeisky|RU||59.973|30.476|3|337
Randburg|ZA||-26.094|28.001|2|337
Safi|MA||32.299|-9.237|1|337
Simferopol|UA||44.957|34.111|3|336
Lublin|PL||51.251|22.57|1|336
San José|CR||9.934|-84.085|-6|335
Orlando|US|FL|28.538|-81.379|-5|335
Viña del Mar|CL||-33.025|-71.552|-4|334
Tieling|CN||42.293|123.841|8|334
Qazvin|IR||36.269|50.004|3.5|334
Asahikawa|JP||43.771|142.365|9|334
Kāmārhāti|IN||22.671|88.375|5.5|333
Tepic|MX||21.507|-104.893|-7|333
Wŏnju|KR||37.351|127.945|9|333
Wad Medani|SD||14.401|33.52|2|333
Quận Mười Một|VN||10.764|106.644|7|333
Nukus|UZ||42.459|59.606|5|332
Konak|TR||38.4|27.1|3|332
Maebashi|JP||36.4|139.083|9|332
Kita|JP||35.753|139.733|9|332
Ciudad Victoria|MX||23.741|-99.144|-6|332
Soledad de Graciano Sánchez|MX||22.189|-100.938|-6|332
Kochi|JP||33.55|133.533|9|332
Bielefeld|DE||52.033|8.533|1|332
Blida|DZ||36.47|2.828|1|332
Kwai Chung|HK||22.368|114.139|8|332
Mandaue City|PH||10.324|123.922|8|331
Ganja|AZ||40.682|46.361|4|331
Khorramshahr|IR||30.441|48.184|3.5|331
Bonn|DE||50.734|7.095|1|331
Mathura|IN||27.503|77.672|5.5|331
Hechi|CN||24.693|108.084|8|330
Bydgoszcz|PL||53.123|18.008|1|330
Smolensk|RU||54.778|32.051|3|330
Oral|KZ||51.246|51.426|5|330
São Vicente|BR||-23.963|-46.392|-3|330
Khorramabad|IR||33.488|48.356|3.5|330
Ribeirão das Neves|BR||-19.767|-44.087|-3|330
Soyapango|SV||13.71|-89.14|-6|330
Tongshan|CN||34.18|117.157|8|330
Guédiawaye|SN||14.774|-17.402|0|330
São José dos Pinhais|BR||-25.53|-49.208|-3|330
Plovdiv|BG||42.154|24.75|2|329
Ciudad Obregón|MX||27.486|-109.941|-7|329
Wŏnsan|KP||39.153|127.444|9|329
Brent|GB||51.553|-0.302|0|329
Pavlodar|KZ||52.276|76.969|5|329
Chānda|IN||19.951|79.295|5.5|328
Canoas|BR||-29.918|-51.184|-3|328
Kōriyama|JP||37.4|140.383|9|328
Sochi|RU||43.597|39.725|3|328
Aksaray|TR||38.373|34.025|3|328
Vijayapura|IN||16.824|75.715|5.5|327
Chipata|ZM||-13.633|32.65|2|327
Chongjin|KP||41.796|129.776|9|327
Yanji|CN||42.888|129.502|8|327
Roodepoort|ZA||-26.163|27.872|2|326
Pucallpa|PE||-8.379|-74.554|-5|326
Mogi das Cruzes|BR||-23.523|-46.188|-3|326
Córdoba|ES||37.892|-4.773|1|326
Birkenhead|GB||53.393|-3.015|0|325
Nantes|FR||47.217|-1.553|1|325
Ilesa|NG||7.628|4.742|1|325
Pekalongan|ID||-6.889|109.675|7|325
Bhatara|BD||23.8|90.45|6|324
Espoo|FI||60.205|24.652|2|324
Kikuyu|KE||-1.246|36.663|3|324
Kluang|MY||2.03|103.317|8|324
Lincang|CN||23.88|100.095|8|324
Nottingham|GB||52.954|-1.15|0|324
Ramiros|AO||-9.063|13.046|1|324
Al ‘Amārah|IQ||31.836|47.145|3|323
Volzhsky|RU||48.786|44.78|3|323
Vaughan|CA||43.836|-79.498|-5|323
Xingyi|CN||25.096|104.906|8|323
Guarujá|BR||-23.993|-46.256|-3|323
Shivamogga|IN||13.932|75.568|5.5|323
Alwar|IN||27.562|76.625|5.5|323
Uíge|AO||-7.609|15.061|1|323
Taubaté|BR||-23.026|-45.555|-3|322
Ixtapaluca|MX||19.316|-98.883|-6|322
Osh|KG||40.528|72.799|6|322
Portoviejo|EC||-1.058|-80.451|-5|322
Villavicencio|CO||4.132|-73.626|-5|322
Man’gyŏngdae-ri|KP||38.992|125.659|9|322
San Miguelito|PA||9.05|-79.471|-5|322
Pelotas|BR||-31.77|-52.341|-3|321
Shāhjānpur|IN||27.882|79.909|5.5|320
Lexington|US|KY|37.989|-84.478|-5|320
Tantou|CN||22.751|113.835|8|320
Anápolis|BR||-16.327|-48.953|-3|320
Kaech’ŏn|KP||39.701|125.893|9|320
Jūnāgadh|IN||21.52|70.46|5.5|319
Islington|GB||51.536|-0.103|0|319
Holguín|CU||20.887|-76.263|-5|319
Ust-Kamenogorsk|KZ||49.971|82.606|5|319
Tsuen Wan|HK||22.371|114.113|8|319
Zinder|NE||13.807|8.988|1|319
Saransk|RU||54.185|45.172|3|319
Al Diwaniyah|IQ||31.993|44.926|3|319
Varna|BG||43.219|27.91|2|319
Hafizabad|PK||32.071|73.688|5|319
Marne La Vallée|FR||48.836|2.642|1|318
Palangkaraya|ID||-2.208|113.917|7|318
Damanhur|EG||31.034|30.468|2|318
Chiniot|PK||31.721|72.978|5|318
Popayán|CO||2.438|-76.613|-5|318
Reading|GB||51.456|-0.971|0|318
Geita|TZ||-2.873|32.233|3|318
Constanţa|RO||44.181|28.634|2|318
New Delhi|IN||28.621|77.215|5.5|318
Thessaloníki|GR||40.641|22.935|2|318
Thiès|SN||14.789|-16.926|0|318
Naha|JP||26.213|127.679|9|318
Riverside|US|CA|33.953|-117.396|-8|317
Baicheng|CN||45.618|122.833|8|317
Chimbote|PE||-9.075|-78.594|-5|317
Bari|IT||41.121|16.87|1|316
Barueri|BR||-23.511|-46.876|-3|316
Corpus Christi|US|TX|27.801|-97.396|-6|316
Thrissur|IN||10.517|76.217|5.5|316
Cherepovets|RU||59.133|37.9|3|316
Eloy Alfaro|EC||-2.169|-79.84|-5|316
Hamburg-Nord|DE||53.589|9.984|1|316
Al-Kut|IQ||32.513|45.818|3|315
Muar|MY||2.044|102.569|8|315
Şişli|TR||41.06|28.987|3|315
Várzea Grande|BR||-15.647|-56.133|-4|315
Lexington-Fayette|US|KY|38.05|-84.459|-5|314
Maroua|CM||10.591|14.316|1|314
Kingston upon Hull|GB||53.745|-0.335|0|314
Preston|GB||53.763|-2.705|0|313
Lianshan|CN||40.764|120.853|8|313
Denizli|TR||37.774|29.087|3|313
Ikeja|NG||6.597|3.342|1|313
New Cairo|EG||30.03|31.47|2|313
Al Qāhirah al Jadīdah|EG||30.042|31.444|2|313
Vitória|BR||-20.319|-40.338|-3|313
Palmira|CO||3.539|-76.304|-5|313
Vologda|RU||59.224|39.884|3|312
Iligan City|PH||8.25|124.4|8|312
Catania|IT||37.492|15.07|1|312
Jardim Angela|BR||-23.716|-46.769|-3|311
Nizāmābād|IN||18.672|78.099|5.5|311
Cincinnati|US|OH|39.127|-84.514|-5|311
Percut|ID||3.625|98.864|7|311
Coatzacoalcos|MX||18.149|-94.445|-6|311
Santa Ana|US|CA|33.746|-117.868|-8|310
Sariwŏn-si|KP||38.507|125.756|9|310
Botshabelo|ZA||-29.267|26.726|2|310
Butuan|PH||8.949|125.544|8|310
Shahrīār|IR||35.659|51.058|3.5|310
Qods|IR||35.721|51.109|3.5|310
Gia Lâm|VN||21.02|105.939|7|309
Kurgan|RU||55.449|65.343|5|309
Tampico|MX||22.285|-97.878|-6|309
Akowonjo|NG||6.61|3.31|1|309
Cabuyao|PH||14.273|121.126|8|309
Tabora|TZ||-5.016|32.827|3|309
Kasugai|JP||35.248|136.972|9|309
An Nhơn|VN||13.886|109.108|7|308
Alimosho|NG||6.607|3.302|1|308
Ciudad Benito Juárez|MX||25.647|-100.091|-6|308
Münster|DE||51.962|7.626|1|308
Mannheim|DE||49.489|8.467|1|308
Karawang|ID||-6.305|107.32|7|308
Akita|JP||39.717|140.117|9|308
Suzano|BR||-23.543|-46.311|-3|307
Tumkūr|IN||13.341|77.102|5.5|307
Chinju|KR||35.193|128.085|9|307
Parbhani|IN||19.269|76.771|5.5|307
Hisar|IN||29.154|75.723|5.5|307
Iksan|KR||35.944|126.954|9|307
Fīrozābād|IN||27.151|78.398|5.5|306
Palmas|BR||-10.167|-48.328|-3|306
Vladikavkaz|RU||43.041|44.67|3|306
Port-de-Paix|HT||19.94|-72.83|-5|306
Damietta|EG||31.416|31.813|2|306
Posadas|AR||-27.392|-55.924|-3|306
Brakpan|ZA||-26.237|28.369|2|306
Stockton|US|CA|37.958|-121.291|-8|306
Yokkaichi|JP||34.967|136.617|9|305
Kulti|IN||23.732|86.844|5.5|305
Tláhuac|MX||19.287|-99.005|-6|305
Sapele|NG||5.894|5.677|1|305
Kashan|IR||33.982|51.428|3.5|304
Kāshān|IR||34.002|51.439|3.5|304
Pittsburgh|US|PA|40.441|-79.996|-5|304
Armenia|CO||4.537|-75.673|-5|304
Santa Catarina|MX||25.673|-100.458|-6|304
Sumbawanga|TZ||-7.967|31.617|3|304
Orël|RU||52.969|36.079|3|304
Akashi|JP||34.655|135.007|9|304
Hai Bà Trưng|VN||21.013|105.848|7|304
Kurume|JP||33.317|130.517|9|304
Graz|AT||47.067|15.442|1|303
Saint Paul|US|MN|44.944|-93.093|-6|303
Nghi Sơn|VN||19.327|105.821|7|302
Karnāl|IN||29.692|76.984|5.5|302
Changyi|CN||36.854|119.391|8|302
Ciudad del Este|PY||-25.504|-54.651|-3|302
Rosetta|EG||31.4|30.417|2|302
Barddhamān|IN||23.256|87.857|5.5|302
Toshima|JP||35.761|139.745|9|302
Kediri|ID||-7.817|112.017|7|301
Solwezi|ZM||-12.169|26.389|2|301
Hamburg-Mitte|DE||53.55|10.017|1|301
Augsburg|DE||48.372|10.899|1|301
South Dublin|IE||53.29|-6.342|0|301
Valladolid|ES||41.655|-4.724|1|301
Miri|MY||4.399|113.992|8|301
Xinyi|CN||34.384|118.346|8|301
Mardan|PK||34.198|72.05|5|300
Surgut|RU||61.258|73.418|5|300
Swansea|GB||51.621|-3.943|0|300
San Pablo|PH||14.068|121.326|8|300
Newcastle upon Tyne|GB||54.973|-1.614|0|300
Gundupālaiyam|IN||11.941|79.803|5.5|300
Gatineau|CA||45.477|-75.702|-5|300
Yangshuo|CN||24.781|110.49|8|300
Biñan|PH||14.343|121.081|8|300
Malir Cantonment|PK||24.943|67.206|5|300
Winejok|SS||9.012|27.571|2|300
Batikent|TR||39.968|32.731|3|300
Mérida|VE||8.579|-71.169|-4|300
Linqu|CN||36.516|118.54|8|300
Uruapan|MX||19.417|-102.058|-6|300
Pātan|NP||27.677|85.314|5.75|299
Fergana|UZ||40.384|71.784|5|299
Bahía Blanca|AR||-38.718|-62.265|-3|299
Santol|PH||15.162|120.567|8|299
Kaolack|SN||14.152|-16.073|0|299
Jember|ID||-8.172|113.7|7|299
Aomori|JP||40.817|140.733|9|298
Bārāsat|IN||22.722|88.482|5.5|298
Mulugu|IN||18.191|79.943|5.5|298
Foz do Iguaçu|BR||-25.548|-54.588|-3|297
Bihār Sharīf|IN||25.201|85.524|5.5|297
Tegal|ID||-6.869|109.14|7|297
Grozny|RU||43.312|45.689|3|297
Boma|CD||-5.851|13.054|1|297
Bāli|IN||22.649|88.341|5.5|297
Pu'er|CN||22.789|100.975|8|297
Rāmpur|IN||28.81|79.027|5.5|296
Darbhanga|IN||26.152|85.897|5.5|296
Panipat|IN||29.387|76.968|5.5|296
Mwene|CD||-9.817|22.87|2|296
Białystok|PL||53.133|23.164|1|296
Rufisque|SN||14.715|-17.273|0|295
Murmansk|RU||68.968|33.099|3|295
Tirupati|IN||13.636|79.42|5.5|295
Southend-on-Sea|GB||51.538|0.714|0|295
Lincoln|US|NE|40.8|-96.667|-6|295
Phu Quoc|VN||10.224|103.972|7|294
Baiyin|CN||36.547|104.17|8|294
Fukushima|JP||37.75|140.467|9|294
Bergen|NO||60.393|5.324|1|294
Greater Noida|IN||28.496|77.536|5.5|294
Noida|IN||28.58|77.33|5.5|294
Tambov|RU||52.736|41.441|3|294
Vigo|ES||42.233|-8.723|1|294
Aizawl|IN||23.729|92.718|5.5|293
Banjarbaru|ID||-3.441|114.837|8|293
Thanh Xuân|VN||20.995|105.8|7|293
Al Hufūf|SA||25.365|49.588|3|293
Cholula|MX||19.064|-98.304|-6|293
Gandhinagar|IN||23.217|72.683|5.5|293
Semey|KZ||50.421|80.25|5|293
Cầu Giấy|VN||21.032|105.801|7|293
Dindigul|IN||10.369|77.98|5.5|293
Ponta Grossa|BR||-25.095|-50.162|-3|292
Gaozhou|CN||21.92|110.857|8|292
Kamoke|PK||31.975|74.223|5|292
Limeira|BR||-22.565|-47.402|-3|292
Thanjavur|IN||10.785|79.139|5.5|291
Kariega|ZA||-33.756|25.401|2|291
Adıyaman|TR||37.764|38.276|3|291
Al Mubarraz|SA||25.408|49.59|3|291
Resistencia|AR||-27.464|-58.987|-3|291
Morioka|JP||39.7|141.15|9|291
Atyrau|KZ||47.105|51.884|5|291
Sector 2|RO||44.453|26.133|2|291
Xiuying|CN||20.001|110.294|8|290
San Cristóbal|VE||7.766|-72.236|-4|290
Cileungsir|ID||-6.395|106.959|7|290
Karīmnagar|IN||18.439|79.129|5.5|290
Victoria|CA||48.436|-123.352|-8|290
Anchorage|US|AK|61.218|-149.9|-9|290
Dewas|IN||22.966|76.055|5.5|290
Batna|DZ||35.556|6.174|1|290
Kaunas|LT||54.902|23.909|2|289
Sonīpat|IN||28.995|77.019|5.5|289
Machala|EC||-3.259|-79.959|-5|289
Wiesbaden|DE||50.086|8.244|1|289
Meads|US|KY|38.413|-82.709|-5|289
Kabwe|ZM||-14.447|28.446|2|289
Sinŭiju|KP||40.101|124.398|9|288
Meguro|JP||35.632|139.702|9|288
Sector 4|RO||44.376|26.121|2|288
Sumida|JP||35.733|139.821|9|288
Ibaraki|JP||34.816|135.568|9|288
Bắc Ninh|VN||21.186|106.076|7|288
Ichalkaranji|IN||16.691|74.461|5.5|287
Marienthal|DE||53.567|10.083|1|287
Phú Mỹ|VN||10.633|107.067|7|287
Ceilândia|BR||-15.809|-48.131|-3|287
Katowice|PL||50.26|19.022|1|287
Adapazarı|TR||40.781|30.403|3|287
Cluj-Napoca|RO||46.767|23.6|2|287
Gunpo|KR||37.367|126.947|9|286
Songea|TZ||-10.683|35.65|3|286
Butembo|CD||0.142|29.291|2|286
Tacna|PE||-18.015|-70.254|-5|286
Tin Shui Wai|HK||22.457|114.002|8|286
Long Xuyên|VN||10.386|105.435|7|286
Savar|BD||23.849|90.25|6|286
Bathinda|IN||30.207|74.939|5.5|286
Henderson|US|NV|36.04|-114.982|-8|286
Jālna|IN||19.841|75.886|5.5|286
Sekondi|GH||4.934|-1.715|0|286
Kyengera|UG||0.295|32.502|3|285
Greensboro|US|NC|36.073|-79.792|-5|285
Haifa|IL||32.813|34.999|2|285
Århus|DK||56.157|10.211|1|285
Viamão|BR||-30.081|-51.023|-3|285
Dengzhou|CN||32.683|112.089|8|285
Artux|CN||39.708|76.18|6|285
Chuncheon|KR||37.875|127.734|9|285
Alto Barinas|VE||8.593|-70.226|-4|284
Mbour|SN||14.422|-16.964|0|284
Brighton|GB||50.828|-0.139|0|284
Karlsruhe|DE||49.009|8.404|1|284
Port Moresby|PG||-9.477|147.151|10|284
Minya|EG||28.092|30.758|2|284
Plano|US|TX|33.02|-96.699|-6|284
Ichihara|JP||35.517|140.083|9|284
Qibao|CN||31.153|121.357|8|283
Kirāri Sulemānnagar|IN||28.697|77.065|5.5|283
Cainta|PH||14.579|121.122|8|283
Satna|IN||24.577|80.827|5.5|283
Geelong|AU||-38.147|144.361|10|283
Chernihiv|UA||51.505|31.287|2|283
Xinyuan|CN||43.426|83.25|6|283
Ba Vì|VN||21.083|105.383|7|283
Valparaíso|CL||-33.036|-71.63|-4|282
Ica|PE||-14.075|-75.734|-5|282
Purnia|IN||25.779|87.474|5.5|282
Newark|US|NJ|40.736|-74.172|-5|282
Itagüí|CO||6.185|-75.599|-5|282
Nicolás Romero|MX||19.642|-99.307|-6|282
Gebze|TR||40.803|29.431|3|281
Lichinga|MZ||-13.313|35.241|2|281
Narsingdi|BD||23.923|90.718|6|281
Zeytinburnu|TR||40.994|28.904|3|281
Sfax|TN||34.741|10.76|1|281
Zumpango|MX||19.797|-99.099|-6|280
Merkezefendi|TR||37.805|29.042|3|280
Madison|US|WI|43.073|-89.401|-6|280
Bukhara|UZ||39.77|64.431|5|280
Wollongong|AU||-34.424|150.893|10|280
Volta Redonda|BR||-22.523|-44.104|-3|280
Ostrava|CZ||49.835|18.282|1|280
St. Louis|US|MO|38.627|-90.198|-6|280
Poltava|UA||49.589|34.554|2|280
Sumaré|BR||-22.822|-47.267|-3|280
Efon-Alaaye|NG||7.656|4.922|1|279
Binjai|ID||3.6|98.485|7|279
Pematangsiantar|ID||2.959|99.069|7|279
Petrozavodsk|RU||61.785|34.347|3|279
Enshi|CN||30.3|109.483|8|279
Taganrog|RU||47.236|38.905|3|279
Santa Teresa del Tuy|VE||10.233|-66.665|-4|279
Quảng Ngãi|VN||15.12|108.792|7|278
Qarshi|UZ||38.861|65.789|5|278
Tanghe|CN||32.685|112.832|8|278
Coacalco|MX||19.629|-99.107|-6|278
Sincelejo|CO||9.305|-75.391|-5|278
Zoucheng|CN||35.401|116.966|8|277
Khomeynī Shahr|IR||32.686|51.536|3.5|277
Kostroma|RU||57.766|40.928|3|277
Imphal|IN||24.808|93.944|5.5|277
Gagnoa|CI||6.132|-5.951|0|277
Ulu Bedok|SG||1.333|103.933|8|277
Bedok New Town|SG||1.326|103.942|8|277
Owo|NG||7.196|5.587|1|277
Suncheon|KR||34.95|127.488|9|276
Fangchenggang|CN||21.769|108.357|8|276
Komsomolsk-on-Amur|RU||50.55|137.01|10|276
Abbottabad|PK||34.146|73.212|5|276
Kaili|CN||26.586|107.98|8|276
Hakodate|JP||41.776|140.737|9|276
Yamoussoukro|CI||6.821|-5.277|0|276
Bab Ezzouar|DZ||36.726|3.183|1|276
Strasbourg|FR||48.584|7.746|1|275
Saugor|IN||23.839|78.739|5.5|275
Neihu|TW||25.081|121.588|8|275
Tsu|JP||34.733|136.517|9|275
Xingning|CN||24.148|115.723|8|274
Linxia Chengguanzhen|CN||35.6|103.206|8|274
Khmelnytskyi|UA||49.418|26.979|2|274
Kushinagar|IN||26.741|83.887|5.5|274
Saddiqabad|PK||28.309|70.127|5|274
Loja|EC||-3.993|-79.204|-5|274
Tai Po|HK||22.45|114.169|8|274
Isfara|TJ||40.126|70.625|5|274
Luena|AO||-11.783|19.917|1|274
Taboão da Serra|BR||-23.626|-46.792|-3|274
Istaravshan|TJ||39.914|69.003|5|274
Turpan|CN||42.948|89.179|6|273
Rourkela|IN||22.225|84.864|5.5|273
Yao|JP||34.617|135.6|9|273
Banī Suwayf|EG||29.074|31.098|2|273
Nagar Naluākot|BD||24.156|90.773|6|273
Guantánamo|CU||20.144|-75.209|-5|273
Baguio|PH||16.416|120.593|8|273
Petrópolis|BR||-22.505|-43.179|-3|273
Ar Rayyān|QA||25.292|51.424|3|272
Polokwane|ZA||-23.904|29.469|2|272
Ljubljana|SI||46.051|14.505|1|272
Jalālābād|AF||34.426|70.452|4.5|272
Deir ez-Zor|SY||35.336|40.141|3|272
Gijón|ES||43.536|-5.662|1|272
Santa Maria|BR||-29.684|-53.807|-3|272
Parnamirim|BR||-5.916|-35.263|-3|272
Hafar Al-Batin|SA||28.433|45.971|3|272
Kakogawachō-honmachi|JP||34.769|134.829|9|272
Sector 5|RO||44.388|26.071|2|272
Quận Sáu|VN||10.747|106.649|7|271
Capao Redondo|BR||-23.669|-46.781|-3|271
Mỹ Tho|VN||10.36|106.36|7|271
Mito|JP||36.35|140.45|9|271
Derby|GB||52.923|-1.477|0|270
Dessie|ET||11.133|39.633|3|270
São José|BR||-27.615|-48.627|-3|270
Hạ Long|VN||20.95|107.073|7|270
Gelsenkirchen|DE||51.505|7.097|1|270
Longling County|CN||24.587|98.689|8|270
Cherkasy|UA||49.445|32.057|2|270
Malolos|PH||14.844|120.81|8|270
Southampton|GB||50.904|-1.404|0|270
Kapar|MY||3.133|101.383|8|270
Çorum|TR||40.549|34.953|3|270
Ghulja|CN||43.915|81.322|6|269
Eimsbüttel|DE||53.574|9.957|1|269
Merlo|AR||-34.665|-58.727|-3|269
Yeosu|KR||34.761|127.662|9|269
Durg|IN||21.191|81.276|5.5|269
Fuling|CN||29.71|107.394|8|269
Mokpo|KR||34.813|126.392|9|268
Birgañj|NP||27.017|84.88|5.75|268
Yoshkar-Ola|RU||56.639|47.891|3|268
Russeifa|JO||32.018|36.046|3|268
Banda Aceh|ID||5.542|95.333|7|268
Shibīn al Kawm|EG||30.553|31.009|2|268
Parauapebas|BR||-6.067|-49.902|-3|268
Mirpur Khas|PK||25.528|69.013|5|268
Sengkang New Town|SG||1.392|103.894|8|268
Floridablanca|CO||7.062|-73.086|-5|268
Tokushima|JP||34.067|134.567|9|267
Sterlitamak|RU||53.638|55.953|5|267
Anantapur|IN||14.678|77.608|5.5|267
Gyeongsan-si|KR||35.823|128.738|9|267
Sohag|EG||26.557|31.695|2|267
Nagaoka|JP||37.45|138.85|9|267
Sapopemba|BR||-23.596|-46.525|-3|267
Saint-Marc|HT||19.111|-72.701|-5|267
Eixample|ES||41.389|2.162|1|266
Bagerhat|BD||22.657|89.791|6|266
Hà Tĩnh|VN||18.343|105.906|7|266
Saskatoon|CA||52.132|-106.669|-6|266
Chengzhong|CN||30.945|113.553|8|266
Djelfa|DZ||34.673|3.263|1|266
Chula Vista|US|CA|32.64|-117.084|-8|266
Shimonoseki|JP||33.955|130.937|9|266
Toledo|US|OH|41.664|-83.555|-5|266
Kibaha|TZ||-6.767|38.917|3|265
Hulan Ergi|CN||47.204|123.633|8|265
Tampines Estate|SG||1.358|103.94|8|265
Bordeaux|FR||44.841|-0.58|1|265
Aachen|DE||50.777|6.083|1|265
Gent|BE||51.05|3.717|1|265
Gravataí|BR||-29.942|-50.993|-3|265
Mantampay|PH||8.167|124.217|8|265
Ratlām|IN||23.33|75.04|5.5|265
Nogales|MX||31.309|-110.942|-7|265
El Daein|SD||11.462|26.126|2|265
Donghai|CN||22.946|115.642|8|265
Dezful|IR||32.381|48.406|3.5|265
Gunsan|KR||35.979|126.711|9|265
Mossoró|BR||-5.188|-37.344|-3|265
Rānipet|IN||12.925|79.333|5.5|264
Brāhmanbāria|BD||23.975|91.112|6|264
Porto-Novo|BJ||6.496|2.604|1|264
Chernivtsi|UA||48.29|25.932|2|264
Jersey City|US|NJ|40.728|-74.078|-5|264
Manta|EC||-0.949|-80.731|-5|264
Reno|US|NV|39.53|-119.814|-8|264
Bégoua|CF||4.454|18.535|1|264
Riobamba|EC||-1.665|-78.659|-5|264
Sivas|TR||39.748|37.016|3|264
Wolverhampton|GB||52.585|-2.123|0|264
Pasarkemis|ID||-6.17|106.53|7|263
Fanling|HK||22.495|114.139|8|263
Chiayi City|TW||23.479|120.449|8|263
Dongtai|CN||32.852|120.309|8|263
Fuchū|JP||35.675|139.482|9|263
Jurong Town|SG||1.334|103.723|8|263
Marāgheh|IR||37.392|46.239|3.5|263
Marāgheh|IR||35.829|59.633|3.5|263
Quilmes|AR||-34.721|-58.255|-3|262
Fukui-shi|JP||36.064|136.223|9|262
Lal Bahadur Nagar|IN||17.348|78.558|5.5|262
Mönchengladbach|DE||51.185|6.442|1|262
Bagong Silang|PH||14.778|121.045|8|262
Zhytomyr|UA||50.262|28.679|2|262
Karamay|CN||45.585|84.887|6|261
Sacomã|BR||-23.631|-46.598|-3|261
Arrah|IN||25.556|84.663|5.5|261
Tongliao|CN||43.612|122.265|8|261
Bariadi|TZ||-2.8|33.983|3|261
Antsirabe|MG||-19.866|47.033|3|261
Chandler|US|AZ|33.306|-111.841|-7|261
Yei|SS||4.094|30.676|2|261
Chilanzar|UZ||41.282|69.181|5|261
Tampere|FI||61.499|23.787|2|261
Mahajanga|MG||-15.717|46.317|3|261
Minato City|JP||35.658|139.751|9|260
Fort Wayne|US|IN|41.131|-85.129|-5|260
Plymouth|GB||50.372|-4.143|0|260
Nianbo|CN||36.48|102.416|8|260
Baranagar|IN||22.641|88.377|5.5|260
Skardu|PK||35.298|75.634|5|260
Marawi City|PH||8.003|124.284|8|260
Tampines New Town|SG||1.349|103.95|8|260
Qo‘qon|UZ||40.529|70.942|5|260
Jardim Sao Luis|BR||-23.681|-46.739|-3|259
Tacloban|PH||11.243|125.005|8|259
Rondonópolis|BR||-16.471|-54.636|-4|259
Changle|CN||36.706|118.828|8|259
Gajuwaka|IN||17.7|83.217|5.5|259
Jining|CN||41.028|113.106|8|259
North Shore|NZ||-36.8|174.75|12|259
Rishon LeTsiyyon|IL||31.971|34.789|2|259
Hiratsuka|JP||35.328|139.337|9|258
Stoke-on-Trent|GB||53.004|-2.185|0|258
Buffalo|US|NY|42.886|-78.878|-5|258
Verona|IT||45.439|10.994|1|258
Ðà Lạt|VN||11.946|108.442|7|258
San Salvador de Jujuy|AR||-24.193|-65.293|-3|258
Durham|US|NC|35.994|-78.899|-5|258
Etāwah|IN||26.776|79.021|5.5|257
Gasteiz / Vitoria|ES||42.85|-2.673|1|257
Rugao|CN||32.37|120.576|8|257
Gómez Palacio|MX||25.569|-103.5|-6|257
Cascavel|BR||-24.956|-53.455|-3|257
St. Petersburg|US|FL|27.771|-82.679|-5|257
L'Hospitalet de Llobregat|ES||41.36|2.1|1|257
Gdynia|PL||54.519|18.532|1|257
Cilacap|ID||-7.726|109.009|7|257
Irvine|US|CA|33.669|-117.823|-8|257
Kitchener|CA||43.425|-80.511|-5|257
Suicheng|CN||33.896|117.933|8|257
Nada|CN||19.521|109.579|8|257
Latina|ES||40.389|-3.746|1|257
Los Mochis|MX||25.791|-108.998|-7|257
Bratsk|RU||56.133|101.614|8|257
Pachuca de Soto|MX||20.117|-98.733|-6|257
Chingola|ZM||-12.529|27.884|2|257
Sumy|UA||50.917|34.799|2|256
Milton Keynes|GB||52.042|-0.756|0|256
Indaiatuba|BR||-23.088|-47.212|-3|256
Laredo|US|TX|27.506|-99.508|-6|256
Vila Flor|AO||-8.98|13.308|1|256
Germiston|ZA||-26.235|28.177|2|256
Ñuñoa|CL||-33.447|-70.583|-4|256
Parakou|BJ||9.337|2.63|1|255
Isiro|CD||2.774|27.616|2|255
Sari|IR||36.563|53.06|3.5|255
Tarakan|ID||3.313|117.592|8|255
Kenema|SL||7.877|-11.19|0|255
Oaxaca|MX||17.06|-96.725|-6|255
Mossamedes|AO||-15.196|12.152|1|255
Al Madīnah|IQ||30.963|47.27|3|255
Hobart|AU||-42.879|147.329|10|255
Ikot Ekpene|NG||5.182|7.715|1|255
Yanzhou|CN||35.553|116.829|8|255
Woodlands|SG||1.438|103.789|8|254
Hanam|KR||37.54|127.206|9|254
Mueang Nonthaburi|TH||13.861|100.515|7|254
Muridke|PK||31.803|74.258|5|254
Saint-Louis|SN||16.018|-16.49|0|254
Batu Caves|MY||3.238|101.682|8|254
Novo Hamburgo|BR||-29.678|-51.131|-3|254
Jurong West|SG||1.35|103.723|8|254
Singkawang|ID||0.909|108.985|7|254
Cox’s Bāzār|BD||21.44|92.01|6|254
Carabanchel|ES||40.391|-3.724|1|254
Cotia|BR||-23.604|-46.919|-3|254
Petaẖ Tiqva|IL||32.087|34.887|2|254
Marg‘ilon|UZ||40.472|71.725|5|254
Ambarnath|IN||19.2|73.167|5.5|253
Godomè|BJ||6.389|2.346|1|253
Naihāti|IN||22.894|88.415|5.5|253
Braşov|RO||45.649|25.606|2|253
Xuân Lộc|VN||10.933|107.233|7|253
Vitória da Conquista|BR||-14.866|-40.839|-3|253
Laohekou|CN||32.386|111.668|8|253
Richards Bay|ZA||-28.783|32.038|2|253
Qina|EG||26.164|32.727|2|253
Bharatpur|IN||27.217|77.49|5.5|253
Vantaa|FI||60.294|25.041|2|253
Porto|PT||41.148|-8.611|0|253
Kiel|DE||54.321|10.135|1|253
El Fasher|SD||13.628|25.349|2|253
Thiès Nones|SN||14.783|-16.967|0|252
Suihua|CN||46.648|126.967|8|252
Los Teques|VE||10.35|-67.043|-4|252
Santiago del Estero|AR||-27.8|-64.263|-3|252
Sétif|DZ||36.191|5.414|1|252
Begusarai|IN||25.419|86.134|5.5|252
Borūjerd|IR||33.897|48.752|3.5|252
Qarchak|IR||35.429|51.578|3.5|252
Afyonkarahisar|TR||38.757|30.543|3|252
İskenderun|TR||36.587|36.173|3|252
Santiago de Surco|PE||-12.136|-77.007|-5|252
Ota|NG||6.689|3.232|1|252
Thika|KE||-1.033|37.069|3|251
San Fernando|PH||15.034|120.684|8|251
Menongue|AO||-14.659|17.691|1|251
Ḩayy Khildā|JO||31.992|35.84|3|251
Jimma|ET||7.673|36.834|3|251
Governador Valadares|BR||-18.851|-41.949|-3|251
Timişoara|RO||45.754|21.226|2|251
Embu das Artes|BR||-23.649|-46.852|-3|251
Santa Clara|CU||22.407|-79.966|-5|251
Iwo|NG||7.635|4.182|1|250
A Coruña|ES||43.371|-8.396|1|250
Libertad|PH||8.944|125.502|8|250
Altona|DE||53.55|9.933|1|250
La Paz|MX||24.142|-110.313|-7|250
Kelar|IQ||34.628|45.319|3|250
Colonia del Valle|MX||19.386|-99.162|-6|250
Niš|RS||43.325|21.903|1|250
Singa|SD||13.148|33.931|2|250
San Bernardo|CL||-33.592|-70.7|-4|250
Sōka|JP||35.836|139.8|9|250
Mzuzu|MW||-11.466|34.021|2|250
Navotas|PH||14.667|120.95|8|249
Tiruvottiyūr|IN||13.158|80.302|5.5|249
Cidade Ademar|BR||-23.674|-46.657|-3|249
Burnaby|CA||49.266|-122.953|-8|249
Lubbock|US|TX|33.578|-101.855|-6|249
Thị Trấn Đông Triều|VN||21.082|106.514|7|249
Thuqbah|SA||26.26|50.205|3|249
Yamagata|JP||38.233|140.367|9|249
Tehuacán|MX||18.464|-97.397|-6|249
Guarenas|VE||10.47|-66.619|-4|249
Montpellier|FR||43.611|3.876|1|248
Jimeta|NG||9.279|12.458|1|248
Częstochowa|PL||50.796|19.124|1|248
Gāndhīdhām|IN||23.083|70.133|5.5|248
Beibei|CN||29.827|106.436|8|248
Insein|MM||16.889|96.103|6.5|248
City of Westminster|GB||51.498|-0.136|0|248
Gilbert|US|AZ|33.353|-111.789|-7|248
Chemnitz|DE||50.836|12.929|1|247
Paraná|AR||-31.733|-60.529|-3|247
San Miguel|SV||13.483|-88.182|-6|247
Shijie|CN||23.095|113.792|8|247
Chitato|AO||-7.3|20.733|1|247
Orsk|RU||51.232|58.488|5|247
Vanderbijlpark|ZA||-26.712|27.838|2|247
Coro|VE||11.408|-69.678|-4|247
Americana|BR||-22.739|-47.331|-3|247
Hami|CN||42.834|93.506|6|246
Gaborone|BW||-24.655|25.909|2|246
Al ‘Āshir min Ramaḑān|EG||30.296|31.746|2|246
Mau|IN||25.942|83.561|5.5|246
Puerto Montt|CL||-41.469|-72.942|-4|246
Northampton|GB||52.25|-0.883|0|246
Juliaca|PE||-15.5|-70.133|-5|246
Fuji|JP||35.167|138.683|9|245
Gyeongju|KR||35.843|129.212|9|245
Sinfra|CI||6.621|-5.911|0|245
Syktyvkar|RU||61.664|50.816|3|245
Gorgān|IR||36.843|54.444|3.5|245
Nizhnevartovsk|RU||60.934|76.553|5|245
Shahkot|PK||31.571|73.485|5|245
Groningen|NL||53.219|6.567|1|245
Biratnagar|NP||26.455|87.27|5.75|245
Braunschweig|DE||52.266|10.527|1|245
Valera|VE||9.318|-70.604|-4|245
São José de Ribamar|BR||-2.556|-44.06|-3|245
Sīkar|IN||27.612|75.14|5.5|244
Bago|MM||17.335|96.481|6.5|244
Magdeburg|DE||52.131|11.632|1|244
Baruta|VE||10.434|-66.876|-4|244
Puente de Vallecas|ES||40.394|-3.662|1|244
Magé|BR||-22.653|-43.041|-3|244
Trabzon|TR||41.005|39.727|3|244
Tri-Cities|US|WA|46.245|-119.196|-8|244
Jessore|BD||23.17|89.214|6|244
Manisa|TR||38.612|27.426|3|244
Rivne|UA||50.62|26.237|2|244
Padangsidempuan|ID||1.38|99.271|7|244
Probolinggo|ID||-7.754|113.216|7|244
Sabzevar|IR||36.213|57.682|3.5|244
Arapiraca|BR||-9.752|-36.661|-3|244
Musaffah|AE||24.359|54.483|4|243
Brasilandia|BR||-23.449|-46.688|-3|243
Sasebo|JP||33.168|129.725|9|243
Angarsk|RU||52.56|103.914|8|243
Mar’ino|RU||55.65|37.717|3|243
Ramagundam|IN||18.755|79.474|5.5|243
Hāpur|IN||28.73|77.781|5.5|243
Chigasaki|JP||35.336|139.404|9|243
Toli-Toli|ID||1.04|120.818|8|243
Chōfu|JP||35.659|139.548|9|243
Huayin|CN||34.565|110.066|8|242
Berbera|SO||10.44|45.014|3|242
Jiyuan|CN||35.089|112.588|8|242
Yamato|JP||35.473|139.451|9|242
Man|CI||7.413|-7.554|0|242
Bahawalnagar|PK||29.998|73.253|5|242
Bahawalnagar|PK||30.551|73.391|5|242
Novorossiysk|RU||44.732|37.762|3|242
Tsukuba|JP||36.083|140.117|9|242
Arica|CL||-18.476|-70.301|-4|242
Peñalolén|CL||-33.468|-70.534|-4|242
Hải Dương|VN||20.941|106.333|7|241
Winston-Salem|US|NC|36.1|-80.244|-5|241
Farrukhābād|IN||27.391|79.579|5.5|241
Matsumoto|JP||36.233|137.967|9|241
Alappuzha|IN||9.49|76.326|5.5|241
Itapevi|BR||-23.549|-46.934|-3|241
Katihar|IN||25.539|87.57|5.5|241
Marília|BR||-22.214|-49.946|-3|241
Buenaventura|CO||3.88|-77.031|-5|240
Ciudad Ojeda|VE||10.202|-71.315|-4|240
Gucun|CN||31.349|121.393|8|240
Glendale|US|AZ|33.539|-112.186|-7|240
Navegantes|AO||-12.59|13.391|1|240
Bunkyo|JP||35.533|139.422|9|240
Itaboraí|BR||-22.744|-42.859|-3|240
Klang|MY||3.037|101.443|8|240
Almendares|CU||23.11|-82.423|-5|240
Golestān|IR||35.518|51.182|3.5|240
Vyhurivshchyna-Troyeshchyna|UA||50.511|30.603|2|240
Khimki|RU||55.9|37.428|3|240
Horlivka|UA||48.3|38.017|2|240
Nacala|MZ||-14.563|40.685|2|240
Obolon|UA||50.513|30.506|2|240
Xiantao|CN||30.371|113.443|8|239
Nalchik|RU||43.498|43.619|3|239
Hachinohe|JP||40.5|141.5|9|239
Osan|KR||37.152|127.071|9|239
Fuencarral|ES||40.5|-3.683|1|239
Lille|FR||50.634|3.055|1|239
Neyagawa|JP||34.766|135.628|9|239
Ormoc|PH||11.006|124.608|8|239
Magdalena Contreras|MX||19.332|-99.211|-6|238
Nāgarpur|BD||24.058|89.877|6|238
Kasulu|TZ||-4.577|30.102|3|238
Ngaoundéré|CM||7.328|13.585|1|238
Ivano-Frankivsk|UA||48.923|24.712|2|238
Cabo Frio|BR||-22.887|-42.026|-3|238
Balıkesir|TR||39.649|27.886|3|238
Temuco|CL||-38.736|-72.597|-4|238
Norfolk|US|VA|36.847|-76.285|-5|238
Krefeld|DE||51.336|6.554|1|238
Halle (Saale)|DE||51.482|11.979|1|238
Juazeiro|BR||-9.412|-40.499|-3|238
Sri Ganganagar|IN||29.92|73.875|5.5|238
Amarapura|MM||21.907|96.049|6.5|238
Kilamba|AO||-8.849|13.275|1|238
Āmol|IR||36.47|52.351|3.5|238
Freiburg|DE||47.996|7.852|1|237
Athlone|ZA||-33.967|18.502|2|237
Batangas|PH||13.757|121.058|8|237
Al Jubayl|SA||27.017|49.623|3|237
Tŏkch’ŏn|KP||39.753|126.258|9|237
Oldham|GB||53.541|-2.118|0|237
Pathein|MM||16.779|94.732|6.5|237
Hialeah|US|FL|25.858|-80.278|-5|237
Kunri|PK||25.179|69.566|5|237
Sylhet|BD||24.899|91.872|6|237
Paarl|ZA||-33.734|18.975|2|237
Garland|US|TX|32.913|-96.639|-6|237
Podgorica|ME||42.441|19.263|1|237
Scottsdale|US|AZ|33.509|-111.899|-7|237
Irving|US|TX|32.814|-96.949|-6|237
Centurion|ZA||-25.859|28.186|2|237
Qingzhou|CN||36.697|118.48|8|236
Pākdasht|IR||35.479|51.683|3.5|236
Kajang|MY||2.994|101.789|8|236
Campo Limpo|BR||-23.636|-46.766|-3|236
Yuci|CN||37.68|112.732|8|236
Sant Martí|ES||41.418|2.199|1|236
Eindhoven|NL||51.441|5.478|1|236
Boise|US|ID|43.614|-116.203|-7|236
Rewa|IN||24.533|81.292|5.5|236
Yakutsk|RU||62.031|129.723|9|236
Bole|CN||44.893|82.07|8|236
Muzaffargarh|PK||30.073|71.194|5|236
Chesapeake|US|VA|36.819|-76.275|-5|235
Uluberiya|IN||22.476|88.099|5.5|235
Dali|CN||25.585|100.212|8|235
Najafābād|IR||32.635|51.365|3.5|235
Thành Phố Bà Rịa|VN||10.496|107.168|7|235
Georgetown|GY||6.804|-58.155|-4|235
Kismayo|SO||-0.358|42.545|3|235
North Las Vegas|US|NV|36.199|-115.118|-8|235
Elche|ES||38.262|-0.701|1|235
Sivakasi|IN||9.45|77.798|5.5|235
Kindu|CD||-2.944|25.922|2|235
Digri|PK||25.157|69.111|5|235
Maracanaú|BR||-3.877|-38.626|-3|235
Nizhnekamsk|RU||55.638|51.815|3|234
Hortolândia|BR||-22.858|-47.22|-3|234
Karur|IN||10.958|78.081|5.5|234
Lubuklinggau|ID||-3.295|102.861|7|234
Craiova|RO||44.317|23.8|2|234
Rāichūr|IN||16.205|77.356|5.5|234
Pallāvaram|IN||12.968|80.15|5.5|234
Danlí|HN||14.033|-86.583|-6|234
Yongkang|TW||23.024|120.256|8|234
Bo|SL||7.965|-11.738|0|234
Granada|ES||37.188|-3.607|1|234
Ooty|IN||11.413|76.695|5.5|233
Saga|JP||33.233|130.3|9|233
Magugpo Poblacion|PH||7.447|125.805|8|233
Dzerzhinsk|RU||56.244|43.455|3|233
Pemba|MZ||-12.974|40.518|2|233
Geoje|KR||34.814|128.706|9|233
Teluk Intan|MY||4.022|101.021|8|233
Singida|TZ||-4.816|34.744|3|232
Kigoma|TZ||-4.877|29.627|3|232
Colombo|BR||-25.292|-49.224|-3|232
Fremont|US|CA|37.548|-121.989|-8|232
Kampong Baharu Cheras Batu Sebelas|MY||3.05|101.767|8|232
Jiayuguan|CN||39.811|98.286|8|232
Abadan|IR||30.339|48.304|3.5|231
Taytay|PH||14.559|121.133|8|231
Phổ Yên|VN||21.42|105.89|7|231
Neuquén|AR||-38.951|-68.059|-3|231
Divinópolis|BR||-20.144|-44.891|-3|231
Türkmenabat|TM||39.073|63.579|5|231
Shibuya|JP||35.659|139.707|9|231
Sơn Tây|VN||21.141|105.507|7|231
Ninh Hòa|VN||12.492|109.125|7|231
Pasir Mas|MY||6.049|102.14|8|230
Purwokerto|ID||-7.421|109.234|7|230
José C. Paz|AR||-34.515|-58.768|-3|230
Marka|SO||1.716|44.772|3|230
Pāli|IN||25.773|73.323|5.5|230
Ḩalwān|EG||29.841|31.301|2|230
Atani|NG||6.013|6.748|1|230
Mariupol|UA||47.095|37.541|2|230
Changzheng|CN||31.239|121.368|8|230
Kasukabe|JP||35.983|139.75|9|230
Paris 15 Vaugirard|FR||48.841|2.3|1|230
Windsor|CA||42.3|-83.017|-5|230
Hosūr|IN||12.736|77.833|5.5|230
Spokane|US|WA|47.66|-117.429|-8|229
Tripoli|LB||34.434|35.844|2|229
Longueuil|CA||45.515|-73.468|-5|229
Ordu|TR||40.978|37.89|3|229
San Fernando de Apure|VE||7.89|-67.472|-4|229
Croix-des-Bouquets|HT||18.577|-72.226|-5|229
Lucena|PH||13.931|121.617|8|229
Ipatinga|BR||-19.468|-42.537|-3|229
Yishun New Town|SG||1.433|103.831|8|229
Vizianagaram|IN||18.117|83.411|5.5|229
Jinchang|CN||38.501|102.194|8|229
Phan Thiết|VN||10.929|108.102|7|229
Şabyā|SA||17.149|42.625|3|228
Netanya|IL||32.333|34.86|2|228
Ciudad Lineal|ES||40.445|-3.651|1|228
Meycauayan|PH||14.737|120.961|8|228
Bexley|GB||51.442|0.149|0|228
Aliayabiagba|NG||6.45|3.333|1|228
Nassau|BS||25.058|-77.343|-5|228
San Lorenzo|PY||-25.34|-57.509|-3|228
Rennes|FR||48.111|-1.674|1|228
Mohammedia|MA||33.686|-7.383|1|228
Guatire|VE||10.474|-66.542|-4|228
Tanjung Pinang|ID||0.917|104.458|7|228
Hougang New Town|SG||1.357|103.891|8|228
Baton Rouge|US|LA|30.443|-91.187|-6|227
Sete Lagoas|BR||-19.466|-44.247|-3|227
Sosnowiec|PL||50.287|19.104|1|227
Diez de Octubre|CU||23.088|-82.36|-5|227
Turkistan|KZ||43.295|68.257|5|227
Klerksdorp|ZA||-26.852|26.667|2|227
Upper West Side|US|NY|40.787|-73.975|-5|227
Staryy Oskol|RU||51.303|37.846|3|227
Ageo|JP||35.971|139.614|9|227
Gusau|NG||12.17|6.664|1|227
Neue Neustadt|DE||52.15|11.633|1|227
Kamyanske|UA||48.517|34.606|2|227
Ashdod|IL||31.792|34.65|2|227
Radom|PL||51.403|21.147|1|227
Paya Terubong|MY||5.373|100.28|8|227
Richmond|US|VA|37.554|-77.46|-5|227
Chang-hua|TW||24.073|120.563|8|227
Changhua|TW||24.069|120.551|8|227
Điện Bàn|VN||15.889|108.254|7|227
Takarazuka|JP||34.799|135.357|9|226
Nzérékoré|GN||7.756|-8.818|0|226
Regina|CA||50.45|-104.618|-6|226
Cà Mau|VN||9.177|105.152|7|226
Shrīrāmpur|IN||22.753|88.342|5.5|226
Fendou|CN||46.641|124.863|8|226
Pangkalpinang|ID||-2.129|106.114|7|226
Huanggang|CN||23.677|117.0|8|226
Quthbullapur|IN||17.501|78.458|5.5|226
Mubi|NG||10.269|13.267|1|226
Rio Verde|BR||-17.798|-50.928|-3|226
Águas Lindas de Goiás|BR||-15.762|-48.282|-3|226
Presidente Prudente|BR||-22.126|-51.389|-3|226
Varāmīn|IR||35.324|51.646|3.5|226
Sector 1|RO||44.492|26.048|2|225
Batu|ID||-7.87|112.528|7|225
Somerset West|ZA||-34.084|18.821|2|225
Luton|GB||51.88|-0.417|0|225
Ternopil|UA||49.554|25.591|2|225
Juazeiro do Norte|BR||-7.213|-39.315|-3|225
Bitung|ID||1.441|125.128|8|225
Mymensingh|BD||24.756|90.406|6|225
Blagoveshchensk|RU||50.276|127.526|9|225
Nadiād|IN||22.694|72.862|5.5|225
Kumba|CM||4.636|9.447|1|225
Košice|SK||48.714|21.258|1|225
Kremenchuk|UA||49.063|33.405|2|225
Jingling|CN||30.65|113.1|8|225
Nāgercoil|IN||8.179|77.432|5.5|225
Sucre|BO||-19.033|-65.263|-4|225
Mutare|ZW||-18.971|32.671|2|225
Ōta|JP||36.3|139.367|9|224
Karāwalnagar|IN||28.727|77.27|5.5|224
Puerto Vallarta|MX||20.617|-105.23|-6|224
Minamirinkan|JP||35.495|139.443|9|224
Cork|IE||51.898|-8.471|0|224
Atsugi|JP||35.443|139.369|9|224
Heihe|CN||50.244|127.49|8|224
Mango|IN||22.828|86.216|5.5|224
Paramaribo|SR||5.866|-55.167|-3|224
Klungkung|ID||-8.533|115.4|8|224
Narayanganj|BD||23.614|90.503|6|224
NIA Valencia|PH||7.906|125.094|8|224
Tongchuanshi|CN||35.075|109.085|8|224
Concepción|CL||-36.827|-73.05|-4|224
Ramadi|IQ||33.421|43.308|3|224
Paradise|US|NV|36.097|-115.147|-8|223
Tacoma|US|WA|47.253|-122.444|-8|223
Mainz|DE||49.982|8.28|1|223
Velikiy Novgorod|RU||58.521|31.271|3|223
Sungai Buloh|MY||3.21|101.561|8|223
Puerto Princesa|PH||9.739|118.735|8|223
Xintai|CN||35.901|117.752|8|222
El Tigre|VE||8.889|-64.253|-4|222
Haeju|KP||38.041|125.715|9|222
Formosa|AR||-26.185|-58.173|-3|222
Ikire|NG||7.37|4.186|1|222
La Ceiba|HN||15.76|-86.782|-6|222
Tilburg|NL||51.556|5.091|1|222
Ba Dinh|VN||21.037|105.827|7|222
Murwāra|IN||23.838|80.394|5.5|222
Moshi|TZ||-3.35|37.333|3|222
Kanchipuram|IN||12.835|79.7|5.5|222
Sousse|TN||35.825|10.637|1|222
Tuluá|CO||4.085|-76.195|-5|222
Soyo|AO||-6.135|12.369|1|222
Sóc Trăng|VN||9.6|105.972|7|221
Kankan|GN||10.385|-9.306|0|221
Shakhty|RU||47.719|40.216|3|221
Mbarara|UG||-0.605|30.649|3|221
Olongapo|PH||14.829|120.283|8|221
Ibarra|EC||0.349|-78.125|-5|221
Banja Luka|BA||44.779|17.206|1|221
Rufisque est|SN||14.716|-17.273|0|221
Neyshābūr|IR||36.213|58.796|3.5|221
Sāveh|IR||35.021|50.357|3.5|221
Wuxue|CN||29.851|115.552|8|221
Chí Linh|VN||21.067|106.317|7|220
Campeche|MX||19.841|-90.517|-6|220
Quận Ba|VN||10.775|106.686|7|220
Singrauli|IN||24.2|82.675|5.5|220
Fuencarral-El Pardo|ES||40.498|-3.731|1|220
Shevchenkivskyi|UA||50.464|30.466|2|220
Mirzāpur|IN||25.145|82.565|5.5|220
Oviedo|ES||43.36|-5.845|1|220
Bandar Seri Alam|MY||1.504|103.875|8|220
Sorong|ID||-0.88|131.261|9|220
Messina|IT||38.194|15.553|1|220
Dehiwala-Mount Lavinia|LK||6.84|79.871|5.5|220
Kropyvnytskyi|UA||48.508|32.266|2|220
Kharagpur|IN||22.34|87.325|5.5|220
Kabinda|CD||-6.138|24.482|2|219
Jacobabad|PK||28.282|68.438|5|219
Tunduma|TZ||-9.3|32.767|3|219
Binangonan|PH||14.465|121.193|8|219
Oberhausen|DE||51.478|6.862|1|219
Chon Buri|TH||13.362|100.983|7|219
Santa Luzia|BR||-19.77|-43.851|-3|219
Prokop’yevsk|RU||53.915|86.719|7|219
Samambaia|BR||-15.882|-48.104|-3|219
Erfurt|DE||50.977|11.035|1|219
Esmeraldas|EC||0.959|-79.654|-5|219
Terrassa|ES||41.567|2.017|1|219
Barking|GB||51.533|0.083|0|219
Wuhai|CN||39.684|106.816|8|218
Khuzdar|PK||27.812|66.611|5|218
Imperatriz|BR||-5.526|-47.492|-3|218
Koutiala|ML||12.387|-5.465|0|218
Eluru|IN||16.713|81.104|5.5|218
Rāniganj|IN||17.428|78.494|5.5|218
San Pedro de Macorís|DO||18.454|-69.309|-4|218
Galaţi|RO||45.437|28.05|2|218
Badalona|ES||41.45|2.247|1|218
Mokotów|PL||52.193|21.035|1|218
Taiping|MY||4.85|100.733|8|218
Yintai|CN||35.115|109.097|8|218
Yamuna Nagar|IN||30.128|77.284|5.5|217
Cabo de Santo Agostinho|BR||-8.288|-35.029|-3|217
Arakawa|JP||35.738|139.78|9|217
Jamaica|US|NY|40.691|-73.806|-5|217
Buenavista|MX||19.608|-99.169|-6|217
Gilgit|PK||35.919|74.312|5|217
Rybinsk|RU||58.046|38.838|3|217
Santa Rosa|PH||14.312|121.111|8|217
Trondheim|NO||63.43|10.395|1|217
Raurkela Industrial Township|IN||22.2|84.862|5.5|216
Porlamar|VE||10.958|-63.87|-4|216
San Bernardino|US|CA|34.108|-117.29|-8|216
Ciudad Acuña|MX||29.323|-100.952|-6|216
Oulu|FI||65.012|25.468|2|216
Sinop|BR||-11.864|-55.502|-4|216
Bidar|IN||17.908|77.515|5.5|216
Vykhino-Zhulebino|RU||55.702|37.812|3|216
Lutsk|UA||50.758|25.35|2|216
La Ceiba|HN||15.767|-86.833|-6|216
San Cristóbal de las Casas|MX||16.73|-92.638|-6|216
Zelenograd|RU||55.983|37.181|3|216
Archway|GB||51.567|-0.134|0|216
Wangsa Maju|MY||3.201|101.74|8|216
Salt Lake City|US|UT|40.761|-111.891|-7|216
Biysk|RU||52.534|85.197|7|215
Novi Sad|RS||45.252|19.837|1|215
Jinzhou|CN||39.1|121.717|8|215
Jiutepec|MX||18.881|-99.178|-6|215
Longgang|CN||22.723|114.263|8|215
Monclova|MX||26.907|-101.421|-6|215
Tân An|VN||10.536|106.414|7|215
Ma On Shan|HK||22.406|114.241|8|215
Commonwealth|PH||14.697|121.08|8|215
Huntsville|US|AL|34.73|-86.586|-6|215
Jabaquara|BR||-23.651|-46.646|-3|215
Ziguinchor|SN||12.568|-16.273|0|215
Kŭlob|TJ||37.915|69.785|5|215
Citeureup|ID||-6.486|106.882|7|215
Centralniy|RU||59.931|30.361|3|215
Sa Dec|VN||10.291|105.756|7|215
Kure|JP||34.232|132.567|9|215
Shagamu|NG||6.848|3.646|1|215
Bnei Brak|IL||32.081|34.834|2|214
Khouribga|MA||32.881|-6.906|1|214
Yingtan|CN||28.233|117.0|8|214
Des Moines|US|IA|41.601|-93.609|-6|214
Çiğli|TR||38.496|27.07|3|214
Marcory|CI||5.312|-3.994|0|214
Gojra|PK||31.149|72.683|5|214
Cartagena|ES||37.602|-0.984|1|214
Quevedo|EC||-1.029|-79.463|-5|214
Oakville|CA||43.45|-79.683|-5|214
Pasuruan|ID||-7.645|112.907|7|213
Naz̧arābād|IR||35.954|50.606|3.5|213
Munger|IN||25.375|86.475|5.5|213
Jacareí|BR||-23.305|-45.966|-3|213
Jerez de la Frontera|ES||36.686|-6.136|1|213
El Jadida|MA||33.257|-8.509|1|213
Zitong|CN||30.178|105.83|8|213
Loa Janan|ID||-0.583|117.095|8|213
Târgu Mureş|RO||46.542|24.557|2|213
Fontana|US|CA|34.092|-117.435|-8|213
Rancagua|CL||-34.169|-70.741|-4|213
Zhubei|TW||24.838|121.008|8|213
Mallawī|EG||27.733|30.841|2|213
Cape Coast|GH||5.105|-1.247|0|212
Bukit Mertajam|MY||5.363|100.467|8|212
Lipa City|PH||13.941|121.163|8|212
Lanús|AR||-34.708|-58.391|-3|212
Lübeck|DE||53.869|10.687|1|212
Luojiang|CN||31.305|104.505|8|212
Sepang|MY||2.693|101.75|8|212
Cobán|GT||15.47|-90.375|-6|212
Maricá|BR||-22.919|-42.819|-3|212
Cao Lãnh|VN||10.46|105.633|7|212
Isesaki|JP||36.317|139.2|9|212
Sabadell|ES||41.543|2.109|1|212
Jaraguá|BR||-23.441|-46.738|-3|212
Taito|JP||35.707|139.779|9|211
Nandyāl|IN||15.478|78.484|5.5|211
Santa Cruz de Tenerife|ES||28.468|-16.255|0|211
Panchkula|IN||30.695|76.85|5.5|211
Modesto|US|CA|37.639|-120.997|-8|211
Panabo|PH||7.308|125.684|8|211
Lijiang|CN||26.869|100.221|8|211
Konibodom|TJ||40.294|70.431|5|211
Hailar|CN||49.2|119.7|8|211
Itaquera|BR||-23.532|-46.444|-3|211
Kabankalan|PH||9.984|122.814|8|211
Burhānpur|IN||21.309|76.23|5.5|211
Abha|SA||18.216|42.505|3|211
Ternate|ID||0.791|127.384|9|211
Burgas|BG||42.507|27.469|2|211
Pskov|RU||57.819|28.332|3|211
Morvi|IN||22.817|70.838|5.5|210
Daliang|CN||22.841|113.25|8|210
Quilicura|CL||-33.368|-70.714|-4|210
Beni Mellal|MA||32.337|-6.35|1|210
Ashuganj City|BD||24.04|91.012|6|210
Sidi Bel Abbes|DZ||35.19|-0.631|1|210
Arroyo Naranjo|CU||23.038|-82.377|-5|210
Jebel Ali|AE||25.003|55.108|4|210
Bogra|BD||24.851|89.371|6|210
Kostanay|KZ||53.214|63.625|5|210
Richmond|CA||49.17|-123.137|-8|210
Rochester|US|NY|43.155|-77.616|-5|210
Banjar|ID||-7.196|107.431|7|210
Kanggye|KP||40.969|126.585|9|210
Chungju|KR||36.977|127.929|9|209
Anand|IN||22.553|72.955|5.5|209
São Leopoldo|BR||-29.76|-51.147|-3|209
Bade|TW||24.93|121.284|8|209
Luziânia|BR||-16.253|-47.95|-3|209
Oruro|BO||-17.972|-67.093|-4|209
Bachuan|CN||29.849|106.05|8|209
La Romana|DO||18.423|-68.966|-4|208
Shashamane|ET||7.2|38.6|3|208
Hangu|CN||39.249|117.789|8|208
Ongole|IN||15.504|80.045|5.5|208
Pamplona|ES||42.817|-1.643|1|208
Maryvale|US|AZ|33.502|-112.178|-7|208
Gangneung|KR||37.753|128.872|9|208
Portsmouth|GB||50.799|-1.091|0|208
Gandajika|CD||-6.745|23.953|2|208
Gunan|CN||29.023|106.648|8|208
Phan Rang-Tháp Chàm|VN||11.564|108.989|7|208
Ciputat|ID||-6.237|106.696|7|208
Kasangati|UG||0.438|32.602|3|208
Arlington|US|VA|38.881|-77.104|-5|208
Bishoftu|ET||8.752|38.978|3|207
Nishi-Tokyo-shi|JP||35.725|139.538|9|207
Changam-ch’on|KP||40.606|128.782|9|207
Bila Tserkva|UA||49.799|30.116|2|207
Oxnard|US|CA|34.197|-119.177|-8|207
Ciampea|ID||-6.555|106.701|7|207
Hurghada|EG||27.257|33.813|2|207
Móstoles|ES||40.322|-3.865|1|207
Columbus|US|GA|32.461|-84.988|-5|207
Mantilla|CU||23.068|-82.341|-5|207
Dosquebradas|CO||4.839|-75.667|-5|207
Toledo|PH||10.377|123.639|8|207
Turku|FI||60.451|22.269|2|207
Worcester|US|MA|42.263|-71.802|-5|207
Pagadian|PH||7.826|123.437|8|206
Epworth|ZW||-17.89|31.148|2|206
San Felipe|VE||10.34|-68.743|-4|206
Dinajpur|BD||25.627|88.638|6|206
Hosapete|IN||15.27|76.387|5.5|206
Việt Yên|VN||21.267|106.133|7|206
Ifakara|TZ||-8.133|36.683|3|206
Sumbe|AO||-11.206|13.844|1|206
Ségou|ML||13.44|-6.259|0|206
Kon Tum|VN||14.355|108.008|7|206
Itabuna|BR||-14.786|-39.28|-3|206
Latacunga|EC||-0.934|-78.615|-5|206
Nāngloi Jāt|IN||28.68|77.068|5.5|206
Kishiwada|JP||34.467|135.367|9|206
Jinghong|CN||22.003|100.77|8|206
Mdantsane|ZA||-32.933|27.777|2|206
Bobruysk|BY||53.147|29.205|3|206
Gorontalo|ID||0.537|123.062|8|205
Itaim Paulista|BR||-23.503|-46.386|-3|205
São Carlos|BR||-22.017|-47.891|-3|205
Qā’em Shahr|IR||36.467|52.868|3.5|205
Shikarpur|PK||27.956|68.638|5|205
Gongheyong|CN||22.759|113.795|8|205
Linz|AT||48.306|14.286|1|205
Dhangaḍhi̇̄|NP||28.702|80.59|5.75|205
Nanchuan|CN||29.152|107.103|8|205
Córdoba|MX||18.884|-96.926|-6|205
Bishan|CN||29.595|106.225|8|205
Biskra|DZ||34.85|5.728|1|205
Xizhi|TW||25.066|121.66|8|205
Yanghang|CN||31.37|121.437|8|205
Gaoping|CN||30.776|106.103|8|204
Trieste|IT||45.65|13.777|1|204
Mpanda|TZ||-6.344|31.07|3|204
Moreno Valley|US|CA|33.938|-117.231|-8|204
Secunderabad|IN||17.504|78.543|5.5|204
Punggol|SG||1.414|103.907|8|204
Sodo|ET||6.86|37.762|3|204
Zliten|LY||32.467|14.569|2|204
Padua|IT||45.408|11.886|1|204
Karnaphuli|BD||22.691|92.235|6|204
Las Tunas|CU||20.961|-76.952|-5|204
Matsue|JP||35.483|133.05|9|204
Bayamón|PR||18.399|-66.156|-4|203
Gimpo-si|KR||37.624|126.714|9|203
Lauro de Freitas|BR||-12.894|-38.327|-3|203
Deoghar|IN||24.49|86.699|5.5|203
Fianarantsoa|MG||-21.453|47.086|3|203
Vasyl'evsky Ostrov|RU||59.941|30.254|3|203
Sobral|BR||-3.686|-40.35|-3|203
Chāndpur|BD||23.227|90.654|6|203
Atsiaman|GH||5.698|-0.328|0|203
Bandundu Province|CD||-3.317|17.381|1|203
Osmaniye|TR||37.074|36.248|3|203
Bābol|IR||36.551|52.679|3.5|203
Cabo San Lucas|MX||22.891|-109.912|-7|203
Little Rock|US|AR|34.746|-92.29|-6|203
Çorlu|TR||41.161|27.801|3|203
Madiun|ID||-7.63|111.524|7|203
Iringa|TZ||-7.767|35.7|3|202
Debrecen|HU||47.532|21.624|1|202
Chāpra|IN||25.78|84.747|5.5|202
Motijheel|BD||23.728|90.419|6|202
Barishal|BD||22.705|90.37|6|202
Richmond Hill|CA||43.871|-79.437|-5|202
Fayetteville|US|NC|35.053|-78.878|-5|202
Al Khums|LY||32.649|14.262|2|202
Huntington Beach|US|CA|33.66|-117.999|-8|202
Favoriten|AT||48.161|16.382|1|202
Koronadal|PH||6.503|124.847|8|202
Geneva|CH||46.202|6.146|1|202
Tallahassee|US|FL|30.438|-84.281|-5|202
Swindon|GB||51.558|-1.781|0|202
Rengasdengklok|ID||-6.159|107.298|7|201
Rio Claro|BR||-22.411|-47.561|-3|201
Cajamarca|PE||-7.164|-78.5|-5|201
Townsville|AU||-19.266|146.806|10|201
Thanh Khê|VN||16.071|108.191|7|201
La Pintana|CL||-33.583|-70.634|-4|201
Daşoguz|TM||41.836|59.967|5|201
Yonkers|US|NY|40.93|-73.898|-5|201
Glendale|US|CA|34.143|-118.255|-8|201
Dadu|PK||26.73|67.777|5|201
Arba Minch|ET||6.033|37.55|3|201
Petropavl|KZ||54.873|69.151|5|201
Lhokseumawe|ID||5.18|97.151|7|201
Cypress|US|TX|29.969|-95.697|-6|201
Khandwa|IN||21.824|76.351|5.5|201
Aurora|US|IL|41.761|-88.32|-6|201
Puri|IN||19.798|85.825|5.5|201
Morena|IN||26.499|77.995|5.5|200
Nicosia|CY||35.173|33.354|2|200
Brescia|IT||45.536|10.215|1|200
Nasīm Shahr|IR||35.565|51.163|3.5|200
Nasimshahr|IR||35.565|51.158|3.5|200
Ugep|NG||5.809|8.081|1|200
Kamina|CD||-8.735|24.998|2|200
Yanbu|SA||24.09|38.062|3|200
Nagareyama|JP||35.856|139.903|9|200
Charleroi|BE||50.411|4.444|1|200
Lạng Sơn|VN||21.853|106.761|7|200
Talhar|PK||24.885|68.814|5|200
São José|BR||-28.213|-49.164|-3|200
Nyingchi|CN||29.649|94.355|8|200
Yuen Long San Hui|HK||22.433|114.033|8|200
Yuen Long|HK||22.445|114.026|8|200
Sumedang|ID||-6.859|107.916|7|200
Gyānpur|IN||25.333|82.466|5.5|200
Az Zāwīyah|LY||32.757|12.728|2|200
Salé Al Jadida|MA||33.997|-6.74|1|200
Bandar Sunway|MY||3.069|101.607|8|200
Bandar Utama|MY||3.148|101.614|8|200
Bukit Jalil|MY||3.049|101.68|8|200
Chakwama|NG||11.56|9.664|1|200
Qadirpur Ran|PK||30.292|71.672|5|200
Dajal|PK||29.558|70.376|5|200
Severnyy|RU||55.936|37.549|3|200
El Dibir|SO||11.767|51.217|3|200
Rayon KTZ|UA||49.943|36.37|2|200
Beiliu|CN||22.707|110.349|8|200
Sirjan|IR||29.451|55.681|3.5|200
Iquique|CL||-20.213|-70.15|-4|200
Thuận Thanh|VN||21.046|106.079|7|200
Balakovo|RU||52.026|47.797|4|200
Armavir|RU||44.998|41.115|3|200
Yachiyo|JP||35.735|140.124|9|199
Saidpur|BD||25.778|88.892|6|199
Quận Bốn|VN||10.767|106.706|7|199
Arīsh|EG||31.132|33.798|2|199
Rawang|MY||3.321|101.577|8|199
Dudley|GB||52.5|-2.083|0|199
Mushin|NG||6.528|3.354|1|199
Yuzhno-Sakhalinsk|RU||46.954|142.736|11|199
Hagen|DE||51.361|7.472|1|199
Salatiga|ID||-7.332|110.493|7|199
Guacara|VE||10.226|-67.877|-4|199
Valparaíso de Goiás|BR||-16.066|-47.979|-3|199
Khūy|IR||38.55|44.952|3.5|199
Gliwice|PL||50.298|18.677|1|199
Changji|CN||44.008|87.305|6|199
Kodaira|JP||35.726|139.485|9|199
Plano Piloto|BR||-15.794|-47.883|-3|199
Amarillo|US|TX|35.222|-101.831|-6|199
Bulandshahr|IN||28.404|77.858|5.5|199
Lusail|QA||25.418|51.508|3|199
Aberdeen|GB||57.144|-2.098|0|199
Taranto|IT||40.464|17.247|1|199
Capiatá|PY||-25.355|-57.445|-3|199
Zango|AO||-9.012|13.384|1|199
Duyun|CN||26.267|107.517|8|199
Naivasha|KE||-0.714|36.433|3|198
Kaiyuan|CN||23.698|103.304|8|198
Rzeszów|PL||50.041|21.999|1|198
Rostock|DE||54.089|12.14|1|198
Parma|IT||44.799|10.326|1|198
Sibu|MY||2.3|111.817|8|198
Arnavutköy|TR||41.184|28.74|3|198
Itami|JP||34.784|135.401|9|198
Mentougou|CN||39.938|116.093|8|198
Bhind|IN||26.567|78.787|5.5|198
Akron|US|OH|41.081|-81.519|-5|198
Talca|CL||-35.423|-71.65|-4|197
Kassel|DE||51.317|9.5|1|197
Ciudad Madero|MX||22.247|-97.837|-6|197
Sawangan|ID||-6.403|106.774|7|197
Gemena|CD||3.257|19.772|1|197
Bhālswa Jahangirpur|IN||28.736|77.167|5.5|197
Lushui|CN||25.823|98.859|8|197
Bīrjand|IR||32.866|59.221|3.5|197
Toruń|PL||53.014|18.598|1|197
Almería|ES||36.838|-2.46|1|197
Jijiang|CN||29.29|106.25|8|197
Ahmadpur East|PK||29.143|71.258|5|197
Huánuco|PE||-9.929|-76.24|-5|197
Higashihiroshima|JP||34.409|132.737|9|197
İzmit|TR||40.765|29.929|3|197
Reims|FR||49.265|4.029|1|197
Hanfeng|CN||31.169|108.403|8|197
Vancouver|US|WA|45.639|-122.661|-8|196
Birmingham|US|AL|33.521|-86.802|-6|196
Laayoune|EH||27.142|-13.188|1|196
Khammam|IN||17.248|80.144|5.5|196
H̱olon|IL||32.01|34.779|2|196
Middelburg|ZA||-25.775|29.465|2|196
Icheon-si|KR||37.279|127.442|9|196
Khirdalan|AZ||40.448|49.755|4|196
Phra Pradaeng|TH||13.659|100.534|7|196
Moundou|TD||8.574|16.077|1|196
Sambhal|IN||28.585|78.57|5.5|196
Bhiwāni|IN||28.793|76.14|5.5|196
Engels|RU||51.484|46.105|4|196
Ciudad Lázaro Cárdenas|MX||17.963|-102.199|-6|196
Mocuba|MZ||-16.837|36.986|2|196
Hetauda|NP||27.428|85.032|5.75|196
Durrës|AL||41.324|19.455|1|196
Suzuka|JP||34.883|136.583|9|196
Hub|PK||25.026|66.885|5|196
La Plata|AR||-34.921|-57.954|-3|195
Janakpur|NP||26.729|85.926|5.75|195
Kamirenjaku|JP||35.694|139.555|9|195
Panvel|IN||18.989|73.11|5.5|195
Peicheng|CN||34.736|116.925|8|195
Maharagama|LK||6.848|79.927|5.5|195
Montgomery|US|AL|32.367|-86.3|-6|195
Liège|BE||50.634|5.567|1|195
Kumagaya|JP||36.135|139.39|9|195
Guri-si|KR||37.599|127.139|9|195
Ambāla|IN||30.361|76.798|5.5|195
Grand Rapids|US|MI|42.963|-85.668|-5|195
Prato|IT||43.88|11.097|1|195
Kumarapalayam|IN||11.445|77.711|5.5|195
Butwāl|NP||27.691|83.453|5.75|195
Dhirkot|PK||34.039|73.577|5|195
Kayes|ML||14.448|-11.444|0|195
Bontang|ID||0.132|117.485|8|195
Kafr ash Shaykh|EG||31.112|30.94|2|195
Tébessa|DZ||35.404|8.124|1|194
Kuala Kubu Baharu|MY||3.564|101.658|8|194
Karuri|KE||-1.176|36.756|3|194
Karuri|KE||-0.7|37.183|3|194
Manéah|GN||9.733|-13.417|0|194
Severodvinsk|RU||64.558|39.83|3|194
Kowloon City Centre|HK||22.33|114.189|8|194
Matuga|KE||-4.168|39.571|3|194
Düzce|TR||40.839|31.164|3|194
Nnewi|NG||6.02|6.917|1|194
Yamaguchi|JP||34.183|131.467|9|194
Alcalá de Henares|ES||40.482|-3.36|1|194
Başakşehir|TR||41.106|28.791|3|194
Ezhou|CN||30.4|114.833|8|194
Zhengding|CN||38.145|114.566|8|194
Būkān|IR||36.521|46.209|3.5|194
Taguatinga|BR||-15.833|-48.055|-3|193
Braga|PT||41.551|-8.423|0|193
Garhi Khairo|PK||28.057|67.979|5|193
Luanshya|ZM||-13.137|28.417|2|193
Padalarang|ID||-6.838|107.473|7|193
Bang Khae|TH||13.693|100.408|7|193
Bago City|PH||10.533|122.833|8|193
Yongchuan|CN||29.354|105.894|8|193
Uji|JP||34.89|135.803|9|193
Machilīpatnam|IN||16.187|81.139|5.5|193
Hepu|CN||21.659|109.2|8|193
Aihui|CN||49.979|127.481|8|193
Hyesan|KP||41.402|128.178|9|193
Bayamo|CU||20.374|-76.643|-5|193
Kielce|PL||50.87|20.628|1|192
Pār Naogaon|BD||24.804|88.949|6|192
Fuding|CN||27.327|120.214|8|192
Nossa Senhora do Socorro|BR||-10.855|-37.126|-3|192
Castanhal|BR||-1.294|-47.926|-3|192
Cidade Tiradentes|BR||-23.585|-46.401|-3|192
Zabrze|PL||50.325|18.786|1|192
Hamilton|NZ||-37.783|175.283|12|192
Bojnūrd|IR||37.475|57.329|3.5|192
Surulere|NG||6.502|3.358|1|192
Humen|CN||22.819|113.673|8|192
Benfica|AO||-8.944|13.164|1|192
Hat Yai|TH||7.008|100.477|7|192
Haicheng|CN||40.852|122.748|8|192
Curug|ID||-6.266|106.556|7|191
Barrancabermeja|CO||7.065|-73.855|-5|191
Zlatoust|RU||55.172|59.655|5|191
Mukono|UG||0.353|32.755|3|191
Angren|UZ||41.017|70.144|5|191
Ciudad del Carmen|MX||18.646|-91.83|-6|191
Nova Friburgo|BR||-22.282|-42.531|-3|191
Khairpur Mir’s|PK||27.529|68.759|5|191
Business Bay|AE||25.185|55.27|4|191
Khujand|TJ||40.283|69.622|5|191
Peoria|US|AZ|33.581|-112.237|-7|191
Ashaiman|GH||5.7|-0.035|0|191
Tanjungbalai|ID||2.967|99.8|7|191
Providence|US|RI|41.824|-71.413|-5|191
Mahesāna|IN||23.599|72.385|5.5|191
Knoxville|US|TN|35.961|-83.921|-5|191
Rangel|AO||-8.826|13.263|1|191
Fuenlabrada|ES||40.284|-3.794|1|190
Hino|JP||35.673|139.4|9|190
Jhelum|PK||32.934|73.731|5|190
Mahbūbnagar|IN||16.744|77.986|5.5|190
Beipiao|CN||41.792|120.779|8|190
Pak Kret|TH||13.912|100.498|7|190
Cẩm Phả|VN||21.01|107.273|7|190
Al Fallūjah|IQ||33.349|43.786|3|190
Jinshanlu|CN||47.85|88.133|6|190
Ise-Ekiti|NG||7.465|5.423|1|190
Kofu|JP||35.667|138.567|9|190
Numazu|JP||35.1|138.867|9|189
Jōetsu|JP||37.148|138.236|9|189
Planaltina|BR||-15.618|-47.649|-3|189
Sunrise Manor|US|NV|36.211|-115.073|-8|189
Sambalpur|IN||21.465|83.976|5.5|189
Syzran|RU||53.158|48.468|4|189
Danshui|TW||25.172|121.443|8|189
Bytom|PL||50.348|18.933|1|189
Mwene-Ditu|CD||-7.009|23.453|2|189
Panalanoy|PH||11.251|125.006|8|189
Santarém|BR||-2.443|-54.708|-3|189
Guixi|CN||30.334|107.345|8|189
Odawara|JP||35.256|139.16|9|189
Camaçari|BR||-12.697|-38.324|-3|189
Labuan Bajo|ID||-8.496|119.888|8|189
Anjō|JP||34.958|137.081|9|189
Boyeros|CU||23.007|-82.402|-5|189
George|ZA||-33.963|22.462|2|189
Tottori-shi|JP||35.5|134.233|9|188
Leganés|ES||40.327|-3.764|1|188
Acarigua|VE||9.555|-69.196|-4|188
Hosa’ina|ET||7.55|37.854|3|188
Sai Mai|TH||13.921|100.646|7|188
Yawnghwe|MM||20.66|96.934|6.5|188
Mabalacat City|PH||15.223|120.571|8|188
Riohacha|CO||11.544|-72.907|-5|188
Santa Bárbara d'Oeste|BR||-22.754|-47.414|-3|188
Laizhou|CN||37.181|119.942|8|188
Rio Grande|BR||-32.035|-52.099|-3|188
Grand Prairie|US|TX|32.746|-96.998|-6|188
Sorsogon|PH||12.974|123.993|8|188
Ait Melloul|MA||30.342|-9.504|1|188
Sutton|GB||51.35|-0.2|0|188
Shreveport|US|LA|32.525|-93.75|-6|188
Choa Chu Kang New Town|SG||1.383|103.75|8|188
Getafe|ES||40.306|-3.733|1|188
Quận Năm|VN||10.756|106.667|7|188
Bhusawal|IN||21.044|75.785|5.5|187
Miraflores|PE||-12.113|-77.033|-5|187
Alvorada|BR||-30.0|-51.076|-3|187
Chilpancingo|MX||17.552|-99.501|-6|187
Cachoeiro de Itapemirim|BR||-20.849|-41.113|-3|187
Donaustadt|AT||48.233|16.46|1|187
Pinar del Río|CU||22.416|-83.697|-5|187
Huixing|CN||29.684|106.615|8|187
Kırıkkale|TR||39.845|33.506|3|187
Batumi|GE||41.641|41.631|4|187
Burlington|CA||43.386|-79.837|-5|187
Pābna|BD||24.006|89.237|6|187
Brownsville|US|TX|25.902|-97.497|-6|187
Changyuan|CN||29.405|105.588|8|187
Cienfuegos|CU||22.147|-80.448|-5|187
Beersheba|IL||31.252|34.791|2|187
El Oued|DZ||33.356|6.863|1|187
Overland Park|US|KS|38.982|-94.671|-6|187
Raebareli|IN||26.231|81.233|5.5|186
Shangri-La|CN||27.825|99.708|8|186
Springs|ZA||-26.25|28.4|2|186
Newport News|US|VA|36.98|-76.43|-5|186
Yangcheng|CN||30.0|106.256|8|186
Mopti|ML||14.484|-4.183|0|186
Khuraybat as Sūq|JO||31.879|35.921|3|186
Zawiya|LY||32.752|12.728|2|186
Zamora de Hidalgo|MX||19.984|-102.286|-6|186
Haridwar|IN||29.948|78.16|5.5|186
Ad-Damazin|SD||11.789|34.359|2|186
Dunhuang|CN||40.167|94.683|8|186
Jing’an|CN||22.211|113.292|8|186
Le Havre|FR||49.493|0.108|1|186
Verhunskyi|UA||48.586|39.372|2|186
Phusro|IN||23.756|86.005|5.5|186
Donostia / San Sebastián|ES||43.313|-1.975|1|185
Poza Rica de Hidalgo|MX||20.533|-97.459|-6|185
Bilbeis|EG||30.42|31.562|2|185
Roxas City|PH||11.585|122.751|8|185
Paris 20 Ménilmontant|FR||48.865|2.398|1|185
Kütahya|TR||39.424|29.983|3|185
Palopo|ID||-2.993|120.197|8|185
Potsdam|DE||52.399|13.066|1|185
Modena|IT||44.648|10.925|1|185
Bolu|TR||40.736|31.606|3|185
Toyokawa|JP||34.817|137.4|9|185
Adoni|IN||15.628|77.275|5.5|185
Izumi|JP||34.483|135.433|9|185
Santa Anita - Los Ficus|PE||-12.05|-76.973|-5|185
Zaoyang|CN||32.127|112.754|8|185
Paltan|BD||23.736|90.414|6|184
Ivory Park|ZA||-25.996|28.197|2|184
Al Qāmishlī|SY||37.052|41.231|3|184
Abakan|RU||53.715|91.426|7|184
Pemalang|ID||-6.892|109.383|7|184
Breda|NL||51.587|4.776|1|184
Langsa|ID||4.468|97.968|7|184
Vĩnh Châu|VN||9.324|105.98|7|184
Baishan|CN||41.939|126.42|8|184
Sūjāngarh|IN||27.7|74.467|5.5|184
Tachikawa|JP||35.709|139.419|9|184
Cergy-Pontoise|FR||49.039|2.078|1|183
Unaizah|SA||26.1|44.0|3|183
Mobile|US|AL|30.694|-88.043|-6|183
St Helens|GB||53.45|-2.733|0|183
Fort Lauderdale|US|FL|26.122|-80.143|-5|183
Lembang|ID||-6.812|107.618|7|183
Paris 18 Buttes-Montmartre|FR||48.892|2.344|1|183
Sants-Montjuïc|ES||41.373|2.155|1|183
Oradea|RO||47.046|21.918|2|183
Saarbrücken|DE||49.233|7.01|1|183
Bunda|TZ||-2.022|33.871|3|183
Skikda|DZ||36.876|6.909|1|183
Tirmiz|UZ||37.224|67.278|5|183
Jaraguá do Sul|BR||-26.486|-49.067|-3|183
Singosari|ID||-7.892|112.666|7|183
Cúa|VE||10.162|-66.882|-4|183
Sirsa|IN||29.535|75.029|5.5|183
Kamensk-Ural’skiy|RU||56.406|61.933|5|182
Cidade Dutra|BR||-23.726|-46.702|-3|182
Reggio Calabria|IT||38.11|15.661|1|182
Dinapur Nizamat|IN||25.638|85.051|5.5|182
Santa Clarita|US|CA|34.392|-118.543|-8|182
Carletonville|ZA||-26.361|27.398|2|182
Dubréka|GN||9.791|-13.523|0|182
Metro|ID||-5.113|105.307|7|182
Banhā|EG||30.46|31.184|2|182
Bahraigh|IN||27.574|81.595|5.5|182
Ash Shaţrah|IQ||31.409|46.173|3|182
Quarto Oggiaro|IT||45.513|9.143|1|182
Tsing Yi Town|HK||22.35|114.1|8|182
Guarapuava|BR||-25.39|-51.465|-3|182
Monywa|MM||22.109|95.136|6.5|182
Dessalines|HT||19.262|-72.516|-5|182
Mwala|KE||-1.353|37.455|3|182
Kāraikkudi|IN||10.066|78.768|5.5|182
Araure|VE||9.581|-69.239|-4|182
Sultan Pur Majra|IN||28.69|77.076|5.5|182
Zhenping|CN||33.035|112.228|8|182
Anda|CN||46.449|125.302|8|181
Paris 13 Gobelins|FR||48.832|2.356|1|181
Petropavlovsk-Kamchatsky|RU||53.064|158.628|12|181
Wādī as Sīr|JO||31.954|35.818|3|181
Fardīs|IR||35.755|50.997|3.5|181
Chattanooga|US|TN|35.046|-85.31|-5|181
Guna|IN||24.647|77.311|5.5|181
Odense|DK||55.396|10.388|1|181
Sacaba|BO||-17.398|-66.038|-4|181
Quetzaltenango|GT||14.845|-91.523|-6|181
Chandannagar|IN||22.862|88.368|5.5|181
Baharampur|IN||24.105|88.252|5.5|181
Ploieşti|RO||44.95|26.017|2|181
Berazategui|AR||-34.765|-58.213|-3|181
Shahuwadi|IN||16.91|73.947|5.5|180
Madanapalle|IN||13.55|78.503|5.5|180
Tangail|BD||24.25|89.917|6|180
Shulin|TW||24.991|121.422|8|180
Edirne|TR||41.677|26.556|3|180
Nepean|CA||45.336|-75.722|-5|180
Pingwu County|CN||32.407|104.527|8|180
Kyaukpyu|MM||19.428|93.551|6.5|180
Yasenevo|RU||55.607|37.52|3|180
Phúc Yên|VN||21.237|105.705|7|180
Shivpuri|IN||25.424|77.662|5.5|180
Yangju|KR||37.833|127.062|9|180
Borshchahivka|UA||50.432|30.39|2|180
Praga Południe|PL||52.244|21.085|1|180
Pirituba|BR||-23.49|-46.732|-3|180
Kasama|ZM||-10.213|31.181|2|180
Surendranagar|IN||22.727|71.649|5.5|180
Alexandra|ZA||-26.105|28.099|2|180
Obuase|GH||6.202|-1.668|0|180
Desnyanskyi|UA||51.506|31.317|2|180
Novozavodskyi|UA||51.489|31.256|2|180
Tsentralnyi|UA||47.098|37.548|2|180
Passo Fundo|BR||-28.263|-52.407|-3|180
Legaspi|PH||13.141|123.741|8|179
Phú Quốc|VN||10.287|104.01|7|179
Podolsk|RU||55.424|37.555|3|179
Purwakarta|ID||-6.557|107.443|7|179
Jizzax|UZ||40.134|67.83|5|179
Ferraz de Vasconcelos|BR||-23.541|-46.369|-3|179
Ila Orangun|NG||8.017|4.904|1|179
Thị Trấn Đại Từ|VN||21.634|105.638|7|179
Neyveli|IN||11.609|79.499|5.5|179
Angra dos Reis|BR||-23.007|-44.318|-3|179
Qianjiang|CN||30.421|112.892|8|179
Hamm|DE||51.68|7.821|1|179
Si Racha|TH||13.173|100.932|7|179
Tiaret|DZ||35.371|1.317|1|179
La Rioja|AR||-29.413|-66.856|-3|179
Silchar|IN||24.827|92.798|5.5|179
Amadora|PT||38.754|-9.231|0|179
Cuautitlán|MX||19.671|-99.18|-6|179
Ipswich|GB||52.059|1.155|0|179
Njeru|UG||0.442|33.179|3|179
Toliara|MG||-23.35|43.667|3|179
Paris 19 Buttes-Chaumont|FR||48.882|2.382|1|179
Saki|NG||8.668|3.394|1|179
Chlef|DZ||36.165|1.335|1|179
Fontanar|CU||23.024|-82.408|-5|179
Seogwipo|KR||33.253|126.562|9|179
Concepcion|PH||15.325|120.657|8|179
East Flatbush|US|NY|40.654|-73.93|-5|178
Spring Valley|US|NV|36.108|-115.245|-8|178
Livingstone|ZM||-17.842|25.854|2|178
Potchefstroom|ZA||-26.717|27.1|2|178
Santa Rosa|US|CA|38.44|-122.714|-8|178
Ciudad Camilo Cienfuegos|CU||23.161|-82.328|-5|178
Paris 13e Arrondissement|FR||48.826|2.36|1|178
Sambizanga|AO||-8.789|13.275|1|178
Proddatūr|IN||14.75|78.548|5.5|178
Sittwe|MM||20.146|92.898|6.5|178
Dundo|AO||-7.366|20.816|1|178
Basel|CH||47.558|7.573|1|178
Meiktila|MM||20.878|95.858|6.5|177
Gulu|UG||2.775|32.299|3|177
Nijmegen|NL||51.843|5.853|1|177
Idkū|EG||31.307|30.298|2|177
Uppsala|SE||59.859|17.639|1|177
Hugli|IN||22.909|88.397|5.5|177
Hashtsāl|IN||28.634|77.058|5.5|177
Bragança Paulista|BR||-22.953|-46.544|-3|177
Teresópolis|BR||-22.417|-42.978|-3|177
San Luis Río Colorado|MX||32.456|-114.77|-7|177
Santa Ana|SV||13.988|-89.557|-6|177
Eugene|US|OR|44.052|-123.087|-8|177
Nador|MA||35.168|-2.934|1|177
Al Muharraq|BH||26.257|50.612|3|177
Bielsko-Biala|PL||49.822|19.047|1|177
Marsá Maţrūḩ|EG||31.353|27.237|2|176
Almere Stad|NL||52.37|5.214|1|176
Burgos|ES||42.341|-3.702|1|176
Gijang|KR||35.244|129.214|9|176
Lander|VE||10.183|-66.7|-4|176
Saint-Étienne|FR||45.434|4.39|1|176
Amroha|IN||28.903|78.47|5.5|176
Narashino|JP||35.682|140.042|9|176
Béjaïa|DZ||36.756|5.084|1|176
Zhenzhou|CN||32.28|119.17|8|176
Tempe|US|AZ|33.415|-111.909|-7|176
Xindi|CN||29.817|113.467|8|176
Oceanside|US|CA|33.196|-117.379|-8|176
Bella Vista|DO||18.455|-69.945|-4|176
Fengcheng|CN||29.826|107.06|8|176
Salem|US|OR|44.943|-123.035|-8|176
Wigan|GB||53.543|-2.637|0|175
Garden Grove|US|CA|33.774|-117.941|-8|175
Karaman|TR||37.181|33.215|3|175
Oshawa|CA||43.9|-78.85|-5|175
Siverek|TR||37.755|39.317|3|175
Palhoça|BR||-27.645|-48.668|-3|175
Rancho Cucamonga|US|CA|34.106|-117.593|-8|175
Cape Coral|US|FL|26.563|-81.95|-5|175
Tân Châu|VN||10.798|105.239|7|175
Teluknaga|ID||-6.099|106.638|7|175
Jiutai|CN||44.151|125.83|8|175
Chhindwāra|IN||22.057|78.94|5.5|175
Khānaqīn|IQ||34.348|45.391|3|175
Naga|PH||13.619|123.181|8|175
Tomakomai|JP||42.637|141.603|9|175
Tambaram|IN||12.925|80.127|5.5|175
San Miguel de Allende|MX||20.915|-100.744|-6|175
Cianjur|ID||-6.822|107.139|7|175
Pamulang|ID||-6.343|106.738|7|175
Hitachi|JP||36.6|140.65|9|175
Timon|BR||-5.094|-42.837|-3|174
Bhetia|IN||22.793|86.141|5.5|174
Pathānkot|IN||32.275|75.653|5.5|174
Tando Adam|PK||25.768|68.662|5|174
Badlapur|IN||19.155|73.266|5.5|174
Cikupa|ID||-6.236|106.508|7|174
Puerto Cabello|VE||10.473|-68.013|-4|174
Latkrabang|TH||13.728|100.746|7|174
Sakura|JP||35.717|140.233|9|174
Ube|JP||33.943|131.251|9|174
Daule|EC||-1.86|-79.977|-5|174
Bayjī|IQ||34.929|43.489|3|174
Cuddalore|IN||11.756|79.767|5.5|174
Santander|ES||43.466|-3.805|1|174
Tlemcen|DZ||34.878|-1.315|1|174
Shimla|IN||31.104|77.167|5.5|174
Shāhīn Shahr|IR||32.858|51.553|3.5|173
Croydon|GB||51.383|-0.1|0|173
Myeik|MM||12.44|98.6|6.5|173
East New York|US|NY|40.667|-73.882|-5|173
Khān Yūnis|PS||31.34|34.306|2|173
Dharān|NP||26.814|87.28|5.75|173
Mülheim|DE||51.432|6.88|1|173
Albacete|ES||38.994|-1.856|1|173
Bata|GQ||1.864|9.766|1|173
Kamakura|JP||35.311|139.547|9|173
Chicoloapan|MX||19.417|-98.902|-6|173
Gadag-Betageri|IN||15.417|75.617|5.5|173
Licheng|CN||23.295|113.825|8|173
Izumo|JP||35.367|132.767|9|173
Gadag|IN||15.43|75.63|5.5|173
Ongata Rongai|KE||-1.395|36.764|3|173
Lang'ata|KE||-1.367|36.733|3|173
Tunja|CO||5.545|-73.358|-5|173
Quillacollo|BO||-17.392|-66.278|-4|172
Alcorcón|ES||40.346|-3.825|1|172
Gisenyi|RW||-1.703|29.256|2|172
Isparta|TR||37.764|30.552|3|172
Warrington|GB||53.393|-2.58|0|172
Klaipėda|LT||55.707|21.139|2|172
Walsall|GB||52.585|-1.984|0|172
Herne|DE||51.539|7.226|1|172
Lyublino|RU||55.677|37.76|3|172
Mansfield|GB||53.133|-1.2|0|172
Reggio nell'Emilia|IT||44.698|10.631|1|172
Castelló de la Plana|ES||39.986|-0.049|1|172
Kēng Tung|MM||21.631|99.927|6.5|172
Sioux Falls|US|SD|43.544|-96.728|-6|172
Prizren|XK||42.214|20.74|1|171
Dongling|CN||41.814|123.576|8|171
Ungaran|ID||-7.14|110.405|7|171
Urayasu|JP||35.659|139.901|9|171
Long Khánh|VN||10.927|107.248|7|171
Dagupan|PH||16.043|120.333|8|171
Ontario|US|CA|34.063|-117.651|-8|171
Watthana|TH||13.73|100.585|7|171
Verāval|IN||20.908|70.368|5.5|171
Navsari|IN||20.942|72.925|5.5|171
Imabari|JP||34.07|133.0|9|171
Mansa|ZM||-11.2|28.894|2|171
Fort Collins|US|CO|40.585|-105.084|-7|171
Bảo Lộc|VN||11.548|107.808|7|171
Kulim|MY||5.365|100.562|8|171
Oshodi|NG||6.555|3.344|1|171
Ramat Gan|IL||32.082|34.811|2|171
Bahadurgarh|IN||28.693|76.936|5.5|171
Haldia|IN||22.06|88.11|5.5|171
Temirtau|KZ||50.052|72.955|5|171
East Helsinki|FI||60.21|25.083|2|171
Ibirité|BR||-20.022|-44.059|-3|171
Carolina|PR||18.381|-65.957|-4|170
Rāiganj|IN||25.613|88.124|5.5|170
Malāyer|IR||34.302|48.822|3.5|170
Springfield|US|MO|37.215|-93.298|-6|170
Sunderland|GB||54.905|-1.382|0|170
Takaoka|JP||36.75|137.017|9|170
Baranovichi|BY||53.133|26.008|3|170
Malda|IN||25.004|88.146|5.5|170
Guadalupe|MX||22.747|-102.519|-6|170
Araçatuba|BR||-21.209|-50.433|-3|170
Nishio|JP||34.867|137.05|9|170
San Luis|AR||-33.291|-66.325|-3|170
Ouargla|DZ||31.949|5.325|1|170
Olsztyn|PL||53.784|20.493|1|170
Kipushi|CD||-11.761|27.251|2|170
Yuen Long Kau Hui|HK||22.448|114.032|8|170
Laiyang|CN||36.976|120.714|8|170
Jaunpur|IN||25.754|82.687|5.5|170
Khlong Sam Wa|TH||13.871|100.737|7|169
Harburg|DE||53.461|9.984|1|169
Chūō|JP||35.67|139.775|9|169
Mufulira|ZM||-12.55|28.241|2|169
Deoli|IN||28.503|77.231|5.5|169
Jaffna|LK||9.668|80.007|5.5|169
Arad|RO||46.183|21.317|2|169
Chetumal|MX||18.52|-88.304|-5|169
Bharūch|IN||21.695|72.981|5.5|169
Gurúè|MZ||-15.467|36.978|2|169
San Miguel|AR||-34.543|-58.712|-3|169
Hirosaki|JP||40.593|140.472|9|169
Pilsen|CZ||49.747|13.378|1|169
Chalco|MX||19.262|-98.898|-6|169
Toulon|FR||43.124|5.928|1|169
Vila Andrade|BR||-23.626|-46.728|-3|169
Hoshiārpur|IN||31.537|75.913|5.5|169
Poços de Caldas|BR||-21.788|-46.561|-3|169
Calabozo|VE||8.924|-67.429|-4|169
Jabālyā|PS||31.527|34.483|2|169
Cuauhtémoc|MX||28.406|-106.867|-6|168
Araraquara|BR||-21.794|-48.176|-3|168
Yopal|CO||5.336|-72.394|-5|168
Ituzaingó|AR||-27.585|-56.687|-3|168
Piranshahr|IR||36.701|45.141|3.5|168
Mahābād|IR||36.763|45.722|3.5|168
Florencia|CO||1.615|-75.604|-5|168
Porto Seguro|BR||-16.45|-39.065|-3|168
Tây Hồ|VN||21.069|105.811|7|168
Moratuwa|LK||6.773|79.882|5.5|168
Angers|FR||47.472|-0.552|1|168
Ilford|GB||51.558|0.073|0|168
Hasilpur|PK||29.692|72.546|5|168
Rio das Ostras|BR||-22.527|-41.945|-3|168
Horta-Guinardó|ES||41.418|2.168|1|168
Pátra|GR||38.246|21.735|2|168
Rutchenkivskyi|UA||47.976|37.697|2|168
Đồng Xoài|VN||11.535|106.883|7|168
Jamālpur|BD||24.92|89.948|6|168
Kushiro|JP||42.975|144.375|9|168
Berezniki|RU||59.409|56.82|5|168
Awka|NG||6.213|7.072|1|168
Volgodonsk|RU||47.511|42.153|3|168
Hollywood|US|CA|34.098|-118.327|-8|168
Oyama|JP||36.3|139.8|9|168
Ijero-Ekiti|NG||7.815|5.067|1|168
Jīnd|IN||29.316|76.315|5.5|168
Miass|RU||55.046|60.108|5|168
Fortechnyi|UA||48.499|32.254|2|167
Tuguegarao|PH||17.616|121.723|8|167
Carúpano|VE||10.665|-63.254|-4|167
Kumbakonam|IN||10.962|79.391|5.5|167
Plumbon|ID||-6.705|108.473|7|167
Darmstadt|DE||49.872|8.65|1|167
Mary|TM||37.594|61.83|5|167
Novocherkassk|RU||47.422|40.094|3|167
Elk Grove|US|CA|38.409|-121.372|-8|167
Mohali|IN||30.68|76.722|5.5|167
Linhares|BR||-19.391|-40.072|-3|167
Sampit|ID||-2.531|112.95|7|167
Clarksville|US|TN|36.53|-87.359|-6|167
Wan Chai|HK||22.281|114.173|8|167
Linköping|SE||58.411|15.622|1|167
Iwata|JP||34.7|137.85|9|167
Kamalia|PK||30.727|72.646|5|167
Pembroke Pines|US|FL|26.003|-80.224|-5|167
Maicao|CO||11.378|-72.24|-5|167
Obihiro|JP||42.917|143.204|9|167
Fatehpur|IN||25.928|80.813|5.5|166
Osnabrück|DE||52.273|8.05|1|166
Calama|CL||-22.457|-68.924|-4|166
Nou Barris|ES||41.442|2.177|1|166
Nepalgunj|NP||28.05|81.617|5.75|166
Comitán|MX||16.24|-92.137|-6|166
Ocumare del Tuy|VE||10.118|-66.775|-4|166
Niiza|JP||35.821|139.558|9|166
Greater Sudbury|CA||46.49|-80.99|-5|166
Ulanhot|CN||46.083|122.083|8|166
Khobar|SA||26.279|50.208|3|166
Songcheng|CN||26.882|120.001|8|166
Deer Valley|US|AZ|33.684|-112.135|-7|166
São Caetano do Sul|BR||-23.623|-46.551|-3|166
Bang Khun Thian|TH||13.663|100.434|7|165
Murfreesboro|US|TN|35.846|-86.39|-6|165
Pindamonhangaba|BR||-22.924|-45.462|-3|165
Bushehr|IR||28.969|50.837|3.5|165
Dar Bouazza|MA||33.515|-7.817|1|165
Tonk|IN||26.166|75.788|5.5|165
Saqqez|IR||36.25|46.273|3.5|165
Béchar|DZ||31.617|-2.217|1|165
Tam Kỳ|VN||15.574|108.474|7|165
Gölbaşı|TR||39.79|32.809|3|165
Francisco Morato|BR||-23.282|-46.745|-3|165
Bima|ID||-8.46|118.727|8|165
Mu-se|MM||23.997|97.901|6.5|165
Udupi|IN||13.335|74.746|5.5|165
Shahrud|IR||36.418|54.976|3.5|165
Banjaran|ID||-7.045|107.588|7|165
Thenali|IN||16.243|80.64|5.5|165
Mthatha|ZA||-31.589|28.784|2|165
Hengshan|CN||45.208|130.898|8|165
Slough|GB||51.509|-0.595|0|165
Bocoio|AO||-12.47|14.137|1|165
Lages|BR||-27.816|-50.326|-3|165
Neukölln|DE||52.477|13.431|1|165
Port Saint Lucie|US|FL|27.294|-80.35|-5|165
Sītāpur|IN||27.562|80.683|5.5|164
Alandur|IN||13.002|80.206|5.5|164
Zenica|BA||44.202|17.904|1|164
Lajeado|BR||-23.534|-46.409|-3|164
Solingen|DE||51.173|7.085|1|164
Ðông Hà|VN||16.816|107.1|7|164
Corona|US|CA|33.875|-117.566|-8|164
Ḩawallī|KW||29.333|48.029|3|164
Musoma|TZ||-1.5|33.8|3|164
Inisa|NG||7.849|4.33|1|164
Nazran|RU||43.226|44.773|3|164
Barra Mansa|BR||-22.544|-44.171|-3|164
Ilagan|PH||17.149|121.889|8|164
Port-Gentil|GA||-0.719|8.782|1|164
Bhadrāvati|IN||13.848|75.705|5.5|164
Hadano|JP||35.371|139.224|9|164
Piraeus|GR||37.942|23.646|2|164
Vapi|IN||20.372|72.905|5.5|164
Bournemouth|GB||50.72|-1.879|0|164
Pedreira|BR||-23.707|-46.65|-3|164
Sidon|LB||33.558|35.371|2|164
‘Ibrī|OM||23.226|56.516|4|163
Jomvu|KE||-3.986|39.608|3|163
Garissa|KE||-0.453|39.646|3|163
Moga|IN||30.814|75.169|5.5|163
Peterborough|GB||52.574|-0.248|0|163
Piedecuesta|CO||6.988|-73.05|-5|163
Tongzhou|CN||39.904|116.662|8|163
Ludwigshafen am Rhein|DE||49.481|8.446|1|163
Lat Krabang|TH||13.722|100.785|7|163
Şalālah|OM||17.015|54.092|4|163
Büyükçekmece|TR||41.021|28.585|3|163
Rāj-Nāndgaon|IN||21.097|81.029|5.5|163
Aydın|TR||37.845|27.84|3|163
Envigado|CO||6.176|-75.592|-5|163
Al-Junaynah|SD||13.453|22.447|2|163
Anbu|CN||23.449|116.681|8|163
McKinney|US|TX|33.198|-96.615|-6|163
Mostaganem|DZ||35.931|0.089|1|163
Chirchiq|UZ||41.469|69.582|5|163
Bandar-e Māhshahr|IR||30.557|49.189|3.5|163
Floridsdorf|AT||48.25|16.4|1|163
Leverkusen|DE||51.03|6.984|1|163
Pandi|PH||14.865|120.957|8|163
Capas|PH||15.331|120.59|8|163
Ning’er|CN||23.041|101.037|8|163
Haarlem|NL||52.381|4.637|1|163
Arnhem|NL||51.98|5.911|1|162
Nkongsamba|CM||4.955|9.94|1|162
El Vigía|VE||8.614|-71.657|-4|162
Robertsonpet|IN||12.956|78.275|5.5|162
Dourados|BR||-22.221|-54.806|-4|162
Kitale|KE||1.016|35.006|3|162
Suleja|NG||9.181|7.179|1|162
Taza|MA||34.21|-4.01|1|162
Oxford|GB||51.752|-1.256|0|162
Al Maţarīyah|EG||31.183|32.031|2|162
Criciúma|BR||-28.677|-49.37|-3|162
Kunduz|AF||36.729|68.857|4.5|162
Fengcheng|CN||34.704|116.587|8|162
Trảng Bàng|VN||11.03|106.358|7|162
Unnāo|IN||26.547|80.488|5.5|162
Hortaleza|ES||40.474|-3.641|1|162
N'dalatando|AO||-9.298|14.912|1|162
Budaun|IN||28.038|79.127|5.5|162
Ōgaki|JP||35.35|136.617|9|162
Newport|GB||51.588|-2.998|0|162
Coquimbo|CL||-29.953|-71.339|-4|161
Baubau|ID||-5.463|122.602|8|161
Đưc Trọng|VN||11.736|108.373|7|161
Blitar|ID||-8.098|112.168|7|161
KwaDukuza|ZA||-29.328|31.29|2|161
Miyakonojō|JP||31.733|131.067|9|161
Madhyamgram|IN||22.689|88.446|5.5|161
Lancaster|US|CA|34.698|-118.137|-8|161
Rubtsovsk|RU||51.515|81.206|7|161
Tacheng|CN||46.745|82.958|6|161
Kindia|GN||10.057|-12.866|0|161
Tauranga|NZ||-37.686|176.167|12|161
Kalemie|CD||-5.947|29.195|2|161
Chatuchak|TH||13.829|100.559|7|161
San Juan de los Morros|VE||9.912|-67.354|-4|161
Sayama|JP||35.853|139.412|9|161
Sullana|PE||-4.904|-80.685|-5|161
's-Hertogenbosch|NL||51.699|5.304|1|161
Szeged|HU||46.253|20.148|1|161
Malakal|SS||9.533|31.66|2|161
Chittoor|IN||13.211|79.096|5.5|161
Salamanca|MX||20.57|-101.198|-6|161
Ban Khlong Prawet|TH||13.719|100.681|7|161
La Gi|VN||10.66|107.772|7|161
Anderlecht|BE||50.836|4.315|1|161
Mytishchi|RU||55.911|37.73|3|161
Delegación Cuajimalpa de Morelos|MX||19.369|-99.291|-6|160
Hebron|PS||31.529|35.094|2|160
Mejicanos|SV||13.724|-89.188|-6|160
Trà Vinh|VN||9.947|106.342|7|160
Parepare|ID||-4.013|119.626|8|160
Jāmuria|IN||23.705|87.079|5.5|160
Koudougou|BF||12.252|-2.367|0|160
Chapecó|BR||-27.096|-52.618|-3|160
Nyzhnodniprovsk|UA||48.475|35.117|2|160
Taunggyi|MM||20.789|97.038|6.5|160
Dhamār|YE||14.543|44.405|3|160
Dubai Investments Park|AE||25.008|55.157|4|160
Ash Sharqāt|IQ||35.517|43.228|3|160
Dijon|FR||47.313|5.014|1|160
Salavat|RU||53.383|55.911|5|160
Ede|NG||7.736|4.435|1|160
Sukrah|TN||36.877|10.247|1|160
Manzanillo|MX||19.117|-104.342|-6|160
Jalapa|GT||14.635|-89.991|-6|160
Paech’ŏn-ŭp|KP||37.993|126.301|9|160
Cary|US|NC|35.792|-78.781|-5|160
Barreiras|BR||-12.153|-44.99|-3|160
Skudai|MY||1.537|103.658|8|160
Tahoua|NE||14.889|5.269|1|159
Alexandria|US|VA|38.805|-77.047|-5|159
Tuxtepec|MX||18.088|-96.125|-6|159
Puthia|BD||24.365|88.834|6|159
Newton|CA||49.133|-122.85|-8|159
Paris 16 Passy|FR||48.864|2.277|1|159
Zhicheng|CN||30.296|111.505|8|159
Ang Mo Kio New Town|SG||1.38|103.84|8|159
Limuru|KE||-1.114|36.642|3|159
San Miguel del Padrón|CU||23.095|-82.327|-5|159
Tarija|BO||-21.535|-64.73|-4|159
Patos de Minas|BR||-18.579|-46.518|-3|159
Oldenburg|DE||53.14|8.215|1|159
Paris 17 Batignolles-Monceau|FR||48.883|2.322|1|159
Matsusaka|JP||34.579|136.537|9|159
Catamarca|AR||-28.47|-65.785|-3|159
Tochigi|JP||36.383|139.733|9|159
Khoroshëvo-Mnevniki|RU||55.784|37.471|3|159
Bibirevo|RU||55.883|37.6|3|159
Bordj Bou Arreridj|DZ||36.074|4.761|1|159
Dīla|ET||6.417|38.317|3|159
Jaigaon|IN||26.848|89.376|5.5|159
Batāla|IN||31.809|75.203|5.5|159
Grenoble|FR||45.179|5.715|1|159
Itapecerica da Serra|BR||-23.717|-46.849|-3|159
Sāmarrā’|IQ||34.196|43.886|3|159
Tempe Junction|US|AZ|33.414|-111.943|-7|158
Palmdale|US|CA|34.579|-118.116|-8|158
George Town|MY||5.411|100.335|8|158
El Achir|DZ||36.064|4.627|1|158
Hayward|US|CA|37.669|-122.081|-8|158
Orai|IN||25.99|79.453|5.5|158
Thốt Nốt|VN||10.272|105.534|7|158
Gweru|ZW||-19.45|29.817|2|158
Abaetetuba|BR||-1.718|-48.883|-3|158
Centro Habana|CU||23.135|-82.369|-5|158
Panguíla|AO||-8.693|13.449|1|158
Bukit Batok New Town|SG||1.359|103.764|8|158
Chom Thong|TH||13.677|100.484|7|158
Gol’yanovo|RU||55.823|37.813|3|158
Sunggal|ID||3.576|98.615|7|158
Admiralteisky|RU||59.923|30.3|3|158
Itapetininga|BR||-23.592|-48.053|-3|158
Diourbel|SN||14.648|-16.244|0|158
Ueda|JP||36.403|138.282|9|157
Aberdeen|HK||22.248|114.153|8|157
Avtozavodskyi|UA||49.098|33.432|2|157
Salinas|US|CA|36.678|-121.656|-8|157
San Blas-Canillejas|ES||40.439|-3.615|1|157
Cuautla|MX||18.811|-98.935|-6|157
Salzburg|AT||47.799|13.044|1|157
Perbaungan|ID||3.568|98.956|7|157
Nong Chok|TH||13.856|100.862|7|157
Ussuriysk|RU||43.805|131.957|10|157
Arif Wala|PK||26.325|66.296|5|157
Nanpiao|CN||41.098|120.748|8|157
Livorno|IT||43.544|10.326|1|157
Río Cuarto|AR||-33.13|-64.353|-3|157
Harar|ET||9.314|42.118|3|157
Tiraspol|MD||46.843|29.628|2|157
Caxias|BR||-4.859|-43.356|-3|157
Enfield Town|GB||51.651|-0.085|0|157
Westonaria|ZA||-26.319|27.649|2|157
Lizhi|CN||29.703|107.395|8|157
Hitachi-Naka|JP||36.397|140.535|9|157
Saharsa|IN||25.875|86.596|5.5|157
Qalyub|EG||30.179|31.206|2|156
Escuintla|GT||14.301|-90.788|-6|156
Marbella|ES||36.515|-4.886|1|156
Ereğli|TR||37.513|34.047|3|156
Batu Pahat|MY||1.855|102.933|8|156
Sitiawan|MY||4.217|100.7|8|156
Mariveles|PH||14.434|120.486|8|156
San Pablo de las Salinas|MX||19.667|-99.095|-6|156
Lampang|TH||18.292|99.493|7|156
York|GB||53.958|-1.083|0|156
Bạc Liêu|VN||9.294|105.728|7|156
Juja|KE||-1.101|37.013|3|156
Nek’emtē|ET||9.083|36.55|3|156
Fès al Bali|MA||34.07|-4.955|1|156
Örebro|SE||59.274|15.207|1|156
Al Miqdādīyah|IQ||33.979|44.937|3|156
Katsuta|JP||36.383|140.533|9|156
Malabo|GQ||3.756|8.782|1|156
Vidisha|IN||23.526|77.811|5.5|156
Tuy Hòa|VN||13.095|109.321|7|156
Yizhou|CN||24.5|108.667|8|156
Xinqiao|CN||31.065|121.308|8|156
Sunnyvale|US|CA|37.369|-122.036|-8|156
Tema|GH||5.67|-0.017|0|156
Camaragibe|BR||-8.022|-34.981|-3|156
Yichun|CN||47.721|128.875|8|156
Đức Phổ|VN||14.814|108.959|7|156
San Martin Texmelucan de Labastida|MX||19.284|-98.439|-6|156
Itajaí|BR||-26.908|-48.662|-3|156
Ar Ramthā|JO||32.559|36.008|3|156
Hanumāngarh|IN||29.582|74.329|5.5|156
São Mateus|BR||-23.606|-46.479|-3|156
Zemun|RS||44.846|20.401|1|156
Telford|GB||52.677|-2.449|0|156
Kisi|NG||9.083|3.852|1|156
Ilhéus|BR||-14.799|-39.032|-3|155
Villa Canales|GT||14.483|-90.534|-6|155
Guyong|PH||14.836|120.978|8|155
Settat|MA||33.001|-7.617|1|155
Jampur|PK||29.642|70.595|5|155
Port Louis|MU||-20.162|57.499|4|155
Kawanishi|JP||34.817|135.417|9|155
Thānesar|IN||29.973|76.832|5.5|155
Al Ḩawāmidīyah|EG||29.9|31.25|2|155
Hassan|IN||13.007|76.096|5.5|155
Lianghu|CN||29.992|120.898|8|155
Tetuán de las Victorias|ES||40.46|-3.697|1|155
Kishangarh|IN||26.59|74.854|5.5|155
Birendranagar|NP||28.597|81.617|5.75|155
Dalūpura|IN||28.606|77.319|5.5|155
Guangshui|CN||31.62|113.998|8|155
Saint-Denis|RE||-20.882|55.45|4|155
Brăila|RO||45.272|27.974|2|155
Lyubertsy|RU||55.677|37.893|3|155
Bumba|CD||2.188|22.468|1|155
Rudrapur|IN||28.98|79.4|5.5|155
La Serena|CL||-29.906|-71.25|-4|155
Miskolc|HU||48.103|20.778|1|155
Abū Kabīr|EG||30.725|31.671|2|154
Fu’an|CN||27.091|119.644|8|154
Kitengela|KE||-1.476|36.961|3|154
Frisco|US|TX|33.151|-96.824|-6|154
Zhaodong|CN||46.052|125.955|8|154
Wujiaqu|CN||44.163|87.522|6|154
Shomolu|NG||6.539|3.374|1|154
Janzūr|LY||32.819|13.017|2|154
Xai-Xai|MZ||-25.052|33.644|2|154
Springfield|US|MA|42.101|-72.59|-5|154
Nalgonda|IN||17.054|79.267|5.5|154
Katabi|UG||0.084|32.47|3|154
Gwangyang|KR||34.941|127.696|9|154
Kovrov|RU||56.358|41.319|3|154
Viranşehir|TR||37.223|39.755|3|154
Noda|JP||35.949|139.868|9|154
Santana de Parnaíba|BR||-23.444|-46.918|-3|154
San Cristóbal|DO||18.417|-70.107|-4|154
East Chattanooga|US|TN|35.065|-85.249|-5|154
Limassol|CY||34.684|33.038|2|154
Kariya|JP||34.983|136.983|9|154
Pasadena|US|TX|29.691|-95.209|-6|154
Mīt Ghamr|EG||30.715|31.259|2|154
Sanshui|CN||23.155|112.892|8|154
Jackson|US|MS|32.299|-90.185|-6|154
Parelheiros|BR||-23.828|-46.727|-3|154
Mogi Guaçu|BR||-22.368|-46.946|-3|154
Enschede|NL||52.218|6.896|1|154
Boshan|CN||36.483|117.833|8|154
Hazāribāgh|IN||23.992|85.362|5.5|154
Yangchun|CN||22.167|111.783|8|154
Souk Ahras|DZ||36.286|7.951|1|153
Musanze|RW||-1.5|29.635|2|153
Medinīpur|IN||22.421|87.323|5.5|153
Andong|KR||36.566|128.723|9|153
Bālurghāt|IN||25.221|88.777|5.5|153
Pomona|US|CA|34.055|-117.752|-8|153
Valle de La Pascua|VE||9.216|-66.007|-4|153
Kreuzberg|DE||52.5|13.403|1|153
Chincha Alta|PE||-13.41|-76.132|-5|153
Cairns|AU||-16.924|145.766|10|153
Fyzābād|IN||26.775|82.15|5.5|153
Thị Trấn Thuận Châu|VN||21.438|103.69|7|153
Dinapore|IN||25.637|85.048|5.5|153
Dingzhou|CN||38.515|114.987|8|153
Kansas City|US|KS|39.114|-94.627|-6|153
As Samawah|IQ||31.332|45.294|3|153
Porbandar|IN||21.642|69.609|5.5|153
Sinp’o|KP||40.04|128.194|9|153
Pengpu|CN||31.285|121.437|8|153
Wazirabad|PK||32.443|74.12|5|153
Washington Heights|US|NY|40.85|-73.935|-5|153
Lakewood|US|CO|39.705|-105.081|-7|153
Baqubah|IQ||33.754|44.605|3|153
Sumayl|IQ||36.858|42.848|3|153
Simele|IQ||36.858|42.85|3|153
Neuss|DE||51.198|6.685|1|152
Chenghua|CN||23.461|116.77|8|152
Songnim-ni|KP||38.763|125.641|9|152
Bānda|IN||25.478|80.335|5.5|152
Pouso Alegre|BR||-22.23|-45.936|-3|152
Cần Giuộc|VN||10.609|106.671|7|152
Balvanera|AR||-34.61|-58.398|-3|152
Longfeng|CN||46.532|125.104|8|152
Beining|CN||41.596|121.793|8|152
Strogino|RU||55.818|37.412|3|152
Gonbad-e Kāvūs|IR||37.25|55.167|3.5|152
Etwatwa|ZA||-26.125|28.455|2|152
Higashimurayama|JP||35.755|139.469|9|152
Hindupur|IN||13.828|77.491|5.5|152
Stavanger|NO||58.97|5.733|1|152
Araucária|BR||-25.593|-49.41|-3|152
Bintulu|MY||3.167|113.033|8|152
Poole|GB||50.714|-1.985|0|152
Akhmīm|EG||26.562|31.746|2|151
Kohat|PK||33.582|71.449|5|151
Regensburg|DE||49.015|12.102|1|151
Layyah|PK||30.961|70.939|5|151
Girga|EG||26.337|31.893|2|151
Koforidua|GH||6.094|-0.259|0|151
Bukit Merah Estate|SG||1.284|103.823|8|151
Logroño|ES||42.466|-2.451|1|151
Beāwar|IN||26.101|74.32|5.5|151
Sykhiv|UA||49.794|24.063|2|151
Shujaabad|PK||29.881|71.293|5|151
Garanhuns|BR||-8.882|-36.502|-3|151
Escondido|US|CA|33.119|-117.086|-8|151
Ṣuwayliḥ|JO||32.022|35.844|3|151
Erzincan|TR||39.739|39.49|3|151
Kırşehir|TR||39.146|34.164|3|151
Zarichnyi|UA||50.904|34.809|2|151
La Laguna|ES||28.485|-16.32|0|151
Kokshetau|KZ||53.284|69.394|5|151
Eminabad|PK||32.042|74.26|5|151
Anantnag|IN||33.731|75.154|5.5|151
Kukichūō|JP||36.067|139.675|9|151
Badajoz|ES||38.878|-6.971|1|151
Serilingampalle|IN||17.493|78.302|5.5|151
Malatia-Sebastia|AM||40.174|44.446|4|150
Talcahuano|CL||-36.725|-73.117|-4|150
Chillán|CL||-36.607|-72.103|-4|150
Jaranwala|PK||31.333|73.419|5|150
Kỳ Anh|VN||18.062|106.298|7|150
Nong Khaem|TH||13.706|100.349|7|150
Piedras Negras|MX||28.7|-100.524|-6|150
Kızıltepe|TR||37.188|40.577|3|150
Astoria|US|NY|40.772|-73.93|-5|150
Musashino|JP||35.706|139.559|9|150
Balashikha|RU||55.795|37.948|3|150
Raigarh|IN||21.898|83.397|5.5|150
Gloucester|CA||45.35|-75.633|-5|150
Vryheid|ZA||-27.77|30.792|2|150
Malkajgiri|IN||17.448|78.526|5.5|150
Gimcheon|KR||36.122|128.12|9|150
Bercham|MY||4.641|101.139|8|150
Setia Alam|MY||3.102|101.456|8|150
Bandar Tasik Puteri|MY||3.285|101.474|8|150
Tordher|PK||33.99|72.286|5|150
Zhulebino|RU||55.7|37.85|3|150
Dili|TL||-8.559|125.574|9|150
Shāntipur|IN||23.247|88.433|5.5|150
Chishtian|PK||29.797|72.858|5|150
Playa del Carmen|MX||20.627|-87.08|-5|150
Santa Rita|BR||-7.114|-34.978|-3|150
Split|HR||43.509|16.439|1|150
Ursynów|PL||52.151|21.05|1|150
Hollywood|US|FL|26.011|-80.149|-5|150
Madrid Centro|ES||40.418|-3.703|1|150
Iguatemi|BR||-23.613|-46.427|-3|150
Harunabad|PK||29.612|73.138|5|150
Shūnan|JP||34.081|131.826|9|150
Agadez|NE||16.973|7.991|1|150
Burnley|GB||53.8|-2.233|0|149
Reẖovot|IL||31.894|34.812|2|149
Watampone|ID||-4.539|120.328|8|149
Sabha|LY||27.038|14.428|2|149
Disūq|EG||31.133|30.648|2|149
Cagliari|IT||39.231|9.119|1|149
Borough Park|US|NY|40.634|-73.997|-5|149
Harrow|GB||51.578|-0.332|0|149
Berrechid|MA||33.266|-7.588|1|149
Queimados|BR||-22.716|-43.555|-3|149
Tambacounda|SN||13.771|-13.667|0|149
Huddersfield|GB||53.649|-1.784|0|149
Ārabī|ET||9.963|42.493|3|149
Kerch|UA||45.357|36.475|3|149
Saguenay|CA||48.417|-71.066|-5|149
Prenzlauer Berg|DE||52.539|13.424|1|149
Fazenda Rio Grande|BR||-25.657|-49.308|-3|149
Komaki|JP||35.283|136.917|9|149
Marvdasht|IR||29.874|52.803|3.5|149
Melitopol|UA||46.847|35.382|2|149
Dunhua|CN||43.37|128.229|8|149
Bhuj|IN||23.254|69.669|5.5|149
Arganzuela|ES||40.4|-3.696|1|149
Jyväskylä|FI||62.241|25.721|2|149
Yonago|JP||35.433|133.333|9|149
Ruqi|SO||9.973|43.428|3|149
Rimini|IT||44.058|12.565|1|149
Coquitlam|CA||49.285|-122.782|-8|149
Arar|SA||30.975|41.038|3|149
Valencia|US|CA|34.444|-118.61|-8|148
Moreno|AR||-34.634|-58.791|-3|148
Tama|JP||35.644|139.468|9|148
Rockford|US|IL|42.271|-89.094|-6|148
Kalaban Koro|ML||12.573|-8.029|0|148
El Limón|VE||10.306|-67.632|-4|148
Nîmes|FR||43.837|4.358|1|148
Dundee|GB||56.469|-2.975|0|148
Bārākpur|IN||22.766|88.363|5.5|148
Sao Rafael|BR||-23.628|-46.454|-3|148
Botucatu|BR||-22.886|-48.445|-3|148
Sujiatun|CN||41.659|123.339|8|148
Astanajapura|ID||-6.802|108.631|7|148
Ciudad Delicias|MX||28.19|-105.47|-6|148
Siguiri|GN||11.423|-9.169|0|148
Mbanza Kongo|AO||-6.267|14.238|1|148
East Hampton|US|VA|37.037|-76.332|-5|148
Honggang|CN||46.397|124.884|8|148
Sarrià-Sant Gervasi|ES||41.401|2.139|1|148
Kiambu|KE||-1.171|36.836|3|148
Clermont-Ferrand|FR||45.78|3.087|1|148
Joliet|US|IL|41.525|-88.083|-6|148
Barrie|CA||44.4|-79.666|-5|148
Bang Kapi|TH||13.765|100.647|7|148
Savannah|US|GA|32.084|-81.1|-5|148
Paterson|US|NJ|40.917|-74.172|-5|148
Salamanca|ES||40.43|-3.68|1|148
Kolomna|RU||55.071|38.784|3|148
Hājīpur|IN||25.685|85.21|5.5|148
Rafsanjān|IR||30.407|55.994|3.5|148
Hòa Thành|VN||11.287|106.129|7|148
Mestre|IT||45.492|12.245|1|148
As Sālimīyah|KW||29.334|48.076|3|148
Bridgeport|US|CT|41.179|-73.189|-5|148
Shevchenko|UA||49.565|34.539|2|148
Kuntsevo|RU||55.742|37.402|3|147
Kragujevac|RS||44.017|20.917|1|147
Aktau|KZ||43.661|51.174|5|147
Balcón de la Lisa|CU||23.053|-82.448|-5|147
Sasarām|IN||24.949|84.016|5.5|147
Bohuniya|UA||50.277|28.61|2|147
Nilópolis|BR||-22.808|-43.414|-3|147
Iruma|JP||35.818|139.368|9|147
Renca|CL||-33.402|-70.706|-4|147
Kramatorsk|UA||48.731|37.568|2|147
Naperville|US|IL|41.786|-88.147|-6|147
Manama|BH||26.228|50.586|3|147
Colima|MX||19.245|-103.713|-6|147
Bhimavaram|IN||16.541|81.523|5.5|147
Lárisa|GR||39.628|22.421|2|147
Nakhodka|RU||42.844|132.918|10|147
Debre Birhan|ET||9.68|39.533|3|147
Cacuaco|AO||-8.78|13.375|1|147
Aix-en-Provence|FR||43.528|5.45|1|147
Cam Ranh|VN||11.921|109.159|7|147
Jalalpur Jattan|PK||32.641|74.206|5|147
Matanzas|CU||23.044|-81.583|-5|147
Beed|IN||18.989|75.756|5.5|147
Khasnahzān|IQ||36.201|44.142|3|147
Taozhou|CN||30.906|119.409|8|147
Saint-Quentin-en-Yvelines|FR||48.772|2.019|1|147
Bandar Bukit Raja|MY||3.087|101.433|8|147
Blackburn|GB||53.75|-2.483|0|147
Rosemont–La Petite-Patrie|CA||45.537|-73.607|-5|147
Colina|CL||-33.204|-70.675|-4|146
Burāri|IN||28.756|77.199|5.5|146
Ruda Śląska|PL||50.258|18.856|1|146
Nouadhibou|MR||20.942|-17.038|0|146
Puerto Plata|DO||19.793|-70.688|-4|146
Urdaneta|PH||15.976|120.571|8|146
Chamberí|ES||40.434|-3.704|1|146
Krishnanagar|IN||23.406|88.491|5.5|146
Xinji|CN||37.926|115.219|8|146
Jutiapa|GT||14.285|-89.888|-6|146
Marabá|BR||-5.381|-49.132|-3|146
Chitradurga|IN||14.223|76.4|5.5|146
Bueng Kum|TH||13.785|100.67|7|146
Cambridge|GB||52.2|0.117|0|146
Paço do Lumiar|BR||-2.532|-44.108|-3|146
Kampung Pasir Gudang Baru|MY||1.473|103.878|8|146
Kampung Sungai Glugur|MY||5.37|100.314|8|146
Dibrugarh|IN||27.48|94.908|5.5|145
Médéa|DZ||36.264|2.754|1|145
Taishan|CN||22.251|112.78|8|145
El Eulma|DZ||36.153|5.69|1|145
Pécs|HU||46.076|18.228|1|145
Giá Rai|VN||9.234|105.458|7|145
Abohar|IN||30.145|74.196|5.5|145
Tiruvannamalai|IN||12.227|79.075|5.5|145
Teixeira de Freitas|BR||-17.535|-39.742|-3|145
Gainesville|US|FL|29.652|-82.325|-5|145
Concordia|AR||-31.392|-58.017|-3|145
Fujieda|JP||34.867|138.267|9|145
Spanish Town|JM||17.991|-76.957|-5|145
Blackpool|GB||53.817|-3.05|0|145
Urganch|UZ||41.552|60.631|5|145
Bukoba|TZ||-1.332|31.812|3|145
Kaithal|IN||29.802|76.4|5.5|145
Ingombota|AO||-8.818|13.229|1|145
Brest|FR||48.39|-4.486|1|145
Basildon|GB||51.568|0.458|0|145
Franco da Rocha|BR||-23.322|-46.727|-3|145
Salamanca|ES||40.969|-5.664|1|145
Villeray–Saint-Michel–Parc-Extension|CA||45.559|-73.605|-5|145
Mesquite|US|TX|32.767|-96.599|-6|145
Ashikaga|JP||36.333|139.45|9|145
Huyện Lâm Hà|VN||11.816|108.214|7|145
Acheng|CN||45.546|126.952|8|145
Kelowna|CA||49.883|-119.486|-8|145
Umarkot|PK||25.363|69.742|5|145
León|NI||12.435|-86.879|-6|145
Kakamigahara|JP||35.417|136.867|9|145
Le Mans|FR||48.002|0.203|1|145
Lodhran|PK||29.534|71.632|5|145
Trois-Rivières|CA||46.345|-72.548|-5|144
Hailin|CN||44.571|129.385|8|144
Tsuchiura|JP||36.09|140.21|9|144
Elektrostal’|RU||55.786|38.457|3|144
Balasore|IN||21.493|86.933|5.5|144
Yong’an|CN||31.019|109.459|8|144
Paris 11e Arrondissement|FR||48.858|2.38|1|144
Kampong Pasir Ris|SG||1.378|103.932|8|144
Huelva|ES||37.266|-6.94|1|144
Navoiy|UZ||40.084|65.379|5|144
Syracuse|US|NY|43.048|-76.147|-5|144
Atibaia|BR||-23.117|-46.55|-3|144
Ashkelon|IL||31.669|34.571|2|144
Pinetown|ZA||-29.821|30.887|2|144
Teshi Old Town|GH||5.584|-0.107|0|144
Biryulëvo|RU||55.586|37.678|3|144
Orekhovo-Borisovo|RU||55.613|37.726|3|144
Kusatsu|JP||35.017|135.967|9|144
Nanjin|CN||29.985|106.265|8|144
Guelph|CA||43.546|-80.256|-5|144
Qianjiang|CN||29.533|108.775|8|144
Ramna Maidan|BD||23.733|90.4|6|144
Godhra|IN||22.775|73.615|5.5|144
Khemisset|MA||33.824|-6.066|1|144
Çanakkale|TR||40.156|26.413|3|144
Torrance|US|CA|33.836|-118.341|-8|144
San Jose|PH||12.353|121.068|8|143
Ladysmith|ZA||-28.559|29.779|2|143
Lévis|CA||46.803|-71.178|-5|143
Cachoeirinha|BR||-23.454|-46.662|-3|143
Heidelberg|DE||49.408|8.691|1|143
Fresnillo|MX||23.175|-102.868|-6|143
Touggourt|DZ||33.111|6.07|1|143
Shillong|IN||25.569|91.883|5.5|143
Surprise|US|AZ|33.631|-112.333|-7|143
Norwich|GB||52.628|1.298|0|143
Tịnh Biên|VN||10.596|104.937|7|143
Moriguchi|JP||34.733|135.567|9|143
Amiens|FR||49.9|2.3|1|143
Cai Lậy|VN||10.4|106.117|7|143
Macaé|BR||-22.385|-41.783|-3|143
Rewāri|IN||28.199|76.618|5.5|143
Basirhat City|IN||22.661|88.855|5.5|143
Novyye Kuz’minki|RU||55.7|37.75|3|143
Kuz’minki|RU||55.7|37.8|3|143
Aalborg|DK||57.048|9.919|1|143
La Trinidad|PH||16.455|120.588|8|143
Ghardaïa|DZ||32.491|3.673|1|143
Timika|ID||-4.614|136.677|9|143
Pyatigorsk|RU||44.05|43.05|3|143
Mbanza-Ngungu|CD||-5.258|14.858|1|143
Mercier–Hochelaga-Maisonneuve|CA||45.572|-73.546|-5|143
Okinawa|JP||26.336|127.801|9|143
Middlesbrough|GB||54.576|-1.235|0|143
Shahrisabz|UZ||39.058|66.834|5|143
Moro|PK||26.663|68.0|5|143
Ch’ŏngdan-ŭp|KP||37.97|125.938|9|143
Sant Andreu|ES||41.435|2.19|1|143
Rybnik|PL||50.097|18.542|1|143
Saïda|DZ||34.83|0.152|1|142
Metairie Terrace|US|LA|29.979|-90.164|-6|142
Tuzla|BA||44.538|18.667|1|142
Kovpakivskyi|UA||50.925|34.795|2|142
eMbalenhle|ZA||-26.533|29.067|2|142
Trindade|BR||-16.649|-49.489|-3|142
Khanpur|PK||28.647|70.657|5|142
Columbia|US|SC|34.001|-81.035|-5|142
Nawābganj|BD||24.59|88.274|6|142
Inezgane|MA||30.355|-9.536|1|142
Puerto Cortez|HN||15.826|-87.93|-6|142
Pasadena|US|CA|34.148|-118.145|-8|142
Toowoomba|AU||-27.561|151.954|10|142
Paderborn|DE||51.719|8.754|1|142
Misato, Saitama|JP||35.844|139.883|9|142
Chhatarpur|IN||24.918|79.589|5.5|142
Kimberley|ZA||-28.732|24.762|2|142
Alto Hospicio|CL||-20.269|-70.105|-4|142
Ciego de Ávila|CU||21.842|-78.76|-5|142
Samālūţ|EG||28.312|30.71|2|142
Chertanovo Yuzhnoye|RU||55.591|37.595|3|142
Jieshou|CN||33.263|115.361|8|142
Maykop|RU||44.608|40.102|3|142
Attock City|PK||33.767|72.36|5|142
Kisaran|ID||2.985|99.616|7|142
Mojokerto|ID||-7.466|112.434|7|142
Facatativá|CO||4.814|-74.355|-5|142
Masai|MY||1.491|103.879|8|142
Punto Fijo|VE||11.692|-70.199|-4|142
Myingyan|MM||21.46|95.388|6.5|142
Kamālshahr|IR||35.862|50.874|3.5|142
Mandsaur|IN||24.072|75.07|5.5|142
Zheleznodorozhnyy|RU||55.744|38.017|3|142
Chas|IN||23.636|86.167|5.5|142
Jahrom|IR||28.5|53.56|3.5|142
Tours|FR||47.395|0.704|1|142
Pālanpur|IN||24.171|72.438|5.5|142
Bondoukou|CI||8.04|-2.8|0|142
Chichicastenango|GT||14.943|-91.111|-6|142
Tarragona|ES||41.119|1.245|1|142
Tobruk|LY||32.09|23.954|2|141
Sinch’ŏn-ŭp|KP||38.353|125.484|9|141
Abbotsford|CA||49.058|-122.253|-8|141
Brusque|BR||-27.098|-48.913|-3|141
Circoiscrizione II|IT||45.05|7.641|1|141
Bolton|GB||53.583|-2.433|0|141
Yushu|CN||33.001|97.009|8|141
Piteşti|RO||44.85|24.867|2|141
Fukayachō|JP||36.2|139.283|9|141
Potosí|BO||-19.584|-65.753|-4|141
Usera|ES||40.389|-3.7|1|141
Limoges|FR||45.834|1.248|1|141
Cangaiba|BR||-23.497|-46.52|-3|141
Asaka|JP||35.805|139.602|9|141
Paranaguá|BR||-25.516|-48.525|-3|141
Ghazni|AF||33.554|68.421|4.5|141
Orange|US|CA|33.788|-117.853|-8|141
Wola|PL||52.235|20.96|1|141
Sanhe|CN||29.869|107.73|8|141
Īlām|IR||33.637|46.423|3.5|141
Gongzhuling|CN||43.501|124.82|8|141
Shimotoda|JP||35.815|139.685|9|141
Comodoro Rivadavia|AR||-45.863|-67.494|-3|141
Kampung Sungai Ara|MY||5.327|100.273|8|141
Fullerton|US|CA|33.87|-117.925|-8|141
Killeen|US|TX|31.117|-97.728|-6|141
Norilsk|RU||69.353|88.203|7|141
Lleida|ES||41.617|0.622|1|141
Coimbra|PT||40.207|-8.42|0|141
Mtwara|TZ||-10.267|40.183|3|141
Manjhand|PK||25.908|68.237|5|141
Beni|CD||0.491|29.473|2|141
Debre Mark’os|ET||10.35|37.733|3|141
Norzagaray|PH||14.911|121.049|8|141
Qeładizê|IQ||36.183|45.13|3|141
Vila Curuca|BR||-23.51|-46.416|-3|141
Nigel|ZA||-26.431|28.477|2|141
Shengavit|AM||40.156|44.478|4|141
Catacamas|HN||14.851|-85.894|-6|141
Buea|CM||4.153|9.242|1|141
Shuizhai|CN||23.93|115.765|8|140
Al’met’yevsk|RU||54.904|52.318|3|140
Paris 12e Arrondissement|FR||48.835|2.435|1|140
McAllen|US|TX|26.203|-98.23|-6|140
Lakhīmpur|IN||27.948|80.779|5.5|140
Ishinomaki|JP||38.417|141.3|9|140
Mpumalanga|ZA||-29.813|30.636|2|140
Mian Channun|PK||30.441|72.357|5|140
Zaanstad|NL||52.453|4.814|1|140
Kabin Buri|TH||13.951|101.717|7|140
Kuwana|JP||35.052|136.67|9|140
Ayacucho|PE||-13.164|-74.223|-5|140
Shanhaiguan|CN||40.001|119.754|8|140
Chamartín|ES||40.462|-3.677|1|140
Şaḩam|OM||24.172|56.889|4|140
Abéché|TD||13.829|20.832|1|140
Peristéri|GR||38.015|23.692|2|140
Amersfoort|NL||52.155|5.388|1|140
Darwin|AU||-12.461|130.842|9.5|140
Jeongeup|KR||35.6|126.917|9|140
Bellevue|US|WA|47.61|-122.201|-8|140
Korolev|RU||55.914|37.826|3|140
Valsād|IN||20.61|72.934|5.5|140
Shinyanga|TZ||-3.664|33.421|3|140
Sollentuna|SE||59.428|17.951|1|140
Al Hindīyah|IQ||32.542|44.225|3|140
Yaizu|JP||34.869|138.32|9|140
Payakumbuh|ID||-0.216|100.633|7|140
Damoh|IN||23.833|79.442|5.5|140
Āsela|ET||7.95|39.133|3|140
Haldwani|IN||29.223|79.529|5.5|139
Irewe|NG||6.417|3.141|1|139
Batang|ID||-6.485|110.708|7|139
Gbongan|NG||7.477|4.354|1|139
Gama|BR||-16.025|-48.071|-3|139
Siem Reap|KH||13.362|103.861|7|139
Anaco|VE||9.43|-64.464|-4|139
Purwodadi|ID||-7.087|110.916|7|139
Koga|JP||36.183|139.717|9|139
Yuepu|CN||31.427|121.421|8|139
Hābra|IN||22.842|88.656|5.5|139
Sidoarjo|ID||-7.448|112.718|7|139
Kyivskyi|UA||48.046|37.776|2|139
Şabāḩ as Sālim|KW||29.257|48.057|3|139
Balneário Camboriú|BR||-26.991|-48.635|-3|139
Plaza de la Revolución|CU||23.119|-82.392|-5|139
Lausanne|CH||46.516|6.633|1|139
Choloma|HN||15.614|-87.953|-6|139
Kairouan|TN||35.678|10.096|1|139
Stockport|GB||53.41|-2.158|0|139
Budapest XI. kerület|HU||47.476|19.036|1|139
Huadian|CN||42.972|126.741|8|139
Kousséri|CM||12.077|15.031|1|139
Weru|ID||-6.711|108.504|7|139
Al-'Ubūr|EG||30.229|31.481|2|139
Kolpino|RU||59.751|30.589|3|139
Belgrano|AR||-34.563|-58.458|-3|139
Sarh|TD||9.146|18.383|1|139
Gingoog|PH||8.828|125.1|8|139
San Juan del Río|MX||20.389|-99.996|-6|139
Sekondi-Takoradi|GH||4.927|-1.758|0|139
Liuzhi|CN||26.234|105.426|8|139
Naga|PH||10.209|123.758|8|139
Fuyu|CN||45.183|124.817|8|139
Whitby|CA||43.883|-78.933|-5|139
Metairie|US|LA|29.984|-90.153|-6|138
Chaohu|CN||31.6|117.867|8|138
Kolār|IN||13.138|78.13|5.5|138
Bizerte|TN||37.274|9.874|1|138
Táriba|VE||7.821|-72.223|-4|138
Ejigbo|NG||7.903|4.314|1|138
Ksar El Kebir|MA||35.0|-5.904|1|138
Paris 11 Popincourt|FR||48.857|2.38|1|138
Dabou|CI||5.326|-4.377|0|138
Bukit Panjang New Town|SG||1.38|103.765|8|138
Sao Lucas|BR||-23.595|-46.544|-3|138
Paris 12 Reuilly|FR||48.841|2.388|1|138
Parnaíba|BR||-2.905|-41.777|-3|138
Bertoua|CM||4.577|13.685|1|138
Jacmel|HT||18.236|-72.537|-5|138
Srikakulam|IN||18.299|83.898|5.5|138
Candelaria|PH||13.931|121.423|8|138
Vĩnh Long|VN||10.254|105.972|7|138
Praia|CV||14.932|-23.513|-1|138
Araruama|BR||-22.873|-42.343|-3|138
Liangping|CN||30.661|107.766|8|138
Kirdāsah|EG||30.031|31.111|2|138
Itu|BR||-23.264|-47.299|-3|138
Ponce|PR||18.01|-66.624|-4|137
Doilungdêqên|CN||29.655|90.992|8|137
Jieshi|CN||22.81|115.831|8|137
Hejiang|CN||28.812|105.834|8|137
Pasir Puteh|MY||5.833|102.4|8|137
Mandya|IN||12.522|76.897|5.5|137
Xiayang|CN||31.15|121.116|8|137
Nor Nork|AM||40.197|44.567|4|137
Dixinn|GN||9.551|-13.673|0|137
Bhisho|ZA||-32.847|27.442|2|137
Freguesia do Ó|BR||-23.499|-46.7|-3|137
Subang|ID||-6.57|107.757|7|137
Madhurampur Dehri|IN||24.969|84.196|5.5|137
Negombo|LK||7.208|79.836|5.5|137
Irákleion|GR||35.328|25.143|2|137
Hampton|US|VA|37.03|-76.345|-5|137
Wuyishan|CN||27.76|118.031|8|137
Miramar|US|FL|25.987|-80.232|-5|137
Jiashan|CN||30.849|120.926|8|137
Bilqās|EG||31.215|31.358|2|137
Rangkasbitung|ID||-6.359|106.249|7|137
Odintsovo|RU||55.67|37.277|3|137
Foggia|IT||41.458|15.552|1|137
Antsiranana|MG||-12.317|49.292|3|137
Kānchrāpāra|IN||22.96|88.428|5.5|137
San Juan Sacatepéquez|GT||14.719|-90.644|-6|137
Minoh|JP||34.827|135.471|9|137
Funtua|NG||11.524|7.312|1|137
St. Catharines|CA||43.171|-79.243|-5|137
Dawei|MM||14.082|98.192|6.5|137
Igboho|NG||8.838|3.756|1|137
Gunungsitoli|ID||1.289|97.614|7|137
Apeldoorn|NL||52.21|5.969|1|137
Cidade Lider|BR||-23.562|-46.491|-3|137
Marīvān|IR||35.518|46.183|3.5|137
Phủ Lý|VN||20.545|105.912|7|137
Divo|CI||5.837|-5.357|0|137
Huinong|CN||39.233|106.769|8|137
Ebina|JP||35.381|139.397|9|137
Larache|MA||35.193|-6.156|1|137
Varginha|BR||-21.551|-45.43|-3|136
Paris 14 Observatoire|FR||48.833|2.326|1|136
Van Nuys|US|CA|34.187|-118.449|-8|136
Būsh|EG||29.148|31.127|2|136
Mlolongo|KE||-1.396|36.94|3|136
Campo Largo|BR||-25.46|-49.53|-3|136
San José del Cabo|MX||23.054|-109.704|-7|136
Cachoeirinha|BR||-29.951|-51.094|-3|136
West Valley City|US|UT|40.692|-112.001|-7|136
Kisarazu|JP||35.383|139.933|9|136
Gejiu|CN||23.361|103.154|8|136
Bacău|RO||46.567|26.914|2|136
Saaba|BF||12.371|-1.415|0|136
Mingaladon|MM||16.924|96.098|6.5|136
Dimāpur|IN||25.912|93.722|5.5|136
Sasolburg|ZA||-26.814|27.817|2|136
Cheras|MY||3.108|101.726|8|136
Tasek Glugor|MY||5.48|100.498|8|136
Osorno|CL||-40.574|-73.133|-4|136
Jiagedaqi|CN||50.417|124.117|8|136
Tumxuk|CN||39.87|79.061|6|136
Kushtia|BD||23.903|89.119|6|136
Pitalito|CO||1.854|-76.051|-5|136
Baliuag|PH||14.955|120.897|8|136
Hoàn Kiếm|VN||21.029|105.851|7|136
Kajansi|UG||0.215|32.535|3|136
Isahaya|JP||32.841|130.043|9|136
Dayton|US|OH|39.759|-84.192|-5|136
Cẩm Phả Mines|VN||21.017|107.3|7|135
Petapa|GT||14.502|-90.562|-6|135
Māler Kotla|IN||30.531|75.879|5.5|135
Buguma|NG||4.736|6.862|1|135
Ahuntsic-Cartierville|CA||45.567|-73.667|-5|135
Araras|BR||-22.357|-47.384|-3|135
Shiqiao|CN||22.946|113.358|8|135
Pyay|MM||18.82|95.216|6.5|135
Rabak|SD||13.181|32.74|2|135
Tây Ninh|VN||11.31|106.098|7|135
Le Vieux-Longueuil|CA||45.537|-73.508|-5|135
Tyre|LB||33.273|35.194|2|135
Kutaisi|GE||42.268|42.695|4|135
Andīmeshk|IR||32.462|48.354|3.5|135
Siwān|IN||26.221|84.356|5.5|135
Madrid|CO||4.732|-74.264|-5|135
Angono|PH||14.527|121.154|8|135
Cartago|CO||4.746|-75.912|-5|135
Shahreẕā|IR||32.009|51.864|3.5|135
Hinthada|MM||17.649|95.457|6.5|135
Cap-Haïtien|HT||19.759|-72.198|-5|135
Baturaja|ID||-4.129|104.167|7|135
Inazawa|JP||35.25|136.783|9|135
Rodriguez|PH||14.76|121.2|8|134
Kalol|IN||23.247|72.495|5.5|134
Mīāndoāb|IR||36.967|46.11|3.5|134
Laghouat|DZ||33.8|2.865|1|134
Nevinnomyssk|RU||44.633|41.944|3|134
San Mateo|PH||14.698|121.124|8|134
Ţahţā|EG||26.769|31.502|2|134
San Juan|PH||14.6|121.033|8|134
Sibiu|RO||45.8|24.15|2|134
Olathe|US|KS|38.881|-94.819|-6|134
El Geneina Fort|SD||13.475|22.457|2|134
Ikirun|NG||7.913|4.667|1|134
Shenglilu|CN||29.35|105.877|8|134
San Nicolás de los Arroyos|AR||-33.334|-60.211|-3|134
Léogâne|HT||18.511|-72.633|-5|134
Vila Jacui|BR||-23.503|-46.462|-3|134
Adiwerna|ID||-6.938|109.132|7|134
Cametá|BR||-2.244|-49.496|-3|134
Al Qurnah|IQ||31.015|47.434|3|134
Abakaliki|NG||6.325|8.114|1|134
Vitória de Santo Antão|BR||-8.118|-35.291|-3|134
Marianao|CU||23.074|-82.43|-5|134
Warren|US|MI|42.49|-83.013|-5|134
Cizre|TR||37.33|42.185|3|134
Circoiscrizione VIII|IT||45.038|7.672|1|134
Bānkura|IN||23.232|87.072|5.5|134
İnegol|TR||40.078|29.513|3|134
Ebetsu|JP||43.108|141.551|9|134
Anyama|CI||5.495|-4.052|0|134
Jiawang|CN||34.433|117.442|8|134
Singaraja|ID||-8.112|115.088|8|134
Pātan|IN||23.851|72.13|5.5|134
Würzburg|DE||49.794|9.951|1|134
Barysaw|BY||54.228|28.505|3|134
Đồng Hới|VN||17.469|106.622|7|134
Randfontein|ZA||-26.184|27.702|2|134
Pervouralsk|RU||56.905|59.944|5|134
Gondā City|IN||27.132|81.953|5.5|134
Madīnat Ḩamad|BH||26.115|50.507|3|134
Ōme|JP||35.784|139.243|9|134
Sinnūris|EG||29.413|30.866|2|134
Milagro|EC||-2.134|-79.593|-5|134
Jaú|BR||-22.296|-48.558|-3|133
Thornton|US|CO|39.868|-104.972|-7|133
Valdivia|CL||-39.814|-73.246|-4|133
Olmaliq|UZ||40.845|69.598|5|133
Okrika|NG||4.742|7.084|1|133
Santa Cruz do Sul|BR||-29.718|-52.426|-3|133
High Wycombe|GB||51.629|-0.749|0|133
Carrollton|US|TX|32.954|-96.89|-6|133
Talisay|PH||10.245|123.849|8|133
Gao|ML||16.272|-0.045|0|133
Dhaulpur|IN||26.693|77.88|5.5|133
Tarime|TZ||-1.35|34.367|3|133
Kentron|AM||40.178|44.513|4|133
Milton|CA||43.517|-79.883|-5|133
M'Sila|DZ||35.709|4.537|1|133
Narita|JP||35.783|140.317|9|133
Franceville|GA||-1.633|13.584|1|133
Puqi|CN||29.717|113.883|8|133
Tondabayashichō|JP||34.501|135.602|9|133
Sandachō|JP||34.884|135.227|9|133
Gondiā|IN||21.46|80.192|5.5|133
Dunedin|NZ||-45.874|170.504|12|133
Kislovodsk|RU||43.913|42.721|3|133
Kyauktan|MM||16.637|96.325|6.5|133
Schaerbeek|BE||50.869|4.377|1|133
Hoofddorp|NL||52.303|4.689|1|133
Machiques|VE||10.061|-72.552|-4|133
Palakkad|IN||10.773|76.654|5.5|133
Silifke|TR||36.378|33.934|3|133
Charleston|US|SC|32.776|-79.933|-5|133
Langley|CA||49.101|-122.659|-8|133
Midland|US|TX|31.997|-102.078|-6|133
Fujinomiya|JP||35.217|138.617|9|133
Mingala Tangnyunt|MM||16.789|96.172|6.5|132
Innsbruck|AT||47.263|11.395|1|132
Kingston|CA||44.23|-76.481|-5|132
Wugang|CN||26.728|110.632|8|132
Gloucester|GB||51.866|-2.243|0|132
Waco|US|TX|31.549|-97.147|-6|132
Cerro|CU||23.108|-82.384|-5|132
Zama|JP||35.488|139.391|9|132
Manokwari|ID||-0.863|134.064|9|132
Dimitrovgrad|RU||54.214|49.618|4|132
Zhalantun|CN||48.009|122.737|8|132
Bettiah|IN||26.802|84.503|5.5|132
Maijdi|BD||22.867|91.1|6|132
San Pedro Garza García|MX||25.662|-100.403|-6|132
Sapucaia do Sul|BR||-29.818|-51.146|-3|132
Kombolcha|ET||11.082|39.743|3|132
Muricay|PH||7.827|123.478|8|132
Sterling Heights|US|MI|42.58|-83.03|-5|132
Surat Thani|TH||9.14|99.333|7|132
Fürth|DE||49.476|10.989|1|132
Ferrara|IT||44.838|11.621|1|132
Quận Đức Thịnh|VN||10.31|105.739|7|132
Isidro Casanova|AR||-34.7|-58.587|-3|132
Ōmuta|JP||33.033|130.45|9|132
Villa Mercedes|CL||-37.404|-71.979|-4|132
Fuji|CN||29.148|105.374|8|132
Palwal|IN||28.145|77.325|5.5|132
Bielany|PL||52.292|20.935|1|132
Dawukou|CN||39.042|106.396|8|132
Bulaon|PH||15.083|120.663|8|132
Garut|ID||-7.245|107.921|7|132
Ajdabiya|LY||30.755|20.226|2|132
Abiko|JP||35.867|140.017|9|132
Kadoma|JP||34.738|135.574|9|132
Majie|CN||25.032|102.638|8|132
Bhakkar|PK||31.627|71.065|5|132
Rio Pequeno|BR||-23.571|-46.759|-3|132
Kāshmar|IR||35.238|58.466|3.5|132
Jijel|DZ||36.821|5.764|1|132
Martapura|ID||-3.411|114.864|8|131
Villeurbanne|FR||45.766|4.88|1|131
Hải Châu|VN||15.917|108.133|7|131
Limbe|CM||4.024|9.206|1|131
Rānīganj|IN||23.616|87.131|5.5|131
Hepo|CN||23.431|115.83|8|131
Iranshahr|IR||27.202|60.685|3.5|131
Soubré|CI||5.784|-6.594|0|131
Onomichi|JP||34.417|133.2|9|131
Itapipoca|BR||-3.494|-39.579|-3|131
Crato|BR||-7.234|-39.409|-3|131
Denton|US|TX|33.215|-97.133|-6|131
Etah|IN||27.559|78.657|5.5|131
Pīlibhīt|IN||28.631|79.804|5.5|131
Shangzhi|CN||45.206|128.002|8|131
Lashio|MM||22.936|97.75|6.5|131
Novomoskovsk|RU||54.011|38.291|3|131
Matsubara|JP||34.567|135.55|9|131
Abengourou|CI||6.73|-3.496|0|131
Al Bāb|SY||36.371|37.516|3|131
Shuangcheng|CN||45.38|126.307|8|131
Exeter|GB||50.724|-3.528|0|131
Circoiscrizione III|IT||45.063|7.631|1|131
Ho|GH||6.601|0.471|0|131
Narowal|PK||32.102|74.873|5|131
Lào Cai|VN||22.486|103.971|7|131
Al Ajaylat|LY||32.757|12.376|2|131
Udon Thani|TH||17.416|102.786|7|131
Baḥarkah|IQ||36.316|44.035|3|131
Bayan Lepas|MY||5.3|100.261|8|130
Petrogradka|RU||59.966|30.312|3|130
Rajapalayam|IN||9.453|77.553|5.5|130
Zipaquirá|CO||5.022|-74.005|-5|130
Jīroft|IR||28.678|57.741|3.5|130
Cedar Rapids|US|IA|42.008|-91.644|-6|130
Dongyang|CN||29.268|120.225|8|130
Nantou|CN||22.722|113.293|8|130
Botad|IN||22.169|71.667|5.5|130
Nablus|PS||32.221|35.254|2|130
New Haven|US|CT|41.308|-72.928|-5|130
Arcahaie|HT||18.77|-72.512|-5|130
Jiazi|CN||22.879|116.073|8|130
Foumban|CM||5.727|10.899|1|130
Roseville|US|CA|38.752|-121.288|-8|130
Quilpué|CL||-33.048|-71.442|-4|130
Rawson|AR||-31.582|-68.542|-3|130
Kati|ML||12.744|-8.073|0|130
Seri Kembangan|MY||3.033|101.717|8|130
Kembangan|SG||1.322|103.911|8|130
Colchester|GB||51.889|0.904|0|130
Umeå|SE||63.828|20.26|1|130
Din Daeng|TH||13.79|100.57|7|130
Chaman|PK||30.918|66.453|5|130
Apucarana|BR||-23.551|-51.461|-3|130
Sennar|SD||13.569|33.567|2|130
Masaya|NI||11.973|-86.096|-6|130
Visalia|US|CA|36.33|-119.292|-8|130
Nankana Sahib|PK||31.45|73.707|5|130
Caála|AO||-12.852|15.561|1|130
Sonārgaon|BD||23.65|90.617|6|130
Tottenham|GB||51.604|-0.068|0|130
Zugló|HU||47.518|19.105|1|130
Aley|LB||33.805|35.6|2|130
San Martin|PE||-5.186|-80.669|-5|130
Tychy|PL||50.137|18.966|1|130
Ramenki|RU||55.7|37.5|3|130
Wuda|CN||39.499|106.712|8|130
Cambridge|CA||43.36|-80.313|-5|130
Mardin|TR||37.313|40.744|3|130
Pingxiang|CN||22.097|106.757|8|130
Zwolle|NL||52.513|6.094|1|130
Baidoa|SO||3.114|43.65|3|130
Sầm Sơn|VN||19.733|105.9|7|130
Santo António|CN||22.202|113.544|8|130
Salford|GB||53.488|-2.29|0|130
Mandi Bahauddin|PK||32.587|73.491|5|130
Tokat|TR||40.314|36.554|3|130
Erebuni|AM||40.133|44.53|4|130
Ô Môn|VN||10.11|105.623|7|130
Gapan|PH||15.307|120.946|8|130
Deoria|IN||26.502|83.779|5.5|130
Bayambang|PH||15.813|120.456|8|130
Mianwali|PK||32.578|71.528|5|130
Coral Springs|US|FL|26.271|-80.271|-5|129
Sherbrooke|CA||45.4|-71.899|-5|129
Al Bayḑā’|LY||32.763|21.755|2|129
Jardim Helena|BR||-23.484|-46.413|-3|129
Sabará|BR||-19.886|-43.807|-3|129
Acilia-Castel Fusano-Ostia Antica|IT||41.763|12.331|1|129
Charlottenburg|DE||52.517|13.283|1|129
Thousand Oaks|US|CA|34.171|-118.838|-8|129
Columbia|US|MO|38.952|-92.334|-6|129
Győr|HU||47.683|17.635|1|129
Copiapó|CL||-27.367|-70.332|-4|129
Vespasiano|BR||-19.692|-43.923|-3|129
Kokubunji|JP||35.702|139.476|9|129
Quibdó|CO||5.692|-76.658|-5|129
Guelmim|MA||28.987|-10.057|1|129
Charallave|VE||10.242|-66.857|-4|129
Shahr-e Kord|IR||32.326|50.857|3.5|129
Malambo|CO||10.86|-74.774|-5|129
Tatuí|BR||-23.356|-47.857|-3|129
Iwakuni|JP||34.163|132.22|9|129
Leiyang|CN||26.402|112.859|8|129
Białołeka|PL||52.321|20.972|1|129
Cadiz|PH||10.947|123.288|8|129
Carnot|CF||4.943|15.877|1|129
Bat Yam|IL||32.024|34.752|2|129
Zacatecas|MX||22.768|-102.581|-6|129
Elizabeth|US|NJ|40.664|-74.211|-5|129
Zyablikovo|RU||55.617|37.767|3|129
Daur|PK||26.455|68.318|5|129
Bingöl|TR||38.885|40.494|3|129
Copacabana|BR||-22.969|-43.186|-3|129
Sātkhira|BD||22.708|89.072|6|129
Parung|ID||-6.421|106.733|7|129
Palo Negro|VE||10.174|-67.542|-4|129
Stamford|US|CT|41.053|-73.539|-5|129
Idlib|SY||35.931|36.634|3|129
Moanda|CD||-5.928|12.371|1|129
Sīnah|IQ||36.809|43.039|3|129
Ōsaki|JP||38.589|140.973|9|129
Magelang|ID||-7.471|110.218|7|129
Concord|US|CA|37.978|-122.031|-8|129
Leiria|PT||39.744|-8.807|0|129
Puno|PE||-15.84|-70.022|-5|129
Kamyshin|RU||50.089|45.413|3|129
Shuanglonghu|CN||29.716|106.607|8|129
Nimach|IN||24.459|74.866|5.5|129
Kafr ad Dawwār|EG||31.134|30.13|2|129
Águas Claras|BR||-15.84|-48.027|-3|128
Bosque Saúde|BR||-23.609|-46.623|-3|128
Novocheboksarsk|RU||56.111|47.478|3|128
Besançon|FR||47.249|6.018|1|128
Lugazi|UG||0.368|32.938|3|128
Thành phố Sông Công|VN||21.477|105.841|7|128
Rosario|PH||13.632|121.221|8|128
Khardah|IN||22.719|88.378|5.5|128
Sakakah|SA||29.97|40.206|3|128
Khenifra|MA||32.935|-5.662|1|128
Al Manāqil|SD||14.246|32.989|2|128
Rustavi|GE||41.563|44.979|4|128
Jose Bonifacio|BR||-23.567|-46.433|-3|128
Manzanillo|CU||20.342|-77.119|-5|128
Yavatmāl|IN||20.393|78.132|5.5|128
Hālīsahar|IN||22.932|88.419|5.5|128
Serpukhov|RU||54.92|37.416|3|128
Rionegro|CO||6.155|-75.374|-5|128
Shache|CN||38.417|77.241|6|128
Siheungdong|KR||37.452|126.911|9|128
Khanna|IN||30.705|76.222|5.5|128
Koidu|SL||8.644|-10.971|0|128
Norman|US|OK|35.223|-97.439|-6|128
Mosquera|CO||4.706|-74.23|-5|128
Orekhovo-Borisovo Severnoye|RU||55.617|37.683|3|128
Ivanovskoye|RU||55.767|37.833|3|128
Votorantim|BR||-23.547|-47.438|-3|128
Buôn Hồ|VN||12.952|108.296|7|128
Chũ|VN||21.374|106.566|7|128
Västerås|SE||59.616|16.553|1|128
Seto|JP||35.233|137.1|9|128
Alhambra|US|AZ|33.498|-112.134|-7|128
Titāgarh|IN||22.743|88.373|5.5|128
Newcastle under Lyme|GB||53.0|-2.233|0|128
Opole|PL||50.671|17.926|1|128
Worcester|ZA||-33.647|19.449|2|128
Elbląg|PL||54.152|19.409|1|128
Gaojing|CN||31.322|121.475|8|128
Sirajganj|BD||24.458|89.708|6|127
Jequié|BR||-13.859|-40.085|-3|127
Płock|PL||52.547|19.706|1|127
Siguatepeque|HN||14.597|-87.831|-6|127
Wałbrzych|PL||50.771|16.284|1|127
Yevlakh|AZ||40.618|47.15|4|127
Mykilska Borshchahivka|UA||50.426|30.374|2|127
Al Manzalah|EG||31.158|31.936|2|127
Wau|SS||7.701|27.99|2|127
Songnan|CN||31.35|121.482|8|127
Södermalm|SE||59.313|18.076|1|127
Athens|US|GA|33.961|-83.378|-5|127
Amaigbo|NG||5.789|7.838|1|127
Vila Mariana|BR||-23.588|-46.635|-3|127
Chiang Mai|TH||18.79|98.985|7|127
Lafia|NG||8.494|8.515|1|127
Jiangyou|CN||31.767|104.717|8|127
Cikampek|ID||-6.42|107.456|7|127
Mustafābād|IN||28.72|77.268|5.5|127
Tengyue|CN||24.995|98.513|8|127
Shajing|CN||22.746|113.819|8|127
Jinfeng|CN||28.238|116.601|8|127
Sancti Spíritus|CU||21.934|-79.44|-5|127
Mataró|ES||41.542|2.445|1|127
Kent|US|WA|47.381|-122.235|-8|127
Pakokku|MM||21.335|95.084|6.5|127
Murom|RU||55.569|42.024|3|127
Daska Kalan|PK||32.324|74.35|5|127
Sertãozinho|BR||-21.138|-47.99|-3|127
Hāthras|IN||27.596|78.052|5.5|127
Pulong Santa Cruz|PH||14.273|121.076|8|127
Klaten|ID||-7.706|110.606|7|127
Khasavyurt|RU||43.249|46.586|3|127
Neftekamsk|RU||56.089|54.264|5|127
Villaverde|ES||40.35|-3.7|1|127
Simi Valley|US|CA|34.269|-118.781|-8|127
Bayawan|PH||9.365|122.804|8|127
Shakargarh|PK||32.264|75.16|5|127
Jorhat|IN||26.758|94.203|5.5|127
Santa Cruz|PH||14.6|120.983|8|127
La Victoria|VE||10.227|-67.331|-4|127
Pakpattan|PK||30.343|73.389|5|127
Jingzhi|CN||36.31|119.388|8|127
Danshui|CN||22.798|114.467|8|127
Circoiscrizione V|IT||45.101|7.655|1|127
Barcarena|BR||-1.506|-48.626|-3|127
Solihull|GB||52.414|-1.781|0|127
East Los Angeles|US|CA|34.024|-118.172|-8|126
Lalitpur|IN||24.69|78.419|5.5|126
Jombang|ID||-7.546|112.233|7|126
Maxixe|MZ||-23.86|35.347|2|126
Nakhon Ratchasima|TH||14.971|102.102|7|126
Chinandega|NI||12.63|-87.131|-6|126
Al Jadīd|LY||27.05|14.4|2|126
Lambaré|PY||-25.347|-57.606|-3|126
Valinhos|BR||-22.971|-46.996|-3|126
Macheng|CN||31.18|115.022|8|126
Iizuka|JP||33.637|130.687|9|126
Hua Hin|TH||12.571|99.959|7|126
San Carlos del Zulia|VE||9.001|-71.927|-4|126
Vilkhivskyi|UA||48.543|39.282|2|126
Rafaḩ|PS||31.297|34.244|2|126
Ampang|MY||3.15|101.767|8|126
Altamira|BR||-3.203|-52.206|-3|126
Guntakal|IN||15.171|77.362|5.5|126
Ālā'ĕr|CN||40.542|81.266|6|126
Santa Clara|US|CA|37.354|-121.955|-8|126
Pithampur|IN||22.602|75.696|5.5|126
Paseh|ID||-7.068|107.794|7|126
Mothīhāri|IN||26.649|84.917|5.5|126
Koganei|JP||35.7|139.511|9|126
Retiro|ES||40.413|-3.683|1|126
Nossa Senhora de Fátima|CN||22.208|113.548|8|126
Sunset Park|US|NY|40.645|-74.012|-5|126
Topeka|US|KS|39.048|-95.678|-6|126
Orléans|CA||45.457|-75.504|-5|126
Paek'ak|KP||39.463|125.606|9|126
Huicheng|CN||23.038|116.29|8|126
Puerto Ayacucho|VE||5.66|-67.583|-4|126
Gashua|NG||12.874|11.041|1|126
Les Cayes|HT||18.192|-73.749|-5|126
Salerno|IT||40.675|14.793|1|126
Savannakhet|LA||16.57|104.762|7|126
Munūf|EG||30.466|30.932|2|126
Watford|GB||51.655|-0.396|0|126
Giresun|TR||40.917|38.387|3|126
Xiazhen|CN||34.802|117.112|8|126
Torbat-e Ḩeydarīyeh|IR||35.274|59.219|3.5|126
Chaeryŏng-ni|KP||38.736|125.231|9|126
Kastamonu|TR||41.378|33.775|3|126
Kanhangad|IN||12.308|75.106|5.5|126
‘Ajlūn|JO||32.333|35.753|3|126
Derince|TR||40.757|29.815|3|125
Sukawati|ID||-8.491|115.046|8|125
Jagdalpur|IN||19.081|82.021|5.5|125
Kuopio|FI||62.892|27.677|2|125
Bang Sue|TH||13.811|100.531|7|125
Mailsi|PK||29.801|72.174|5|125
Los Ángeles|CL||-37.47|-72.354|-4|125
Haimen|CN||23.193|116.612|8|125
Karabük|TR||41.205|32.628|3|125
Ntuzuma|ZA||-29.739|30.949|2|125
Tsuruoka|JP||38.722|139.822|9|125
Saint Peters|GB||51.367|1.417|0|125
Barbacena|BR||-21.226|-43.774|-3|125
Uruma|JP||26.376|127.859|9|125
Debre Tabor|ET||11.85|38.017|3|125
Sakiet ed Daier|TN||34.794|10.806|1|125
Nzega|TZ||-4.217|33.183|3|125
Abilene|US|TX|32.449|-99.733|-6|125
Ban Samae Dam|TH||13.59|100.387|7|125
Shahecheng|CN||36.938|114.506|8|125
Kumbo|CM||6.2|10.667|1|125
Ottawa South|CA||45.392|-75.687|-5|125
Willemstad|CW||12.122|-68.886|-4|125
Bălţi|MD||47.763|27.929|2|125
Dokri|PK||27.374|68.097|5|125
Tyoply Stan|RU||55.62|37.493|3|125
Az Zulfī|SA||26.299|44.815|3|125
Sultan Kudarat|PH||7.229|124.258|8|125
Bet Shemesh|IL||31.731|34.993|2|125
Jagādhri|IN||30.167|77.304|5.5|125
Huixquilucan|MX||19.36|-99.35|-6|125
Semnan|IR||35.577|53.392|3.5|125
León|ES||42.6|-5.57|1|125
San Francisco de Macorís|DO||19.294|-70.253|-4|125
Yushu|CN||44.828|126.541|8|125
Yuanlin|TW||23.957|120.576|8|125
Santa Tecla|SV||13.677|-89.283|-6|125
Guarapari|BR||-20.672|-40.502|-3|125
Ciudad Valles|MX||21.996|-99.011|-6|125
Ouahigouya|BF||13.577|-2.418|0|125
Poblacion|PH||14.379|121.025|8|125
Kashihara-shi|JP||34.509|135.793|9|125
Ashmūn|EG||30.297|30.976|2|124
Ağrı|TR||39.715|43.04|3|124
Leeuwarden|NL||53.203|5.81|1|124
Bến Tre|VN||10.241|106.376|7|124
Monza|IT||45.58|9.272|1|124
New Mirpur City|PK||33.148|73.752|5|124
Ji Paraná|BR||-10.885|-61.952|-4|124
Chía|CO||4.859|-74.059|-5|124
Olanchito|HN||15.481|-86.574|-6|124
Koreatown|US|CA|34.058|-118.301|-8|124
Targówek|PL||52.292|21.048|1|124
Lecheng|CN||25.128|113.35|8|124
Nancun|CN||36.533|120.134|8|124
Marand|IR||38.433|45.775|3.5|124
As Sinbillāwayn|EG||30.883|31.463|2|124
Crawley|GB||51.113|-0.183|0|124
Rudnyy|KZ||52.972|63.111|5|124
Magangué|CO||9.242|-74.755|-5|124
Itaguaí|BR||-22.852|-43.775|-3|124
Bemowo|PL||52.255|20.908|1|124
Metz|FR||49.119|6.173|1|124
Jiupu|CN||41.067|122.95|8|124
Dārjiling|IN||27.033|88.267|5.5|124
Baoshan|CN||46.575|131.393|8|124
Salvaleón de Higüey|DO||18.615|-68.708|-4|124
São Mateus|BR||-18.72|-39.859|-3|124
Butanta|BR||-23.57|-46.726|-3|124
Thaton|MM||16.919|97.37|6.5|124
Budapest III. kerület|HU||47.542|19.045|1|124
Kurichchi|IN||10.961|76.974|5.5|124
Lumajang|ID||-8.133|113.225|7|124
Ise|JP||34.483|136.7|9|124
Hagonoy|PH||14.834|120.733|8|124
Uruguaiana|BR||-29.755|-57.088|-3|123
Samandağ|TR||36.08|35.976|3|123
Caraguatatuba|BR||-23.62|-45.413|-3|123
Itaituba|BR||-4.276|-55.984|-3|123
Pinsk|BY||52.122|26.067|3|123
Telde|ES||27.992|-15.419|0|123
Indramayu|ID||-6.326|108.32|7|123
Relizane|DZ||35.737|0.556|1|123
Bordj el Kiffan|DZ||36.749|3.192|1|123
Manas|KG||40.945|72.993|6|123
Kirishima|JP||31.741|130.763|9|123
Orizaba|MX||18.852|-97.1|-6|123
Bento Gonçalves|BR||-29.171|-51.519|-3|123
Luoyang|CN||23.162|114.273|8|123
Toba Tek Singh|PK||30.971|72.483|5|123
Bragança|BR||-1.054|-46.766|-3|123
Honmachi|JP||32.504|130.6|9|123
Wolfsburg|DE||52.425|10.781|1|123
Niihama|JP||33.96|133.305|9|123
Jiaohe|CN||43.721|127.335|8|123
Tsaritsyno|RU||55.625|37.65|3|123
Dos Hermanas|ES||37.283|-5.921|1|123
Ajapnyak|AM||40.199|44.471|4|123
Tabuk|PH||17.474|121.468|8|123
Tabuk|PH||17.408|121.278|8|123
Dam Dam|IN||22.633|88.423|5.5|123
Hoima|UG||1.433|31.352|3|123
Alagoinhas|BR||-12.136|-38.419|-3|123
Az Zubayr|IQ||30.392|47.702|3|123
Schöneberg|DE||52.498|13.344|1|123
Beppu|JP||33.279|131.498|9|123
Hardoī|IN||27.395|80.132|5.5|123
Behbahān|IR||30.596|50.242|3.5|123
Itatiba|BR||-23.006|-46.839|-3|123
Huangzhou|CN||30.45|114.8|8|123
Sheepshead Bay|US|NY|40.591|-73.945|-5|123
Puruliya|IN||23.331|86.363|5.5|123
Ubon Ratchathani|TH||15.238|104.849|7|123
Virginia|ZA||-28.104|26.866|2|123
Brits|ZA||-25.635|27.78|2|122
Barretos|BR||-20.557|-48.568|-3|122
Recklinghausen|DE||51.614|7.197|1|122
Xiulin|CN||29.717|112.4|8|122
Zhoucun|CN||36.817|117.817|8|122
Cherkessk|RU||44.224|42.046|3|122
Haveli Lakha|PK||30.451|73.694|5|122
Maastricht|NL||50.848|5.689|1|122
Amherst|US|NY|42.978|-78.8|-5|122
Igarassu|BR||-7.834|-34.906|-3|122
Tekirdağ|TR||40.978|27.511|3|122
Shahr-e Ṣadrā|IR||29.8|52.502|3.5|122
Victorville|US|CA|34.536|-117.291|-8|122
Burton upon Trent|GB||52.807|-1.643|0|122
Calumpit|PH||14.916|120.766|8|122
Lat Phrao|TH||13.803|100.607|7|122
Livoberezhnyi|UA||47.109|37.643|2|122
Göttingen|DE||51.534|9.932|1|122
Titiwangsa|MY||3.178|101.703|8|122
Phasi Charoen|TH||13.715|100.437|7|122
Veshnyaki|RU||55.724|37.82|3|122
Presnenskiy|RU||55.759|37.558|3|122
Zābol|IR||31.031|61.495|3.5|122
Kaya|BF||13.088|-1.084|0|122
Xiangcheng|CN||25.467|100.562|8|122
Dharmavaram|IN||14.414|77.72|5.5|122
Gokalpur|IN||28.703|77.29|5.5|122
Ādīgrat|ET||14.277|39.462|3|122
Kotamobagu|ID||0.742|124.312|8|122
Carora|VE||10.173|-70.081|-4|122
Vallejo|US|CA|38.104|-122.257|-8|122
Bhadreswar|IN||22.824|88.338|5.5|122
Dorūd|IR||33.492|49.062|3.5|122
Bern|CH||46.948|7.447|1|122
San Pedro de la Paz|CL||-36.839|-73.1|-4|122
Nagaon|IN||26.35|92.667|5.5|122
Lahti|FI||60.983|25.662|2|122
Vejalpur|IN||22.69|73.563|5.5|122
Longshui|CN||29.566|105.762|8|122
Siracusa|IT||37.075|15.287|1|122
Mubende|UG||0.558|31.395|3|122
Stara Zagora|BG||42.432|25.643|2|122
Ondjiva|AO||-17.067|15.733|1|122
Alberton|ZA||-26.268|28.122|2|122
Gràcia|ES||41.402|2.156|1|122
Chikmagalūr|IN||13.322|75.774|5.5|121
Ekibastuz|KZ||51.724|75.323|5|121
Algeciras|ES||36.133|-5.451|1|121
Lafayette|US|LA|30.224|-92.02|-6|121
Lianhe|CN||47.133|129.274|8|121
Chico|US|CA|39.728|-121.837|-8|121
Bhadrak|IN||21.054|86.516|5.5|121
North Stamford|US|CT|41.138|-73.543|-5|121
Bergamo|IT||45.696|9.667|1|121
Ruse|BG||43.849|25.953|2|121
Sawai Madhopur|IN||26.023|76.344|5.5|121
Chơn Thành|VN||11.428|106.635|7|121
Ambikāpur|IN||23.119|83.195|5.5|121
Apalit|PH||14.953|120.77|8|121
Hartford|US|CT|41.764|-72.685|-5|121
Bukittinggi|ID||-0.309|100.371|7|121
Dolisie|CG||-4.198|12.667|1|121
Zyuzino|RU||55.656|37.568|3|121
Sorriso|BR||-12.545|-55.711|-4|121
Ejido|VE||8.547|-71.241|-4|121
Berkeley|US|CA|37.872|-122.273|-8|121
Xilin Hot|CN||43.967|116.033|8|121
Plaridel|PH||14.887|120.857|8|121
West Palm Beach|US|FL|26.715|-80.053|-5|121
Kashiwara|JP||34.45|135.767|9|121
Ikoma|JP||34.683|135.7|9|121
Heilbronn|DE||49.14|9.221|1|121
El Mourouj|TN||36.714|10.21|1|121
Ţūz Khūrmātū|IQ||34.888|44.633|3|121
Trento|IT||46.068|11.121|1|121
Shahdad Kot|PK||27.847|67.907|5|121
Catchiungo|AO||-12.566|16.226|1|121
Ingolstadt|DE||48.765|11.424|1|121
Toa Payoh New Town|SG||1.336|103.85|8|121
Guará|BR||-15.81|-47.972|-3|121
Lichuan|CN||30.3|108.85|8|121
Bukit Bintang|MY||3.147|101.71|8|121
Fengcheng|CN||40.454|124.072|8|121
La Concepción|VE||10.619|-71.838|-4|120
Ulm|DE||48.398|9.992|1|120
Mandoli|IN||28.703|77.31|5.5|120
San Carlos|VE||9.664|-68.587|-4|120
Włocławek|PL||52.648|19.068|1|120
Allentown|US|PA|40.608|-75.49|-5|120
Satara|IN||17.686|73.993|5.5|120
Bao'an Centre|CN||22.58|113.916|8|120
Charsadda|PK||34.148|71.741|5|120
Fernando de la Mora|PY||-25.339|-57.522|-3|120
Chūru|IN||28.304|74.967|5.5|120
Perugia|IT||43.112|12.389|1|120
Gangāpur|IN||26.472|76.717|5.5|120
Zhujing|CN||30.901|121.16|8|120
Bồ Đề|VN||21.056|105.867|7|120
Guelma|DZ||36.462|7.426|1|120
International City|AE||25.164|55.41|4|120
Dubai Marina|AE||25.085|55.146|4|120
Zhaoyuan|CN||37.365|120.41|8|120
Nabatîyé et Tahta|LB||33.379|35.484|2|120
Rustaq|OM||23.391|57.424|4|120
Solntsevo|RU||55.637|37.381|3|120
Orekhovo-Zuyevo|RU||55.812|38.992|3|120
Gereida|SD||11.275|25.14|2|120
Cabudwaaq|SO||6.246|46.225|3|120
Cheremushky|UA||46.433|30.712|2|120
Madhyapur Thimi|NP||27.681|85.388|5.75|120
Saint-Louis-de-Terrebonne|CA||45.702|-73.787|-5|120
Evansville|US|IN|37.975|-87.556|-6|120
Bonon|CI||6.927|-6.049|0|120
Bottrop|DE||51.524|6.928|1|120
Ghotki|PK||28.004|69.316|5|120
Kwekwe|ZW||-18.928|29.815|2|120
Malindi|KE||-3.218|40.117|3|120
Ban I Chang|TH||13.711|99.896|7|120
Rize|TR||41.021|40.522|3|120
Almirante Tamandaré|BR||-25.325|-49.31|-3|120
Palm Bay|US|FL|28.034|-80.589|-5|120
Salto|BR||-23.201|-47.287|-3|120
Ann|MM||19.795|94.048|6.5|120
Leiden|NL||52.158|4.493|1|120
Thon Buri|TH||13.725|100.485|7|120
Ajax|CA||43.85|-79.033|-5|120
Bergedorf|DE||53.485|10.229|1|120
Sambrial|PK||32.478|74.353|5|120
Pescara|IT||42.458|14.203|1|120
Modakeke|NG||7.383|4.26|1|120
Nobeoka|JP||32.583|131.667|9|120
Silang|PH||14.216|120.971|8|119
Amanfrom|GH||5.535|-0.398|0|119
Moḩammad Shahr|IR||35.763|50.917|3.5|119
Īz̄eh|IR||31.83|49.868|3.5|119
Nazilli|TR||37.916|28.322|3|119
Daitō|JP||34.714|135.62|9|119
Hòa Cường|VN||16.043|108.182|7|119
Lira|UG||2.25|32.9|3|119
Toledo|BR||-24.714|-53.743|-3|119
Pforzheim|DE||48.884|8.699|1|119
Salihli|TR||38.483|28.148|3|119
Arabkir|AM||40.206|44.504|4|119
Port Dickson|MY||2.525|101.797|8|119
Berkane|MA||34.92|-2.32|1|119
Dordrecht|NL||51.81|4.674|1|119
Battambang|KH||13.103|103.198|7|119
Offenbach|DE||50.101|8.766|1|119
Arapongas|BR||-23.419|-51.424|-3|119
Kitami|JP||43.803|143.891|9|119
Vĩnh Yên|VN||21.309|105.605|7|119
Madhavaram|IN||13.148|80.231|5.5|119
Cagua|VE||10.186|-67.459|-4|119
Fujairah|AE||25.116|56.341|4|119
Mandimba|MZ||-14.352|35.651|2|119
Reykjavík|IS||64.135|-21.895|0|119
Dohad|IN||22.833|74.26|5.5|119
Cheltenham|GB||51.9|-2.08|0|119
Huaraz|PE||-9.526|-77.529|-5|119
Santa Coloma de Gramenet|ES||41.452|2.208|1|119
Piraquara|BR||-25.442|-49.068|-3|119
Barshi|IN||18.235|75.693|5.5|119
Lhasa|CN||29.65|91.1|8|119
Bắc Quang|VN||22.483|104.867|7|119
Xunchang|CN||28.454|104.715|8|119
Hưng Yên|VN||20.646|106.051|7|119
Miramar|MX||22.361|-97.9|-6|119
Bremerhaven|DE||53.554|8.576|1|119
Queenstown|ZA||-31.898|26.875|2|119
Nanbin|CN||29.999|108.109|8|119
Bandar-e Anzalī|IR||37.473|49.458|3.5|119
Khlong Luang|TH||14.065|100.646|7|119
Ādilābād|IN||19.672|78.536|5.5|119
Fargo|US|ND|46.877|-96.79|-6|119
Brugge|BE||51.209|3.224|1|119
Jhunjhunūn|IN||28.126|75.398|5.5|118
Iguala de la Independencia|MX||18.345|-99.541|-6|118
Sarandi|BR||-23.444|-51.874|-3|118
Senador Canedo|BR||-16.708|-49.093|-3|118
Zomba|MW||-15.386|35.319|2|118
Sepatan|ID||-6.119|106.575|7|118
Malita|PH||6.415|125.612|8|118
Zielona Góra|PL||51.935|15.506|1|118
Luodian|CN||31.416|121.334|8|118
Jetpur|IN||21.755|70.623|5.5|118
Tsentralno-Miskyi|UA||48.302|38.032|2|118
Uppal Kalan|IN||17.406|78.559|5.5|118
Maghāghah|EG||28.648|30.841|2|118
Pita Kotte|LK||6.891|79.901|5.5|118
Guiguinto|PH||14.833|120.883|8|118
Gudivāda|IN||16.435|80.996|5.5|118
Setúbal|PT||38.524|-8.888|0|118
Torrejón de Ardoz|ES||40.455|-3.47|1|118
Aizu-Wakamatsu|JP||37.491|139.945|9|118
Bama|NG||11.521|13.69|1|118
Ilobu|NG||7.839|4.487|1|118
Manolo Fortich|PH||8.37|124.864|8|118
Kiến An|VN||20.805|106.626|7|118
Jandira|BR||-23.527|-46.903|-3|118
Guaratinguetá|BR||-22.816|-45.193|-3|118
San Rafael|AR||-34.615|-68.332|-3|118
Shaoshan|CN||27.917|112.517|8|118
Troparëvo|RU||55.656|37.485|3|118
Nghi Xuân|VN||18.658|105.752|7|118
Bārān|IN||25.1|76.517|5.5|118
Narmadapuram|IN||22.747|77.727|5.5|118
Amreli|IN||21.6|71.212|5.5|118
Nakhon Pathom|TH||13.82|100.044|7|118
Manfalūţ|EG||27.313|30.97|2|118
Kakegawa|JP||34.767|138.017|9|118
Handa|JP||34.883|136.933|9|118
Wushan|CN||31.077|109.876|8|118
Friedrichshain|DE||52.516|13.455|1|118
Abomey|BJ||7.183|1.991|1|118
Sokodé|TG||8.983|1.133|0|118
Araguari|BR||-18.647|-48.187|-3|118
Tarnów|PL||50.014|20.987|1|118
Bangkok Noi|TH||13.763|100.478|7|118
Jalingo|NG||8.894|11.36|1|118
Raposo Tavares|BR||-23.592|-46.786|-3|118
Saanich|CA||48.55|-123.369|-8|118
Ibanda|UG||-0.134|30.496|3|118
Bairro da Penha|BR||-23.368|-46.311|-3|118
Nyíregyháza|HU||47.955|21.717|1|118
Sano|JP||36.317|139.583|9|118
Karatsu|JP||33.443|129.97|9|118
Achinsk|RU||56.268|90.501|7|118
Pudukkottai|IN||10.381|78.821|5.5|118
Shunyi|CN||40.122|116.648|8|118
Rotherham|GB||53.43|-1.357|0|118
Ciudad de Villa de Álvarez|MX||19.267|-103.738|-6|118
Rouiba|DZ||36.738|3.281|1|118
Banyuwangi|ID||-8.232|114.358|7|118
Tebingtinggi|ID||3.329|99.162|7|118
Tigwav|HT||18.431|-72.865|-5|118
Narasaraopet|IN||16.235|80.049|5.5|117
Lisala|CD||2.151|21.517|1|117
Badin|PK||24.656|68.837|5|117
Banfora|BF||10.641|-4.753|0|117
Punta Arenas|CL||-53.163|-70.909|-3|117
Kadoma|ZW||-18.333|29.915|2|117
Midsayap|PH||7.191|124.53|8|117
Pyin Oo Lwin|MM||22.035|96.457|6.5|117
Clearwater|US|FL|27.966|-82.8|-5|117
Himamaylan|PH||10.099|122.871|8|117
Independence|US|MO|39.091|-94.416|-6|117
Heroica Guaymas|MX||27.92|-110.899|-7|117
Kedungwuni|ID||-6.97|109.648|7|117
Ilebo|CD||-4.331|20.586|2|117
Kristiansand|NO||58.147|7.996|1|117
Longjing|CN||42.771|129.423|8|117
Kroonstad|ZA||-27.65|27.235|2|117
Remscheid|DE||51.18|7.192|1|117
Billings|US|MT|45.783|-108.501|-7|117
Möng Yang|MM||21.848|99.677|6.5|117
Umuarama|BR||-23.766|-53.325|-3|117
Čačak|RS||43.891|20.35|1|117
Ann Arbor|US|MI|42.278|-83.741|-5|117
Los Baños|PH||14.17|121.242|8|117
Duekoué|CI||6.742|-7.349|0|117
Higashikurume|JP||35.752|139.512|9|117
Rishra|IN||22.724|88.346|5.5|117
Pinhais|BR||-25.445|-49.193|-3|117
Kyzyl|RU||51.711|94.438|7|117
Cadiz|ES||36.527|-6.289|1|117
Dąbrowa Górnicza|PL||50.334|19.205|1|117
Fāqūs|EG||30.728|31.797|2|117
Tacurong|PH||6.692|124.676|8|117
Hōfu|JP||34.05|131.567|9|117
Gabela|AO||-10.851|14.38|1|117
Serangoon|SG||1.363|103.897|8|117
Serangoon New Town|SG||1.351|103.871|8|117
Funza|CO||4.716|-74.212|-5|117
Merauke|ID||-8.5|140.406|9|117
Baripāda|IN||21.935|86.729|5.5|117
Kōnosu|JP||36.069|139.517|9|117
Soreang|ID||-7.033|107.518|7|117
Smolyanskyi|UA||48.014|37.736|2|117
Dinaig|PH||7.17|124.208|8|117
Manp’o|KP||41.155|126.289|9|117
Muktsar|IN||30.474|74.517|5.5|117
El Monte|US|CA|34.069|-118.028|-8|117
Forlì|IT||44.222|12.041|1|117
Azamgarh|IN||26.068|83.184|5.5|117
Santa Maria|BR||-16.031|-48.029|-3|117
Masaka|UG||-0.334|31.734|3|117
Cờ Đỏ|VN||10.094|105.429|7|117
Taldykorgan|KZ||45.016|78.374|5|117
Moncloa-Aravaca|ES||40.435|-3.732|1|117
Gulin|CN||28.042|105.81|8|117
Al Majaz|AE||25.324|55.388|4|117
Thung Khru|TH||13.628|100.51|7|116
Barnāla|IN||30.375|75.549|5.5|116
Yelahanka|IN||13.101|77.596|5.5|116
Pattaya|TH||12.933|100.883|7|116
Chittorgarh|IN||24.89|74.624|5.5|116
Chenggu|CN||33.149|107.326|8|116
Harlem|US|NY|40.808|-73.945|-5|116
Orléans|FR||47.902|1.904|1|116
Rouen|FR||49.443|1.099|1|116
Tinsukia|IN||27.489|95.36|5.5|116
Westminster|US|CO|39.837|-105.037|-7|116
Dasha|CN||23.11|113.442|8|116
Yakeshi|CN||49.283|120.733|8|116
Ipiranga|BR||-23.6|-46.616|-3|116
Makumbako|TZ||-8.85|34.833|3|116
Khargone|IN||21.823|75.614|5.5|116
Mariara|VE||10.295|-67.718|-4|116
Digos|PH||6.75|125.357|8|116
Tshilenge|CD||-10.967|22.9|2|116
Aïn Beïda|DZ||35.796|7.393|1|116
Shahre Jadide Andisheh|IR||35.68|51.019|3.5|116
Andīsheh|IR||35.747|51.277|3.5|116
Alcobendas|ES||40.547|-3.642|1|116
Kissidougou|GN||9.185|-10.1|0|116
San Tung Chung Hang|HK||22.279|113.943|8|116
Taganskiy|RU||55.733|37.667|3|116
Round Rock|US|TX|30.508|-97.679|-6|116
Noginsk|RU||55.865|38.449|3|116
Tinaquillo|VE||9.919|-68.305|-4|116
Wilmington|US|NC|34.236|-77.946|-5|116
Cavite City|PH||14.484|120.899|8|116
Campo Grande|BR||-23.675|-46.688|-3|116
East Harlem|US|NY|40.795|-73.942|-5|116
Formosa|BR||-15.537|-47.334|-3|116
Tandil|AR||-37.329|-59.137|-3|116
Zoetermeer|NL||52.057|4.493|1|116
São Gonçalo do Amarante|BR||-5.793|-35.329|-3|116
Sri Jayewardenepura Kotte|LK||6.883|79.907|5.5|116
Nasushiobara|JP||36.977|140.066|9|116
Catanduva|BR||-21.138|-48.973|-3|116
Várzea Paulista|BR||-23.211|-46.828|-3|116
Baisha|CN||29.062|106.119|8|116
Banī Mazār|EG||28.495|30.805|2|116
Taunsa|PK||30.704|70.651|5|116
Urasoe|JP||26.259|127.73|9|116
Santana|BR||-23.49|-46.639|-3|116
Yelets|RU||52.614|38.509|3|116
Suan Luang|TH||13.73|100.651|7|116
Parla|ES||40.236|-3.768|1|116
Mỹ Hào|VN||20.917|106.083|7|116
Anliu|CN||23.698|115.68|8|116
Ribeirão Pires|BR||-23.711|-46.413|-3|116
Recanto das Emas|BR||-15.909|-48.064|-3|116
Chunga|ZM||-15.317|28.269|2|116
Novo-Peredelkino|RU||55.645|37.336|3|116
Baidyabāti|IN||22.785|88.326|5.5|116
Okigwe|NG||5.829|7.351|1|115
Ar Rifā‘|BH||26.13|50.555|3|115
Uzhhorod|UA||48.624|22.295|2|115
Kasese|UG||0.183|30.083|3|115
Lengshuijiang|CN||27.688|111.429|8|115
Tianfu|CN||37.264|122.052|8|115
Arvada|US|CO|39.803|-105.087|-7|115
Otaru|JP||43.189|141.002|9|115
Tayabas|PH||14.026|121.593|8|115
Inkisi|CD||-5.131|15.054|1|115
Iriga City|PH||13.432|123.412|8|115
Vacoas|MU||-20.298|57.478|4|115
Beaumont|US|TX|30.086|-94.102|-6|115
Vlorë|AL||40.47|19.484|1|115
Sanxia|TW||24.934|121.371|8|115
Provo|US|UT|40.234|-111.659|-7|115
Bastī|IN||26.788|82.716|5.5|115
Peoria|US|IL|40.694|-89.589|-6|115
Ezeiza|AR||-34.854|-58.525|-3|115
Lasnamäe|EE||59.434|24.86|2|115
Xiva|UZ||41.386|60.364|5|115
Amasya|TR||40.653|35.833|3|115
Mendoza|AR||-32.889|-68.846|-3|115
Balkh|AF||36.756|66.897|4.5|115
Mingshui|CN||36.717|117.5|8|115
Vila Medeiros|BR||-23.489|-46.578|-3|115
Phong Điền|VN||16.583|107.364|7|115
Wang Thonglang|TH||13.785|100.612|7|115
Carlsbad|US|CA|33.158|-117.351|-8|115
Mandera|KE||3.937|41.857|3|115
Qiaotou|CN||36.935|101.674|8|115
Gyumri|AM||40.793|43.846|4|115
Silopi|TR||37.244|42.463|3|115
Gangavati|IN||15.431|76.529|5.5|115
Ambur|IN||12.792|78.716|5.5|115
Gorzów Wielkopolski|PL||52.734|15.225|1|115
Simões Filho|BR||-12.784|-38.404|-3|115
Giridih|IN||24.186|86.309|5.5|115
Phool Nagar|PK||31.202|73.949|5|115
Quezon|PH||7.73|125.099|8|115
Aryanah|TN||36.86|10.193|1|114
Tungipara|BD||22.9|89.903|6|114
Ichinoseki|JP||38.917|141.133|9|114
Khenchela|DZ||35.436|7.143|1|114
Khon Kaen|TH||16.447|102.833|7|114
Odessa|US|TX|31.846|-102.368|-6|114
Catalão|BR||-18.166|-47.946|-3|114
Tando Muhammad Khan|PK||25.124|68.537|5|114
Springfield|US|IL|39.802|-89.644|-6|114
Somaroboro|ZA||-25.346|28.834|2|114
Guadalajara de Buga|CO||3.901|-76.298|-5|114
Pamanukan|ID||-6.284|107.811|7|114
Codó|BR||-4.455|-43.886|-3|114
Pardīs|IR||35.747|51.812|3.5|114
Pleiku|VN||13.983|108.0|7|114
Downey|US|CA|33.94|-118.133|-8|114
Lower Hutt|NZ||-41.217|174.917|12|114
Yuyao|CN||30.05|121.149|8|114
Rānyah|IQ||36.255|44.882|3|114
Hatsukaichi|JP||34.35|132.333|9|114
Tung Chung|HK||22.288|113.942|8|114
Salto|UY||-31.388|-57.96|-3|114
Siirt|TR||37.929|41.941|3|114
Korolyov|UA||50.245|28.7|2|114
Zhaozhou|CN||45.706|125.266|8|114
Villa Lugano|AR||-34.679|-58.473|-3|114
Ochakovo-Matveyevskoye|RU||55.684|37.447|3|114
Punta Cardón|VE||11.658|-70.215|-4|114
Akishima|JP||35.721|139.38|9|114
Chililabombwe|ZM||-12.365|27.823|2|114
Rivière-des-Prairies–Pointe-aux-Trembles|CA||45.641|-73.585|-5|114
Worthing|GB||50.818|-0.375|0|114
Navojoa|MX||27.071|-109.443|-7|114
Offa|NG||8.149|4.721|1|114
Tobolsk|RU||58.198|68.255|5|114
Tōkai|JP||35.023|136.909|9|114
Wardha|IN||20.739|78.598|5.5|114
Wansheng|CN||28.963|106.928|8|114
Pattoki|PK||31.02|73.853|5|114
Eunápolis|BR||-16.378|-39.58|-3|114
Wayaobu|CN||37.136|109.66|8|114
Hikone|JP||35.25|136.25|9|114
Nagahama|JP||35.383|136.267|9|114
Pingshan|CN||22.994|114.713|8|114
Songyuan|CN||45.129|124.828|8|114
Maba|CN||24.684|113.598|8|114
Fujimino|JP||35.902|139.525|9|114
Doncaster|GB||53.523|-1.131|0|114
Bình Thủy|VN||10.074|105.74|7|114
Dumaguete|PH||9.306|123.308|8|114
Budapest XIII. kerület|HU||47.53|19.081|1|114
Nippes|DE||50.965|6.953|1|113
Jaén|ES||37.769|-3.79|1|113
Chengqiao|CN||31.631|121.393|8|113
Chorzów|PL||50.306|18.974|1|113
Porz am Rhein|DE||50.886|7.058|1|113
Louga|SN||15.619|-16.224|0|113
Elmhurst|US|NY|40.736|-73.878|-5|113
Hoàng Mai|VN||19.268|105.716|7|113
Kamsar|GN||10.65|-14.617|0|113
Itabira|BR||-19.619|-43.227|-3|113
Yaritagua|VE||10.081|-69.124|-4|113
Shahdadpur|PK||25.925|68.623|5|113
Khwisero|KE||0.171|34.595|3|113
Costa Mesa|US|CA|33.641|-117.919|-8|113
Jauharabad|PK||32.29|72.282|5|113
Miami Gardens|US|FL|25.942|-80.246|-5|113
Chesterfield|GB||53.25|-1.417|0|113
North Peoria|US|IL|40.718|-89.584|-6|113
Shchyolkovo|RU||55.925|37.972|3|113
Al Fashn|EG||28.823|30.899|2|113
Fairfield|US|CA|38.249|-122.04|-8|113
Guanabacoa|CU||23.125|-82.301|-5|113
Hammanskraal|ZA||-25.409|28.287|2|113
Ōshū|JP||39.139|141.168|9|113
Taourirt|MA||34.407|-2.897|1|113
Paulo Afonso|BR||-9.406|-38.215|-3|113
Ţalkhā|EG||31.054|31.378|2|113
Neili|TW||24.973|121.261|8|113
Vihari|PK||30.044|72.356|5|113
Taonan|CN||45.333|122.785|8|113
Youkaichi|JP||35.116|136.198|9|113
Kazo|JP||36.117|139.6|9|113
Santa Lucía Cotzumalguapa|GT||14.335|-91.023|-6|113
Jönköping|SE||57.781|14.156|1|113
City of Port Phillip|AU||-37.834|144.938|10|113
Tadepalligudem|IN||16.815|81.527|5.5|113
Haikou|CN||24.78|102.575|8|113
Lansing|US|MI|42.733|-84.556|-5|113
Chanduasi|IN||28.452|78.783|5.5|113
Bagaha|IN||27.099|84.09|5.5|113
Nefteyugansk|RU||61.1|72.603|5|113
Reutlingen|DE||48.491|9.204|1|113
Bushwick|US|NY|40.694|-73.919|-5|113
Upata|VE||8.016|-62.406|-4|113
Shaowu|CN||27.341|117.483|8|113
Mengmao|CN||24.001|97.865|8|113
Tangará da Serra|BR||-14.619|-57.486|-4|113
Lawang|ID||-7.835|112.695|7|113
Itacoatiara|BR||-3.143|-58.444|-4|113
Bouskoura|MA||33.45|-7.652|1|113
Satu Mare|RO||47.799|22.863|2|112
Cubatão|BR||-23.895|-46.425|-3|112
Kaiyuan|CN||42.533|124.04|8|112
Kisii|KE||-0.682|34.767|3|112
Petržalka|SK||48.123|17.129|1|112
Kāzerūn|IR||29.619|51.654|3.5|112
Ermelino Matarazzo|BR||-23.495|-46.474|-3|112
Achalpur|IN||21.257|77.51|5.5|112
Guanare|VE||9.039|-69.734|-4|112
Wuzhishan|CN||18.782|109.501|8|112
Gravesend|US|NY|40.598|-73.965|-5|112
Rochester|US|MN|44.022|-92.47|-6|112
Gondal|IN||21.961|70.803|5.5|112
Chichawatni|PK||30.53|72.692|5|112
Farīdpur|BD||23.606|89.841|6|112
Apopa|SV||13.807|-89.179|-6|112
Carmona|PH||14.313|121.058|8|112
Laoag|PH||18.198|120.596|8|112
Elgin|US|IL|42.037|-88.281|-6|112
Dharashiv|IN||18.182|76.039|5.5|112
Xigang|CN||38.553|106.348|8|112
Chóngfú|CN||30.531|120.431|8|112
Taipa|MO||22.156|113.557|8|112
Port Blair|IN||11.666|92.746|5.5|112
Minatitlán|MX||18.0|-94.557|-6|112
Esuk Oron|NG||4.803|8.253|1|112
Atbara|SD||17.702|33.986|2|112
Vicenza|IT||45.547|11.547|1|112
Ciudad Guzmán|MX||19.704|-103.464|-6|112
Ballarat|AU||-37.566|143.85|10|112
Tocoa|HN||15.683|-86.0|-6|112
West Jordan|US|UT|40.61|-111.939|-7|112
Passos|BR||-20.719|-46.61|-3|112
Bagalkot|IN||16.187|75.696|5.5|112
Lomas de Zamora|AR||-34.757|-58.403|-3|112
Yeoju|KR||37.296|127.634|9|112
Dūmā|SY||33.572|36.403|3|112
Winterthur|CH||47.506|8.724|1|112
Novokuybyshevsk|RU||53.097|49.94|4|112
Bou Saâda|DZ||35.209|4.174|1|112
Marituba|BR||-1.355|-48.342|-3|112
Abnūb|EG||27.269|31.152|2|112
Qūchān|IR||37.106|58.51|3.5|112
Kuningan|ID||-6.976|108.483|7|112
Suriāpet|IN||17.141|79.62|5.5|112
Kandy|LK||7.291|80.634|5.5|112
Zefta|EG||30.714|31.244|2|112
Nova Lima|BR||-19.986|-43.847|-3|112
Bangaon|IN||23.046|88.831|5.5|112
Araxá|BR||-19.593|-46.941|-3|112
Inglewood|US|CA|33.962|-118.353|-8|112
Kilis|TR||36.716|37.115|3|112
Conselheiro Lafaiete|BR||-20.66|-43.786|-3|112
Terrebonne|CA||45.7|-73.647|-5|112
Resende|BR||-22.469|-44.447|-3|112
Kyimyindine|MM||16.809|96.124|6.5|112
Set Ka Lay|MM||16.814|96.114|6.5|112
Chelmsford|GB||51.736|0.47|0|112
Marzahn|DE||52.545|13.57|1|112
Chiquimula|GT||14.801|-89.546|-6|112
Cileunyi|ID||-6.939|107.753|7|111
Ashoknagar Kalyangarh|IN||22.864|88.637|5.5|111
Mongu|ZM||-15.248|23.127|2|111
Mulhouse|FR||47.752|7.329|1|111
Al Fqih Ben Çalah|MA||32.502|-6.688|1|111
Pulilan|PH||14.902|120.849|8|111
Beau Bassin-Rose Hill|MU||-20.233|57.466|4|111
Tuscaloosa|US|AL|33.21|-87.569|-6|111
Sogamoso|CO||5.714|-72.934|-5|111
Sainte-Foy|CA||46.781|-71.292|-5|111
Mbale|UG||1.082|34.175|3|111
São Lourenço da Mata|BR||-8.002|-35.018|-3|111
Montreuil|FR||48.864|2.443|1|111
Terni|IT||42.563|12.643|1|111
Deesa|IN||24.256|72.179|5.5|111
Navadwīp|IN||23.407|88.369|5.5|111
Maran|MY||3.586|102.773|8|111
Nandurbar|IN||21.367|74.241|5.5|111
Kasuga|JP||33.526|130.461|9|111
Nsukka|NG||6.858|7.396|1|111
Nguru|NG||12.877|10.455|1|111
Mabopane|ZA||-25.509|28.064|2|111
Namur|BE||50.467|4.867|1|111
Encheng|CN||22.187|112.304|8|111
Turhal|TR||40.388|36.081|3|111
Gò Vấp|VN||10.817|106.683|7|111
Richardson|US|TX|32.948|-96.73|-6|111
Bokhtar|TJ||37.837|68.778|5|111
Hadejia|NG||12.453|10.041|1|111
Zhuji|CN||29.719|120.242|8|111
Perpignan|FR||42.698|2.895|1|111
Lowell|US|MA|42.633|-71.316|-5|111
Manacapuru|BR||-3.3|-60.621|-4|111
East Independence|US|MO|39.096|-94.355|-6|111
Caen|FR||49.186|-0.359|1|111
Kyivskyi|UA||49.609|34.529|2|111
Borāzjān|IR||29.27|51.219|3.5|111
São Pedro da Aldeia|BR||-22.839|-42.103|-3|111
Yenangyaung|MM||20.465|94.871|6.5|111
Gresham|US|OR|45.498|-122.431|-8|111
Antioch|US|CA|38.005|-121.806|-8|111
Paulínia|BR||-22.761|-47.154|-3|111
Manzini|SZ||-26.499|31.38|2|111
St. John's|CA||47.565|-52.709|-3.5|111
Delicias|ES||41.649|-0.908|1|111
Masindi|UG||1.674|31.715|3|110
Kfar Saba|IL||32.175|34.907|2|110
Matsutō|JP||36.517|136.567|9|110
Cambridge|US|MA|42.375|-71.106|-5|110
Sultānpur|IN||26.258|82.073|5.5|110
Delhi Cantonment|IN||28.6|77.133|5.5|110
Firozpur|IN||30.926|74.613|5.5|110
Bayugan|PH||8.756|125.767|8|110
High Point|US|NC|35.956|-80.005|-5|110
Datun|CN||34.809|116.902|8|110
Manchester|US|NH|42.996|-71.455|-5|110
Bāneh|IR||35.998|45.885|3.5|110
Geylang|SG||1.32|103.887|8|110
Kresek|ID||-6.131|106.38|7|110
Bender|MD||46.832|29.477|2|110
Mbombela|ZA||-25.475|30.969|2|110
Rodenkirchen|DE||50.893|6.995|1|110
Sembawang Estate|SG||1.451|103.829|8|110
Tubarão|BR||-28.467|-49.007|-3|110
Gabès|TN||33.881|10.098|1|110
Orkney|ZA||-26.98|26.673|2|110
Qingnian|CN||36.841|115.711|8|110
Temecula|US|CA|33.494|-117.148|-8|110
Lucapa|AO||-8.419|20.745|1|110
Mendip|GB||51.237|-2.627|0|110
Qal‘at Sukkar|IQ||31.863|46.073|3|110
An Nu‘mānīyah|IQ||32.556|45.413|3|110
Kufa|IQ||32.051|44.44|3|110
Ressano Garcia|MZ||-25.443|31.995|2|110
Noyabrsk|RU||63.193|75.437|5|110
Sengerema|TZ||-2.667|32.65|3|110
Bataysk|RU||47.137|39.757|3|110
Pisa|IT||43.709|10.404|1|110
Linshui|CN||36.425|114.205|8|110
Kamagaya|JP||35.77|140.002|9|110
Sutton Coldfield|GB||52.567|-1.817|0|110
Hailun|CN||47.447|126.925|8|110
Maramag|PH||7.763|125.005|8|110
Kecskemét|HU||46.906|19.691|1|110
Seversk|RU||56.601|84.886|7|110
Ciamis|ID||-7.326|108.353|7|110
Murrieta|US|CA|33.554|-117.214|-8|110
Brovary|UA||50.511|30.791|2|110
Lak Si|TH||13.887|100.579|7|110
Wakefield|GB||53.683|-1.498|0|110
Centennial|US|CO|39.579|-104.877|-7|110
Shilong|CN||23.114|113.847|8|110
Richmond|US|CA|37.936|-122.348|-8|110
Corona|US|NY|40.747|-73.86|-5|110
Thới Lai|VN||10.065|105.559|7|110
Sejoumi|TN||36.756|10.118|1|110
Pandit Deen Dayal Upadhyaya Nagar|IN||25.283|83.12|5.5|110
Dchira El Jihadia|MA||30.373|-9.548|1|110
Didao|CN||45.347|130.837|8|110
Arsuz|TR||36.413|35.89|3|110
Pelabuhanratu|ID||-6.987|106.551|7|110
Marugame|JP||34.283|133.783|9|110
Habikino|JP||34.553|135.591|9|109
Arzamas|RU||55.396|43.838|3|109
Phalaborwa|ZA||-23.943|31.141|2|109
Walthamstow|GB||51.591|-0.021|0|109
Pueblo|US|CO|38.254|-104.609|-7|109
Guaianases|BR||-23.543|-46.411|-3|109
Ijebu-Igbo|NG||6.972|3.999|1|109
Sergiyev Posad|RU||56.312|38.139|3|109
Talisay|PH||10.738|122.967|8|109
San Juan|AR||-31.537|-68.526|-3|109
Sehore|IN||23.2|77.083|5.5|109
Jianchang|CN||27.558|116.64|8|109
Hulan|CN||45.893|126.578|8|109
Matagalpa|NI||12.928|-85.919|-6|109
Khlong Toei|TH||13.71|100.582|7|109
Leninsk-Kuznetsky|RU||54.657|86.174|7|109
Kiryū|JP||36.4|139.333|9|109
Handeni|TZ||-5.433|38.017|3|109
Balombo|AO||-12.354|14.772|1|109
Zhongxiang|CN||31.166|112.583|8|109
Thunder Bay|CA||48.382|-89.25|-5|109
Iwatsuki|JP||35.965|139.696|9|109
Pearland|US|TX|29.564|-95.286|-6|109
Dehui|CN||44.537|125.694|8|109
Pangkalanbuun|ID||-2.683|111.626|7|109
Waterbury|US|CT|41.558|-73.052|-5|109
Greeley|US|CO|40.423|-104.709|-7|109
Boulogne-Billancourt|FR||48.835|2.241|1|109
Warīsān|AE||25.167|55.407|4|109
Kalisz|PL||51.761|18.091|1|109
Baia Mare|RO||47.657|23.568|2|109
Mascara|DZ||35.397|0.14|1|109
Uromi|NG||6.7|6.333|1|109
Katumba|TZ||-9.233|33.617|3|109
Móng Cái|VN||21.525|107.966|7|109
Vila Maria|BR||-23.514|-46.586|-3|109
Kanpur Cantonment|IN||26.459|80.375|5.5|109
Komatsu|JP||36.403|136.451|9|109
West Covina|US|CA|34.069|-117.939|-8|108
Enterprise|US|NV|36.025|-115.242|-8|108
Bānsbāria|IN||22.954|88.401|5.5|108
Girón|CO||7.068|-73.17|-5|108
Baghlān|AF||36.131|68.708|4.5|108
Hanjia|CN||29.295|108.161|8|108
Trincomalee|LK||8.578|81.229|5.5|108
La Cité-Limoilou|CA||46.829|-71.226|-5|108
Santiago|PH||16.688|121.549|8|108
Taibai|CN||30.825|108.358|8|108
Vedado|CU||23.138|-82.393|-5|108
Dagenham|GB||51.55|0.167|0|108
Xuyong|CN||28.17|105.435|8|108
North Charleston|US|SC|32.855|-79.975|-5|108
Sohar|OM||24.347|56.709|4|108
Nehe|CN||48.479|124.87|8|108
Oktyabrsky|RU||54.481|53.471|5|108
Tadpatri|IN||14.908|78.01|5.5|108
Birnin Kebbi|NG||12.454|4.197|1|108
Santa Cruz|PH||14.281|121.416|8|108
Everett|US|WA|47.979|-122.202|-8|108
An Nuhūd|SD||12.7|28.433|2|108
Ŭllyul|KP||38.514|125.19|9|108
Rijeka|HR||45.327|14.442|1|108
Douliu|TW||23.709|120.543|8|108
Luis Eduardo Magalhães|BR||-12.091|-45.785|-3|108
Catbalogan|PH||11.775|124.886|8|108
College Station|US|TX|30.628|-96.334|-6|108
As Salţ|JO||32.039|35.727|3|108
Mishima|JP||35.117|138.917|9|108
Baía Farta|AO||-12.604|13.197|1|108
Jalpāiguri|IN||26.517|88.733|5.5|108
Jalai Nur|CN||49.45|117.7|8|108
Tajimi|JP||35.317|137.133|9|108
Castelar|AR||-34.651|-58.641|-3|108
Pompano Beach|US|FL|26.238|-80.125|-5|108
Coronel|CL||-37.034|-73.14|-4|108
Dusit|TH||13.777|100.52|7|108
Mandurah|AU||-32.527|115.722|8|108
Basingstoke|GB||51.262|-1.087|0|108
Bandırma|TR||40.352|27.977|3|108
Maidstone|GB||51.267|0.517|0|108
Tieli|CN||46.975|128.048|8|108
Umm Qaşr|IQ||30.036|47.92|3|108
Santana|BR||-0.038|-51.175|-3|108
Butterworth|MY||5.399|100.364|8|108
Shaping|CN||22.77|112.958|8|108
Labé|GN||11.318|-12.283|0|108
Chālūs|IR||36.655|51.42|3.5|107
Koszalin|PL||54.194|16.172|1|107
Bolzano|IT||46.491|11.34|1|107
South Fulton|US|GA|33.593|-84.673|-5|107
Sherpur|BD||25.019|90.018|6|107
Obninsk|RU||55.11|36.612|3|107
Circoiscrizione VI|IT||45.102|7.7|1|107
Girardot City|CO||4.301|-74.808|-5|107
Koblenz|DE||50.354|7.579|1|107
Itaperuna|BR||-21.205|-41.888|-3|107
Siegen|DE||50.875|8.024|1|107
Hirnytskyi|UA||48.021|37.969|2|107
Cambé|BR||-23.276|-51.278|-3|107
Mangalagiri|IN||16.431|80.568|5.5|107
Thohoyandou|ZA||-22.946|30.485|2|107
As Suwayq|OM||23.849|57.439|4|107
Norwalk|US|CA|33.902|-118.082|-8|107
Yên Vinh|VN||18.667|105.667|7|107
Mitrovicë|XK||42.883|20.867|1|107
Yevpatoriya|UA||45.201|33.367|3|107
Pati|ID||-6.756|111.038|7|107
Elista|RU||46.308|44.255|3|107
Breves|BR||-1.682|-50.48|-3|107
Dera Murad Jamali|PK||28.547|68.223|5|107
Taungoo|MM||18.943|96.434|6.5|107
Bedford|GB||52.135|-0.466|0|107
Bagong Silangan|PH||14.706|121.108|8|107
Kangnyŏng|KP||37.907|125.51|9|107
Catia La Mar|VE||10.605|-67.032|-4|107
Boulder|US|CO|40.015|-105.271|-7|107
Anning|CN||24.923|102.485|8|107
Rayong|TH||12.681|101.258|7|107
Sirte|LY||31.209|16.589|2|107
Kotri|PK||25.366|68.308|5|107
Cherëmushki|RU||55.665|37.561|3|107
Broken Arrow|US|OK|36.053|-95.791|-6|107
Daly City|US|CA|37.706|-122.462|-8|107
Açailândia|BR||-4.947|-47.505|-3|107
Cikarang|ID||-6.261|107.153|7|106
Arlit|NE||18.737|7.385|1|106
Bahārestān|IR||32.488|51.773|3.5|106
Ba Đồn|VN||17.754|106.424|7|106
Ranebennur|IN||14.622|75.63|5.5|106
Longjiang|CN||47.336|123.196|8|106
Hwado|KR||37.653|127.308|9|106
Buhe|CN||30.288|112.23|8|106
Hammamet|TN||36.4|10.617|1|106
Pindiga|NG||9.984|10.952|1|106
Berdyansk|UA||46.756|36.788|2|106
Toufen|TW||24.688|120.909|8|106
Mīāneh|IR||37.421|47.715|3.5|106
Dakhla|EH||23.685|-15.958|1|106
Paniqui|PH||15.669|120.581|8|106
Novotroitsk|RU||51.201|58.313|5|106
Bergisch Gladbach|DE||50.986|7.133|1|106
Rangamati|BD||22.643|92.192|6|106
Alchevsk|UA||48.469|38.797|2|106
Sơn La|VN||21.326|103.919|7|106
Mingachevir|AZ||40.764|47.062|4|106
Legnica|PL||51.21|16.162|1|106
Drammen|NO||59.744|10.204|1|106
Pare|ID||-7.768|112.198|7|106
Tokoza|ZA||-26.36|28.129|2|106
Sydney|CA||46.135|-60.183|-4|106
Derbent|RU||42.066|48.288|3|106
Xinghua|CN||32.939|119.834|8|106
Khurja|IN||28.254|77.855|5.5|106
Mati|PH||6.955|126.217|8|106
Arjawinangun|ID||-6.645|108.41|7|106
Le Plateau-Mont-Royal|CA||45.528|-73.581|-5|106
Funchal|PT||32.666|-16.925|0|106
Kishanganj|IN||26.102|87.955|5.5|106
Yautepec|MX||18.882|-99.067|-6|106
Jataí|BR||-17.879|-51.722|-3|106
Sergeli|UZ||41.198|69.222|5|106
Azare|NG||11.675|10.191|1|106
Nantou|TW||23.916|120.664|8|106
Ipojuca|BR||-8.399|-35.064|-3|106
Lahad Datu|MY||5.023|118.329|8|106
Vila Prudente|BR||-23.593|-46.573|-3|106
Subulussalam|ID||2.662|97.883|7|106
Nova Serrana|BR||-19.876|-44.984|-3|106
Paragominas|BR||-2.996|-47.355|-3|106
Bukama|CD||-9.204|25.855|2|106
Ponnāni|IN||10.767|75.925|5.5|106
Tanza|PH||14.675|120.939|8|106
Inzai|JP||35.835|140.164|9|105
Bhairab Bāzār|BD||24.052|90.976|6|105
Chengtangcun|CN||35.084|117.191|8|105
Hindaun|IN||26.734|77.035|5.5|105
Jamālpur|IN||25.313|86.489|5.5|105
Abū Tīj|EG||27.045|31.318|2|105
Coatepeque|GT||14.704|-91.864|-6|105
Baraki|DZ||36.667|3.096|1|105
Robāţ Karīm|IR||35.485|51.083|3.5|105
'Ākra|IQ||36.734|43.88|3|105
Sandy Springs|US|GA|33.924|-84.379|-5|105
Burbank|US|CA|34.181|-118.309|-8|105
Taling Chan|TH||13.777|100.457|7|105
San Justo|AR||-34.681|-58.564|-3|105
Hòa Bình|VN||20.817|105.338|7|105
Saint-Paul|RE||-21.01|55.271|4|105
Ourense|ES||42.337|-7.864|1|105
Nāgaur|IN||27.202|73.734|5.5|105
Riacho Fundo II|BR||-15.898|-48.047|-3|105
Green Bay|US|WI|44.519|-88.02|-6|105
Mityana|UG||0.417|32.023|3|105
Jizan|SA||16.889|42.551|3|105
Texcoco de Mora|MX||19.512|-98.883|-6|105
Bang Bon|TH||13.662|100.396|7|105
Nikopol|UA||47.568|34.391|2|105
Slovyansk|UA||48.85|37.597|2|105
Maranguape|BR||-3.891|-38.686|-3|105
Santa Maria|US|CA|34.953|-120.436|-8|105
Assis|BR||-22.662|-50.412|-3|105
San Francisco De Borja|PE||-12.089|-76.999|-5|105
Yidu|CN||36.771|118.425|8|105
Nancy|FR||48.684|6.185|1|105
Planaltina|BR||-15.453|-47.614|-3|105
Araguaína|BR||-7.191|-48.207|-3|105
Kuala Krai|MY||5.531|102.199|8|105
Zhonghe|CN||28.45|108.989|8|105
Universal City|US|CA|34.139|-118.353|-8|105
Puyang Chengguanzhen|CN||35.706|115.028|8|105
Ikeda|JP||34.822|135.43|9|105
Waterloo|CA||43.467|-80.516|-5|105
Ambala Sadar|IN||30.335|76.863|5.5|105
Chinautla|GT||14.703|-90.5|-6|105
Salzgitter|DE||52.157|10.415|1|105
Ville-Marie|CA||45.499|-73.57|-5|105
Moratalaz|ES||40.407|-3.649|1|105
Bhiwadi|IN||28.21|76.861|5.5|105
Būndi|IN||25.439|75.637|5.5|105
Miryalaguda|IN||16.872|79.562|5.5|105
Daxing|CN||39.74|116.327|8|105
Artur Alvim|BR||-23.54|-46.486|-3|105
Yezhou|CN||30.604|109.723|8|105
Hidalgo del Parral|MX||26.93|-105.666|-6|105
Saijō|JP||33.917|133.183|9|105
Lavras|BR||-21.245|-45.0|-3|105
Coronel Fabriciano|BR||-19.519|-42.629|-3|105
Jena|DE||50.929|11.59|1|105
Wichita Falls|US|TX|33.914|-98.493|-6|105
Brantford|CA||43.133|-80.266|-5|105
Gera|DE||50.88|12.082|1|105
Tuyên Quang|VN||21.824|105.214|7|105
Ottakring|AT||48.217|16.3|1|105
Al Fāw|IQ||29.974|48.473|3|105
Angoche|MZ||-16.233|39.909|2|105
Depok|ID||-7.763|110.432|7|105
Toride|JP||35.9|140.083|9|105
Mostar|BA||43.343|17.808|1|105
Mazyr|BY||52.042|29.216|3|105
Kamloops|CA||50.666|-120.319|-8|104
Mazabuka|ZM||-15.856|27.748|2|104
Lakeland|US|FL|28.039|-81.95|-5|104
Pozniaky|UA||50.403|30.624|2|104
Zhezqazghan|KZ||47.794|67.706|5|104
Pailou|CN||30.796|108.386|8|104
Lo Prado|CL||-33.444|-70.726|-4|104
Tizi Ouzou|DZ||36.712|4.046|1|104
Pulandian|CN||39.395|121.967|8|104
Helsingborg|SE||56.047|12.694|1|104
Kot Addu|PK||30.469|70.967|5|104
Bouaflé|CI||6.99|-5.744|0|104
Kara|TG||9.551|1.186|0|104
Clovis|US|CA|36.825|-119.703|-8|104
Kafue|ZM||-15.769|28.181|2|104
Wuchuan|CN||21.457|110.766|8|104
Muriaé|BR||-21.131|-42.366|-3|104
Salaqi|CN||40.541|110.511|8|104
Kalulushi|ZM||-12.842|28.095|2|104
Lewisville|US|TX|33.046|-96.994|-6|104
Oued Zem|MA||32.863|-6.574|1|104
Weldiya|ET||11.828|39.592|3|104
Soyībug|IN||34.077|74.706|5.5|104
Izmaylovo|RU||55.797|37.782|3|104
Kiselëvsk|RU||53.99|86.662|7|104
Jishu|CN||44.317|126.8|8|104
El Kelaa des Srarhna|MA||32.051|-7.411|1|104
Séguéla|CI||7.961|-6.673|0|104
Ourinhos|BR||-22.979|-49.871|-3|104
Totonicapán|GT||14.912|-91.361|-6|104
Abreu e Lima|BR||-7.912|-34.903|-3|104
Ad-Damir|SD||17.599|33.972|2|104
Jagtiāl|IN||18.795|78.917|5.5|104
Woking|GB||51.319|-0.559|0|104
Roorkee|IN||29.866|77.891|5.5|104
Edéa|CM||3.8|10.133|1|104
Yuxi|CN||24.355|102.542|8|104
Lincoln|GB||53.227|-0.538|0|104
Novo Gama|BR||-16.059|-48.039|-3|104
Poá|BR||-23.528|-46.345|-3|104
Bashan|CN||27.768|116.05|8|104
Nkpor|NG||6.15|6.83|1|104
Berbérati|CF||4.261|15.792|1|104
Bacabal|BR||-4.232|-44.782|-3|104
Sangla Hill|PK||31.717|73.383|5|104
Tongren|CN||35.515|102.016|8|104
Tyler|US|TX|32.351|-95.301|-6|104
Male|MV||4.175|73.509|5|104
El Cajon|US|CA|32.795|-116.963|-8|104
Mandaqui|BR||-23.459|-46.641|-3|104
Piacenza|IT||45.052|9.693|1|104
Gardez|AF||33.597|69.226|4.5|104
Zhanaozen|KZ||43.341|52.862|5|104
Gangu Chengguanzhen|CN||34.736|105.326|8|104
Teziutlan|MX||19.817|-97.36|-6|104
Kolda|SN||12.894|-14.941|0|104
Vila Matilde|BR||-23.539|-46.518|-3|104
Udgīr|IN||18.393|77.118|5.5|104
San Mateo|US|CA|37.563|-122.326|-8|104
Viseu|PT||40.662|-7.909|0|104
Nagda|IN||23.458|75.418|5.5|104
Moers|DE||51.453|6.633|1|103
Brandon|US|FL|27.938|-82.286|-5|103
Buzău|RO||45.15|26.833|2|103
Reus|ES||41.156|1.107|1|103
Prabumulih|ID||-3.434|104.231|7|103
Itabaiana|BR||-10.685|-37.425|-3|103
Francistown|BW||-21.17|27.508|2|103
Isehara|JP||35.399|139.31|9|103
Queluz|PT||38.757|-9.255|0|103
Ubá|BR||-21.12|-42.943|-3|103
Betūl|IN||21.901|77.902|5.5|103
Chikushino-shi|JP||33.496|130.516|9|103
Akademicheskoe|RU||60.014|30.395|3|103
Turgutlu|TR||38.495|27.7|3|103
Lida|BY||53.883|25.3|3|103
Taitung|TW||22.76|121.145|8|103
Kalynivskyi|UA||48.007|37.854|2|103
San|ML||13.297|-4.896|0|103
Jahānābād|IN||25.214|84.987|5.5|103
Lethbridge|CA||49.7|-112.819|-7|103
Cursino|BR||-23.631|-46.621|-3|103
Velikiye Luki|RU||56.341|30.544|3|103
Kashipur|IN||29.214|78.957|5.5|103
Rialto|US|CA|34.106|-117.37|-8|103
West Bromwich|GB||52.519|-1.994|0|103
Itanhaém|BR||-24.183|-46.789|-3|103
Ghazīpur|IN||25.583|83.585|5.5|103
Tanjung Pandan|ID||-2.734|107.635|7|103
Santo Antônio de Jesus|BR||-12.969|-39.261|-3|103
Ikere-Ekiti|NG||7.497|5.23|1|103
Hildesheim|DE||52.151|9.951|1|103
Kharian|PK||32.816|73.887|5|103
Bendigo|AU||-36.758|144.28|10|103
Rantauprapat|ID||2.1|99.833|7|103
Chumakivskyi|UA||47.957|37.942|2|103
Nkayi|CG||-4.184|13.286|1|103
Amaravati|IN||16.514|80.516|5.5|103
Bogorodskoye|RU||55.814|37.721|3|103
Pārsābād|IR||39.648|47.917|3.5|103
Lahān|NP||26.72|86.483|5.75|103
Liberec|CZ||50.767|15.056|1|103
Nagapattinam|IN||10.764|79.843|5.5|103
Qurayyat|SA||31.332|37.343|3|103
Buxar|IN||25.575|83.98|5.5|103
Portmore|JM||17.971|-76.887|-5|103
Santa Rosa|AR||-36.616|-64.29|-3|103
Palma Soriano|CU||20.211|-75.994|-5|103
Pushkino|RU||55.995|37.829|3|103
Khushāb|PK||32.297|72.353|5|103
Lafiagi|NG||8.853|5.416|1|103
Caieiras|BR||-23.364|-46.741|-3|103
Xincheng|CN||41.715|82.932|6|103
Lyon 03|FR||45.761|4.852|1|103
Pasrur|PK||32.263|74.663|5|103
Belawan|ID||3.776|98.683|7|103
Pano Aqil|PK||27.856|69.111|5|103
Piatra Neamţ|RO||46.917|26.333|2|103
Cabudare|VE||10.027|-69.262|-4|103
Erlangen|DE||49.591|11.008|1|103
Tepexpan|MX||19.614|-98.936|-6|103
Tivaouane|SN||14.952|-16.815|0|103
Entebbe|UG||0.056|32.479|3|103
Davenport|US|IA|41.524|-90.578|-6|103
Darnah|LY||32.767|22.637|2|103
Dayrūţ|EG||27.556|30.811|2|103
Whalley|CA||49.179|-122.867|-8|103
Edison|US|NJ|40.519|-74.412|-5|103
Skhidni Kvartaly|UA||48.566|39.383|2|102
Curicó|CL||-34.983|-71.239|-4|102
Kangsŏn|KP||38.936|125.581|9|102
La Vega|DO||19.22|-70.531|-4|102
Shāhzādpur|BD||24.177|89.599|6|102
Tulancingo|MX||20.084|-98.363|-6|102
Perdizes|BR||-23.539|-46.681|-3|102
Yono|JP||35.883|139.633|9|102
Apatzingán|MX||19.089|-102.357|-6|102
Ciutat Vella|ES||41.38|2.173|1|102
Hillsboro|US|OR|45.523|-122.99|-8|102
Mormugao|IN||15.389|73.815|5.5|102
Seoni|IN||22.085|79.55|5.5|102
Shabqadar|PK||34.216|71.555|5|102
Mitte|DE||52.52|13.405|1|102
Sabanalarga|CO||10.631|-74.922|-5|102
Jishou|CN||28.319|109.733|8|102
Ngong|KE||-1.353|36.67|3|102
Sebeta|ET||8.917|38.617|3|102
Artëm|RU||43.358|132.191|10|102
Tsuyama|JP||35.052|133.999|9|102
Limerick|IE||52.665|-8.623|0|102
Birigui|BR||-21.289|-50.34|-3|102
Aurangābād|IN||24.752|84.374|5.5|102
Lampa|CL||-33.286|-70.876|-4|102
Sungai Penuh|ID||-2.056|101.391|7|102
Ituiutaba|BR||-18.974|-49.462|-3|102
Ukhta|RU||63.569|53.691|3|102
Nakhon Si Thammarat|TH||8.433|99.967|7|102
Japeri|BR||-22.643|-43.653|-3|102
Putatan|PH||14.399|121.05|8|102
Shuifu|CN||28.632|104.408|8|102
Kani|JP||35.404|137.056|9|102
Ōnojō|JP||33.536|130.479|9|102
Kot Radha Kishan|PK||31.171|74.101|5|102
Al Jumayl|LY||32.853|12.061|2|102
Shchukino|RU||55.8|37.45|3|102
Brateyevo|RU||55.638|37.764|3|102
Maldonado|UY||-34.898|-54.95|-3|102
Venlo|NL||51.37|6.168|1|102
Parintins|BR||-2.628|-56.736|-4|102
Mairiporã|BR||-23.319|-46.587|-3|102
Novara|IT||45.447|8.621|1|102
Shūshtar|IR||32.05|48.848|3.5|102
Wilmersdorf|DE||52.483|13.317|1|102
Al-Musayab|IQ||32.779|44.29|3|102
Pôr do Sol|BR||-15.855|-48.124|-3|102
Hedong|CN||23.92|115.78|8|102
Hinganghāt|IN||20.549|78.84|5.5|102
Balsas|BR||-7.532|-46.036|-3|102
Zonguldak|TR||41.451|31.793|3|102
Iğdır|TR||39.924|44.045|3|102
Kawachi-Nagano|JP||34.441|135.583|9|102
Eastbourne|GB||50.769|0.285|0|102
Dhamtari|IN||20.707|81.549|5.5|102
Delta|CA||49.089|-123.053|-8|102
Orsha|BY||54.514|30.404|3|102
Worcester|GB||52.189|-2.22|0|102
Las Cruces|US|NM|32.312|-106.778|-7|102
Székesfehérvár|HU||47.19|18.41|1|102
Lagarto|BR||-10.917|-37.65|-3|102
Kindrativskyi|UA||48.303|38.055|2|102
Bath|GB||51.375|-2.362|0|102
Sidi Slimane|MA||34.265|-5.926|1|102
Iida|JP||35.52|137.821|9|102
Los Puertos de Altagracia|VE||10.715|-71.522|-4|102
South Bend|US|IN|41.683|-86.25|-5|102
Kansk|RU||56.202|95.718|7|102
Kalmiuskyi|UA||47.11|37.544|2|101
Chilliwack|CA||49.166|-121.953|-8|101
Queenstown Estate|SG||1.294|103.802|8|101
Argenteuil|FR||48.948|2.247|1|101
Khanty-Mansiysk|RU||61.002|69.027|5|101
Isulan|PH||6.629|124.605|8|101
Itaim Bibi|BR||-23.586|-46.682|-3|101
Mbaké|SN||14.79|-15.908|0|101
Pavlohrad|UA||48.532|35.869|2|101
Simmering|AT||48.183|16.433|1|101
Mustafakemalpaşa|TR||40.038|28.409|3|101
Burayu|ET||9.035|38.661|3|101
Chilakalūrupet|IN||16.09|80.167|5.5|101
Malappuram|IN||11.042|76.082|5.5|101
Ébolowa|CM||2.9|11.15|1|101
Dartmouth|CA||44.671|-63.577|-4|101
Orihuela|ES||38.085|-0.944|1|101
Kallang|SG||1.333|103.867|8|101
Sangju|KR||36.415|128.161|9|101
Perling|MY||1.481|103.684|8|101
Albany|US|NY|42.653|-73.756|-5|101
Medina Estates|GH||5.666|-0.163|0|101
Chakwal|PK||32.933|72.854|5|101
Ngã Bảy|VN||9.814|105.821|7|101
Colatina|BR||-19.539|-40.631|-3|101
Gillingham|GB||51.389|0.549|0|101
Suruç|TR||36.976|38.425|3|101
Teófilo Otoni|BR||-17.858|-41.505|-3|101
Huacheng|CN||24.067|115.613|8|101
Ocaña|CO||8.238|-73.356|-5|101
Hồng Ngự|VN||10.8|105.35|7|101
Daoukro|CI||7.059|-3.963|0|101
Tokuyama|JP||34.05|131.817|9|101
Ţimā|EG||26.908|31.435|2|101
Donghae City|KR||37.544|129.107|9|101
Standerton|ZA||-26.934|29.242|2|101
Kanoya|JP||31.383|130.85|9|101
Mokopane|ZA||-24.194|29.01|2|101
Dikirnis|EG||31.089|31.595|2|101
New Bedford|US|MA|41.635|-70.927|-5|101
Lāhījān|IR||37.204|50.009|3.5|101
Leuven|BE||50.88|4.701|1|101
Mezhdurechensk|RU||53.69|88.062|7|101
Bānswāra|IN||23.541|74.442|5.5|101
Jolo|PH||6.052|121.002|8|101
Ryazanskiy|RU||55.733|37.767|3|101
Novyye Cherëmushki|RU||55.7|37.583|3|101
Elbasan|AL||41.111|20.082|1|101
Pechersk|UA||50.444|30.523|2|101
Ijok|MY||3.317|101.4|8|101
Vista|US|CA|33.2|-117.243|-8|101
Davie|US|FL|26.063|-80.233|-5|101
Errachidia|MA||31.931|-4.427|1|101
Twifu Praso|GH||5.614|-1.55|0|101
Red Deer|CA||52.267|-113.802|-7|101
Solikamsk|RU||59.667|56.743|5|101
El Progreso|HN||15.4|-87.8|-6|101
Chirmiri|IN||23.191|82.353|5.5|101
Chikusei|JP||36.316|139.982|9|101
Sungailiat|ID||-1.854|106.122|7|101
Arezzo|IT||43.463|11.881|1|101
Újpest|HU||47.569|19.085|1|101
Calasiao|PH||16.011|120.36|8|101
Glazov|RU||58.14|52.656|4|101
Rosarito|MX||32.36|-117.046|-8|101
Kallithéa|GR||37.95|23.7|2|101
Ahar|IR||38.477|47.07|3.5|101
Juan Díaz|PA||9.041|-79.441|-5|101
Yên Bái|VN||21.723|104.911|7|101
Grogol|ID||-7.601|110.819|7|101
Nāḩiyat al Iskandarīyah|IQ||32.887|44.346|3|101
Puerto Barrios|GT||15.727|-88.598|-6|101
Bakwa|CD||4.126|27.395|2|101
Itārsi|IN||22.615|77.762|5.5|101
Chinatown|US|CA|37.797|-122.409|-8|101
Si Maha Phot|TH||13.966|101.514|7|101
Hà Tiên|VN||10.383|104.488|7|101
Oleksiyivka|UA||50.045|36.193|2|100
Masjed Soleymān|IR||31.936|49.304|3.5|100
Los Rastrojos|VE||10.026|-69.242|-4|100
Vasco da Gama|IN||15.396|73.816|5.5|100
Barakaldo|ES||43.296|-2.988|1|100
Lianjiang|CN||21.647|110.282|8|100
Oleksandrivskyi|UA||47.968|37.803|2|100
Ermelo|ZA||-26.533|29.983|2|100
Klagenfurt am Wörthersee|AT||46.625|14.305|1|100
Linxi|CN||39.712|118.45|8|100
Tiébo|SN||14.633|-16.233|0|100
Gangtok|IN||27.326|88.612|5.5|100
Datia|IN||25.673|78.459|5.5|100
Sakado|JP||35.957|139.389|9|100
Sakata|JP||38.917|139.855|9|100
Ust’-Ilimsk|RU||58.001|102.662|8|100
Girona|ES||41.983|2.825|1|100
Renton|US|WA|47.483|-122.217|-8|100
Chust|UZ||41.003|71.238|5|100
Kalmunai|LK||7.409|81.835|5.5|100
Udine|IT||46.069|13.237|1|100
Xinzhai|CN||36.4|118.617|8|100
Phagwāra|IN||31.225|75.774|5.5|100
Izumisano|JP||34.417|135.317|9|100
Trier|DE||49.756|6.639|1|100
Ginowan|JP||26.263|127.761|9|100
Inda Silasē|ET||14.103|38.283|3|100
Negara|ID||-8.357|114.617|8|100
Qaşr Bin Ghashīr|LY||32.683|13.183|2|100
Renala Khurd|PK||30.879|73.599|5|100
Punta Cana|DO||18.582|-68.404|-4|100
Roanoke|US|VA|37.271|-79.941|-5|100
Kangding|CN||30.002|101.957|8|100
Alamar|CU||23.158|-82.278|-5|100
Becontree|GB||51.553|0.129|0|100
Sumedang Utara|ID||-6.85|107.917|7|100
Jaffa|IL||32.05|34.752|2|100
Airoli|IN||19.151|72.996|5.5|100
Shahrak-e Pardīsān|IR||34.557|50.802|3.5|100
P’yŏngsŏng|KP||39.246|125.872|9|100
Tājūrā’|LY||32.882|13.351|2|100
Colonia Lindavista|MX||19.492|-99.125|-6|100
Sentul|MY||3.183|101.683|8|100
Seri Manjung|MY||4.199|100.67|8|100
Bandar Mahkota Cheras|MY||3.054|101.798|8|100
Alasia|NG||6.475|3.169|1|100
Raja Jang|PK||31.221|74.255|5|100
Model Town|PK||31.481|74.326|5|100
Subotica|RS||46.1|19.667|1|100
Tekstil’shchiki|RU||55.7|37.743|3|100
Nyagatare|RW||-1.295|30.323|2|100
Sabt Alalayah|SA||19.577|41.964|3|100
Sakiet ez Zit|TN||34.802|10.764|1|100
al-Yarmūk|SY||33.47|36.302|3|100
Jaramānā|SY||33.486|36.346|3|100
Qincheng|CN||27.213|116.53|8|100
Luckeesarai|IN||25.177|86.095|5.5|100
Menghuan|CN||24.435|98.584|8|100
Śródmieście|PL||52.229|21.016|1|100
Hāgere Hiywet|ET||8.983|37.85|3|100
San Angelo|US|TX|31.464|-100.437|-6|100
Kambove|CD||-10.874|26.597|2|100
Bislig|PH||8.215|126.316|8|100
Xixiang|CN||32.987|107.764|8|100
Dipalpur|PK||30.67|73.653|5|100
Kenosha|US|WI|42.585|-87.821|-6|100
Nabire|ID||-3.36|135.501|9|100
Chanthaburi|TH||12.61|102.104|7|100
Niagara Falls|CA||43.1|-79.066|-5|100
Dongsheng|CN||39.816|109.978|8|100
Andria|IT||41.231|16.298|1|100
Tucupita|VE||9.063|-62.052|-4|100
Clinton Township|US|MI|42.587|-82.92|-5|100
Shikohābād|IN||27.108|78.587|5.5|100
Villa de Cura|VE||10.039|-67.489|-4|100
Al Jammālīyah|EG||31.181|31.865|2|100
San Chaung|MM||17.095|96.099|6.5|100
Wangkui|CN||46.832|126.477|8|100
Columbia|US|MD|39.24|-76.839|-5|100
Zelenodolsk|RU||55.844|48.518|3|100
Al Qūşīyah|EG||27.44|30.817|2|100
Dschang|CM||5.444|10.053|1|100
Tucuruvi|BR||-23.475|-46.606|-3|100
Hwasŏng|KP||41.256|129.493|9|100
Myŏnggan-dong|KP||41.137|129.495|9|100
Dhahran|SA||26.289|50.114|3|100
Santiago de Compostela|ES||42.881|-8.546|1|100
Roubaix|FR||50.694|3.175|1|100
Manbij|SY||36.528|37.955|3|99
Olomouc|CZ||49.596|17.252|1|99
Novoshakhtinsk|RU||47.76|39.933|3|99
Erie|US|PA|42.129|-80.085|-5|99
Kāsganj|IN||27.809|78.646|5.5|99
Šiauliai|LT||55.933|23.317|2|99
Hualien City|TW||23.977|121.604|8|99
Campo Mourão|BR||-24.043|-52.379|-3|99
Meihekou|CN||42.529|125.679|8|99
Santander de Quilichao|CO||3.009|-76.485|-5|99
Xinle|CN||38.349|114.685|8|99
Acharnés|GR||38.083|23.733|2|99
Qubo Saeed Khan|PK||27.874|67.709|5|99
Mafinga|TZ||-8.3|35.294|3|99
Taman Melawati|MY||3.211|101.748|8|99
Minyā al Qamḩ|EG||30.516|31.346|2|99
Bang Rak|TH||13.731|100.524|7|99
Burao|SO||9.522|45.534|3|99
Bam|IR||29.106|58.357|3.5|99
Manavgat|TR||36.787|31.441|3|99
Guercif|MA||34.226|-3.354|1|99
Khambhāt|IN||22.317|72.619|5.5|99
Tourcoing|FR||50.724|3.161|1|99
Kandhkot|PK||28.246|69.18|5|99
Saku|JP||36.217|138.483|9|99
Śródmieście|PL||51.113|17.081|1|99
Bhola|BD||22.688|90.644|6|99
Talara|PE||-4.577|-81.272|-5|99
Riberalta|BO||-11.01|-66.053|-4|99
Linghe|CN||36.364|119.077|8|99
Siverskodonetsk|UA||48.944|38.488|2|99
Morón|AR||-34.651|-58.622|-3|99
Zárate|AR||-34.096|-59.024|-3|99
Portsmouth Heights|US|VA|36.821|-76.369|-5|99
Kohima|IN||25.675|94.111|5.5|99
Richmond Hill|US|NY|40.7|-73.831|-5|99
Choma|ZM||-16.809|26.988|2|99
Xingcheng|CN||40.617|120.717|8|99
Bagé|BR||-31.331|-54.107|-3|99
Paoy Paet|KH||13.658|102.564|7|99
Pandharpur|IN||17.679|75.331|5.5|99
Kapurthala Town|IN||31.38|75.381|5.5|99
Itoshima|JP||33.542|130.184|9|99
Burzaco|AR||-34.826|-58.395|-3|99
Sarapul|RU||56.476|53.798|4|99
Saint-Laurent|CA||45.5|-73.666|-5|99
Zwickau|DE||50.727|12.488|1|99
Circoiscrizione IV|IT||45.081|7.632|1|99
Kontagora|NG||10.403|5.471|1|99
Kaiserslautern|DE||49.443|7.772|1|99
Alief|US|TX|29.711|-95.596|-6|99
Soma|TR||39.186|27.609|3|99
Thimphu|BT||27.466|89.642|6|99
Bocaue|PH||14.798|120.926|8|99
Votkinsk|RU||57.049|53.987|4|99
Caldas Novas|BR||-17.744|-48.628|-3|99
Spring Hill|US|FL|28.477|-82.525|-5|99
São Sebastião|BR||-15.903|-47.776|-3|99
Słupsk|PL||54.464|17.029|1|99
Tatuapé|BR||-23.537|-46.567|-3|99
Renqiu|CN||38.709|116.101|8|99
Suifenhe|CN||44.4|131.148|8|99
Mahuva|IN||21.09|71.769|5.5|99
Cárdenas|CU||23.036|-81.206|-5|99
Bridgetown|BB||13.107|-59.62|-4|99
Barra do Piraí|BR||-22.47|-43.826|-3|99
Compton|US|CA|33.896|-118.22|-8|98
Serov|RU||59.597|60.586|5|98
Habboûch|LB||33.408|35.482|2|98
Phong Điền|VN||9.998|105.667|7|98
Xinshi|CN||31.047|113.141|8|98
Vĩnh Thạnh|VN||10.223|105.398|7|98
Landstraße|AT||48.202|16.388|1|98
Budapest IV. kerület|HU||47.562|19.089|1|98
League City|US|TX|29.507|-95.095|-6|98
Flint|US|MI|43.013|-83.687|-5|98
Silvassa|IN||20.274|72.997|5.5|98
Xinyi|CN||22.373|110.947|8|98
Al Qaţīf|SA||26.565|50.009|3|98
Kōnan|JP||35.332|136.87|9|98
Santa Cruz do Capibaribe|BR||-7.957|-36.205|-3|98
Balāngīr|IN||20.704|83.49|5.5|98
Lagos de Moreno|MX||21.359|-101.933|-6|98
Chengzihe|CN||45.336|131.005|8|98
Thayetmyo|MM||19.321|95.183|6.5|98
Penzing|AT||48.2|16.267|1|98
Xishan|CN||27.667|113.5|8|98
Leme|BR||-22.186|-47.39|-3|98
Allen|US|TX|33.103|-96.671|-6|98
Barika|DZ||35.389|5.366|1|98
Aïn Oussera|DZ||35.451|2.906|1|98
Balashov|RU||51.551|43.171|4|98
Arsi Negele|ET||7.355|38.675|3|98
Dukuhturi|ID||-6.9|109.083|7|98
Iguatu|BR||-6.359|-39.299|-3|98
Fasā|IR||28.938|53.648|3.5|98
Saint-Jean-sur-Richelieu|CA||45.307|-73.263|-5|98
Nawāda|IN||24.887|85.544|5.5|98
Lugo|ES||43.01|-7.556|1|98
Bhilai Charoda|IN||21.223|81.456|5.5|98
Mīnāb|IR||27.131|57.087|3.5|98
Dar‘ā|SY||32.619|36.102|3|98
Shāmli|IN||29.45|77.31|5.5|98
Chitose|JP||42.819|141.652|9|98
Yeyuan|CN||36.417|118.5|8|98
Trelew|AR||-43.249|-65.305|-3|98
Kamyanets-Podilskyi|UA||48.679|26.585|2|98
Zheleznogorsk|RU||52.342|35.359|3|98
Kâhta|TR||37.786|38.624|3|98
Santa Cruz de Yojoa|HN||14.981|-87.891|-6|98
Dorchester|US|MA|42.297|-71.075|-5|98
Erdenet|MN||49.033|104.083|8|98
Hyesan-dong|KP||41.395|128.187|9|98
Temixco|MX||18.853|-99.225|-6|98
Namalombwe|ZM||-15.391|28.19|2|98
Asan|KR||36.784|127.004|9|98
Catarman|PH||12.499|124.638|8|98
Jharsuguda|IN||21.855|84.007|5.5|98
Gò Công|VN||10.367|106.667|7|98
Guanhu|CN||34.425|117.995|8|98
Itaúna|BR||-20.075|-44.576|-3|98
Tha Raeng|TH||13.868|100.645|7|98
Sādatpur Gujran|IN||28.728|77.248|5.5|98
Meidling|AT||48.167|16.333|1|98
Oulad Teïma|MA||30.395|-9.209|1|98
Jiudian|CN||36.992|120.204|8|98
Gambēla|ET||8.25|34.583|3|98
Chalisgaon|IN||20.458|75.016|5.5|98
Rochdale|GB||53.618|-2.155|0|98
Aguachica|CO||8.308|-73.617|-5|98
Jérémie|HT||18.65|-74.117|-5|98
Xinxing|CN||34.776|105.322|8|97
Herzliya|IL||32.166|34.825|2|97
Parand|IR||35.472|50.975|3.5|97
Rio Largo|BR||-9.478|-35.853|-3|97
Pyinmana|MM||19.738|96.207|6.5|97
Villupuram|IN||11.94|79.492|5.5|97
Amalner|IN||21.04|75.059|5.5|97
Kuje|NG||8.88|7.228|1|97
Luján|AR||-34.566|-59.115|-3|97
Swabi|PK||34.12|72.47|5|97
Hadera|IL||32.442|34.904|2|97
Deventer|NL||52.255|6.164|1|97
Villa Alemana|CL||-33.048|-71.373|-4|97
Brikama|GM||13.271|-16.649|0|97
Tellicherry|IN||11.748|75.493|5.5|97
Naxçıvan|AZ||39.209|45.412|4|97
Zhukovsky|RU||55.595|38.12|3|97
Kameoka|JP||35.0|135.583|9|97
Mission Viejo|US|CA|33.6|-117.672|-8|97
Pará de Minas|BR||-19.86|-44.608|-3|97
Cesena|IT||44.139|12.243|1|97
Manjeri|IN||11.12|76.12|5.5|97
Munakata|JP||33.796|130.559|9|97
Messaad|DZ||34.154|3.503|1|97
Escalante|PH||10.84|123.499|8|97
Molenbeek-Saint-Jean|BE||50.85|4.312|1|97
Fangshan|CN||39.687|115.997|8|97
Chimaltenango|GT||14.659|-90.822|-6|97
Magway|MM||20.15|94.932|6.5|97
Tumbes|PE||-3.556|-80.443|-5|97
Dijkot|PK||31.217|72.996|5|97
Quvasoy|UZ||40.297|71.98|5|97
Beshariq|UZ||40.436|70.61|5|97
Bekobod|UZ||40.221|69.27|5|97
Jinniu|CN||25.801|100.574|8|97
Vicente Pires|BR||-15.81|-48.031|-3|97
Caotun|TW||23.977|120.688|8|97
Ariquemes|BR||-9.913|-63.041|-4|97
Vacaville|US|CA|38.357|-121.988|-8|97
Grand-Bassam|CI||5.212|-3.739|0|97
Binga|CD||2.374|20.498|1|97
Yasuj|IR||30.668|51.588|3.5|97
Villa Mercedes|AR||-33.676|-65.458|-3|97
Ben Guerir|MA||32.241|-7.954|1|97
Wabu|KR||37.59|127.22|9|97
Ventura|US|CA|34.278|-119.293|-8|97
Khurarianwala|PK||31.499|73.268|5|97
Houzhen|CN||36.991|118.966|8|97
Dogonbadan|IR||30.359|50.798|3.5|97
Sumber|ID||-6.76|108.483|7|97
Highlands Ranch|US|CO|39.554|-104.969|-7|97
Francisco Beltrão|BR||-26.081|-53.055|-3|97
Lawton|US|OK|34.609|-98.39|-6|97
Azimpur|BD||23.73|90.385|6|97
Schwerin|DE||53.629|11.413|1|97
Beaverton|US|OR|45.487|-122.804|-8|97
Jaworzno|PL||50.205|19.275|1|97
Corumbá|BR||-19.009|-57.653|-4|97
Zhudong|TW||24.732|121.091|8|97
Gongguan|CN||21.8|109.6|8|96
Pouytenga|BF||12.252|-0.426|0|96
Estelí|NI||13.093|-86.356|-6|96
Soligorsk|BY||52.79|27.536|3|96
Nghĩa Đô|VN||21.05|105.8|7|96
Monkayo|PH||7.815|126.054|8|96
South Gate|US|CA|33.955|-118.212|-8|96
Jounieh|LB||33.981|35.618|2|96
Caloundra|AU||-26.803|153.122|10|96
Ceyhan|TR||37.025|35.818|3|96
Birgaon|IN||21.308|81.628|5.5|96
Shibata|JP||37.95|139.333|9|96
Stellenbosch|ZA||-33.935|18.867|2|96
Bārmer|IN||25.746|71.392|5.5|96
Maribor|SI||46.556|15.646|1|96
Caçapava|BR||-23.101|-45.707|-3|96
Portsmouth|US|VA|36.835|-76.298|-5|96
Muroran|JP||42.317|140.988|9|96
Gütersloh|DE||51.907|8.379|1|96
Limpio|PY||-25.166|-57.486|-3|96
Saint-Denis|FR||48.936|2.354|1|96
Khōst|AF||33.34|69.92|4.5|96
Avaré|BR||-23.099|-48.926|-3|96
Sparks|US|NV|39.535|-119.753|-8|96
Erechim|BR||-27.635|-52.275|-3|96
Cáceres|ES||39.476|-6.372|1|96
Nanxi|CN||28.842|104.98|8|96
General Trias|PH||14.387|120.882|8|96
Pūth Kalān|IN||28.712|77.079|5.5|96
Japekrom|GH||7.576|-2.785|0|96
Ramenskoye|RU||55.563|38.242|3|96
Ouislane|MA||33.914|-5.49|1|96
Hemel Hempstead|GB||51.754|-0.45|0|96
Kuniyamuttūr|IN||10.964|76.953|5.5|96
Bang Na|TH||13.667|100.642|7|96
Sardārshahr|IN||28.441|74.491|5.5|96
Sānand|IN||22.992|72.382|5.5|96
Sāhibganj|IN||25.244|87.635|5.5|96
Ash-Shaykh Zāyid|EG||30.02|31.0|2|96
Tema New Town|GH||5.654|0.026|0|96
Vilhena|BR||-12.741|-60.146|-4|96
Lubu|CN||23.172|112.283|8|96
Jastrzębie Zdrój|PL||49.955|18.575|1|96
Río Gallegos|AR||-51.625|-69.252|-3|96
Shimada|JP||34.817|138.183|9|96
Jinsha|CN||32.09|121.074|8|96
Ciudad Río Bravo|MX||25.985|-98.09|-6|96
Psie Pole|PL||51.146|17.035|1|96
São Cristóvão|BR||-11.015|-37.206|-3|96
Ŭnch’ŏn-ŭp|KP||38.566|125.427|9|96
Paramagudi|IN||9.546|78.591|5.5|96
Shkodër|AL||42.068|19.513|1|96
Zerakpur|IN||30.656|76.821|5.5|96
Las Rozas de Madrid|ES||40.493|-3.874|1|96
Yuma|US|AZ|32.725|-114.624|-7|96
Ducheng|CN||23.242|111.528|8|96
Cipolletti|AR||-38.934|-67.99|-3|96
Kamisu|JP||35.897|140.667|9|95
Burdur|TR||37.72|30.291|3|95
Shenjiamen|CN||29.958|122.298|8|95
Ōmura|JP||32.921|129.954|9|95
San Carlos de Bariloche|AR||-41.146|-71.308|-3|95
Inhambane|MZ||-23.865|35.383|2|95
La Habana Vieja|CU||23.13|-82.353|-5|95
Novopolotsk|BY||55.526|28.593|3|95
Tiruchengode|IN||11.38|77.894|5.5|95
Amozoc de Mota|MX||19.046|-98.045|-6|95
Brockton|US|MA|42.083|-71.018|-5|95
Owendo|GA||0.291|9.505|1|95
Mons|BE||50.454|3.952|1|95
Hương Thủy|VN||16.422|107.64|7|95
Yotsukaidō|JP||35.65|140.167|9|95
Boli|CN||45.753|130.585|8|95
Gafsa|TN||34.425|8.784|1|95
Xiaoshan|CN||30.167|120.259|8|95
Saint-Michel de l'Atalaye|HT||19.371|-72.335|-5|95
Xingguo|CN||34.859|105.669|8|95
Pagoh|MY||2.15|102.77|8|95
Saquarema|BR||-22.899|-42.47|-3|95
San Fernando|ES||36.476|-6.198|1|95
Dearborn|US|MI|42.322|-83.176|-5|95
Federal Way|US|WA|47.322|-122.313|-8|95
Closepet|IN||12.722|77.281|5.5|95
Emmiganūr|IN||15.772|77.483|5.5|95
Labuan|MY||5.28|115.248|8|95
Lindi|TZ||-9.997|39.716|3|95
Lee's Summit|US|MO|38.911|-94.382|-6|95
Daanbantayan|PH||11.247|124.015|8|95
Vaniyambadi|IN||12.682|78.62|5.5|95
Delft|NL||52.007|4.356|1|95
Kovilpatti|IN||9.172|77.87|5.5|95
Asheville|US|NC|35.601|-82.554|-5|95
Zaxo|IQ||37.149|42.686|3|95
Ushirombo|TZ||-3.492|31.964|3|95
Aqaba|JO||29.527|35.008|3|95
Catumbela|AO||-12.43|13.547|1|95
Frederiksberg|DK||55.679|12.535|1|95
Kutloanong|ZA||-27.833|26.75|2|95
Biu|NG||10.613|12.195|1|95
Olupona|NG||7.6|4.193|1|95
Romford|GB||51.575|0.186|0|95
Ozerki|RU||60.039|30.311|3|95
Novogireyevo|RU||55.755|37.818|3|95
Vostochnoe Degunino|RU||55.88|37.558|3|95
La Gazelle|TN||36.895|10.186|1|95
Cereté|CO||8.885|-75.791|-5|95
Roquetas de Mar|ES||36.764|-2.615|1|95
Spokane Valley|US|WA|47.673|-117.239|-8|95
Kanuma|JP||36.55|139.733|9|95
As Salamīyah|SY||35.011|37.053|3|95
Parli Vaijnāth|IN||18.851|76.532|5.5|95
Bình Minh|VN||10.068|105.822|7|95
Alkmaar|NL||52.632|4.749|1|95
Tiko|CM||4.075|9.36|1|95
Wuchang|CN||44.928|127.16|8|95
Djougou|BJ||9.709|1.666|1|95
Aracruz|BR||-19.82|-40.273|-3|95
Leskovac|RS||42.998|21.946|1|95
Behshahr|IR||36.692|53.553|3.5|95
Hanamaki|JP||39.383|141.117|9|95
Tiflet|MA||33.895|-6.306|1|95
Fordham|US|NY|40.859|-73.898|-5|95
Bibā|EG||28.924|30.985|2|95
Sanjō|JP||37.617|138.95|9|95
Nemby|PY||-25.395|-57.536|-3|95
Livonia|US|MI|42.368|-83.353|-5|95
Al Qurayn|EG||30.616|31.735|2|95
Mainpuri|IN||27.229|79.029|5.5|95
Jaçanã|BR||-23.46|-46.575|-3|95
Khāmgaon|IN||20.707|76.568|5.5|95
Anusawari|TH||13.895|100.614|7|95
Roswell|US|GA|34.023|-84.362|-5|95
Aksum|ET||14.121|38.723|3|94
Makrāna|IN||27.044|74.724|5.5|94
Yonezawa|JP||37.91|140.117|9|94
Orem|US|UT|40.297|-111.695|-7|94
Allinagaram|IN||10.027|77.478|5.5|94
Dunhou|CN||27.05|114.9|8|94
Bayan Hot|CN||38.839|105.669|8|94
Tsentralno-Miskyi|UA||48.062|37.972|2|94
Ximeicun|CN||24.988|118.386|8|94
Yuzivskyi|UA||48.0|37.8|2|94
Azumino|JP||36.288|137.887|9|94
Daxi|TW||24.884|121.29|8|94
Novyy Urengoy|RU||66.083|76.633|5|94
Boryeong|KR||36.349|126.598|9|94
Yilan|TW||24.757|121.753|8|94
Awsīm|EG||30.123|31.136|2|94
Gjakovë|XK||42.38|20.431|1|94
Yishui|CN||35.785|118.628|8|94
Ruwa|ZW||-17.89|31.245|2|94
Sông Cầu|VN||13.456|109.223|7|94
Pendang|MY||5.995|100.479|8|94
Chomedey|CA||45.533|-73.75|-5|94
Paracatu|BR||-17.222|-46.875|-3|94
Fall River|US|MA|41.701|-71.155|-5|94
Cacém|PT||38.767|-9.298|0|94
Gudiyatham|IN||12.946|78.874|5.5|94
Zhongduo|CN||28.847|108.764|8|94
Hayes|GB||51.516|-0.423|0|94
Ashiya|JP||34.728|135.303|9|94
Dhār|IN||22.594|75.298|5.5|94
Lawrence|US|KS|38.972|-95.235|-6|94
Gambat|PK||27.352|68.522|5|94
Gesundbrunnen|DE||52.55|13.391|1|94
Novoural’sk|RU||57.255|60.091|5|94
The Woodlands|US|TX|30.158|-95.489|-6|94
Zheleznogorsk|RU||56.251|93.531|7|94
Bandar Kinrara|MY||3.049|101.642|8|94
Fangcheng|CN||33.257|113.001|8|94
West Albany|US|NY|42.683|-73.778|-5|94
Norrköping|SE||58.594|16.183|1|94
Bohicon|BJ||7.178|2.067|1|94
Daotian|CN||36.834|118.898|8|94
Yakima|US|WA|46.602|-120.506|-8|94
Kharkivskyi Masyv|UA||50.408|30.66|2|94
Baijiantan|CN||45.693|85.139|6|94
Yunnanyi|CN||25.424|100.689|8|94
Shuangliao|CN||43.511|123.501|8|94
Lajeado|BR||-29.467|-51.961|-3|94
García|MX||25.801|-100.586|-6|94
Quincy|US|MA|42.253|-71.002|-5|94
Aflou|DZ||34.113|2.102|1|94
Yala|TH||6.54|101.281|7|94
Dipolog|PH||8.567|123.335|8|94
Al-Qāsim|IQ||32.298|44.683|3|94
Baraut|IN||29.102|77.263|5.5|94
Zhaoyuan|CN||45.52|125.076|8|94
Michurinsk|RU||52.908|40.482|3|93
Kuala Nerus|MY||5.373|103.021|8|93
Kribi|CM||2.937|9.908|1|93
Guadalajara|ES||40.629|-3.162|1|93
Düren|DE||50.804|6.493|1|93
České Budějovice|CZ||48.974|14.474|1|93
Fuwwah|EG||31.204|30.549|2|93
Yashio|JP||35.823|139.839|9|93
Flatbush|US|NY|40.652|-73.959|-5|93
Lysychansk|UA||48.912|38.421|2|93
Monastir|TN||35.778|10.826|1|93
Harlow|GB||51.777|0.112|0|93
Dalai|CN||45.5|124.3|8|93
Hesperia|US|CA|34.426|-117.301|-8|93
Lere|NG||10.386|8.573|1|93
La Spezia|IT||44.103|9.824|1|93
Carson|US|CA|33.831|-118.282|-8|93
Barletta|IT||41.314|16.282|1|93
Modi‘in Makkabbim Re‘ut|IL||31.894|35.015|2|93
Polatlı|TR||39.577|32.141|3|93
Tangwu|CN||36.447|118.86|8|93
Boca Raton|US|FL|26.359|-80.083|-5|93
Jiayue|CN||36.024|119.176|8|93
Budapest XVIII. kerület|HU||47.444|19.176|1|93
Santa Monica|US|CA|34.019|-118.491|-8|93
Rubio|VE||7.702|-72.356|-4|93
Praga Północ|PL||52.254|21.035|1|93
Kalyani|IN||22.976|88.434|5.5|93
Changping|CN||40.216|116.235|8|93
Inagi|JP||35.633|139.5|9|93
Râmnicu Vâlcea|RO||45.1|24.367|2|93
Ōbu|JP||35.018|136.949|9|93
Galle|LK||6.046|80.21|5.5|93
Stilfontein|ZA||-26.845|26.768|2|93
Doddaballapura|IN||13.295|77.538|5.5|93
Heerlen|NL||50.884|5.982|1|93
Ozamiz City|PH||8.148|123.841|8|93
Lorca|ES||37.671|-1.702|1|93
Itajubá|BR||-22.426|-45.453|-3|93
Qonce|ZA||-32.881|27.394|2|93
Jinja|UG||0.439|33.203|3|93
Nouméa|NC||-22.274|166.449|11|93
Kitakami|JP||39.283|141.117|9|93
Heho|MM||20.723|96.823|6.5|93
Kalaw|MM||20.635|96.565|6.5|93
Wonosobo|ID||-7.359|109.903|7|93
La Marsa|TN||36.878|10.325|1|93
Kineshma|RU||57.437|42.128|3|93
Negage|AO||-7.759|15.272|1|93
Bafra|TR||41.568|35.903|3|93
Chīrāla|IN||15.824|80.352|5.5|93
Wukari|NG||7.871|9.778|1|93
Krasnogorsk|RU||55.819|37.33|3|93
San Marcos|US|CA|33.143|-117.166|-8|93
Guaíba|BR||-30.114|-51.325|-3|93
Pushkin|RU||59.714|30.396|3|93
Hastings|GB||50.856|0.58|0|93
Moa|CU||20.658|-74.951|-5|93
Lianzhou|CN||24.782|112.371|8|93
Sunyani|GH||7.34|-2.327|0|93
Malacatán|GT||14.911|-92.058|-6|93
Boyle Heights|US|CA|34.034|-118.205|-8|93
Magadan|RU||59.563|150.802|11|93
Banco Filipino Homes|PH||14.434|121.022|8|93
Beni Mered|DZ||36.524|2.861|1|93
Igbo-Ora|NG||7.434|3.288|1|93
Cajamar|BR||-23.356|-46.877|-3|93
High Peak|GB||53.368|-1.845|0|93
Akot|IN||21.096|77.059|5.5|93
Kaizuka|JP||34.45|135.35|9|93
Palimanan|ID||-6.707|108.424|7|93
Fatehpur|IN||27.995|74.956|5.5|93
Patos|BR||-7.024|-37.28|-3|93
Yingqiu|CN||36.527|118.993|8|93
Plantation|US|FL|26.134|-80.232|-5|93
Grudziądz|PL||53.484|18.754|1|93
São João da Boa Vista|BR||-21.969|-46.798|-3|93
Gharroli|IN||28.617|77.332|5.5|93
Njombe|TZ||-9.349|34.772|3|93
Rahlstedt|DE||53.602|10.157|1|93
Semenyih|MY||2.952|101.843|8|92
Maizuru|JP||35.45|135.333|9|92
Selong|ID||-8.65|116.532|8|92
Concepción|VE||10.412|-71.689|-4|92
Lynn|US|MA|42.467|-70.949|-5|92
Villa María|AR||-32.408|-63.24|-3|92
Ratchaburi|TH||13.537|99.817|7|92
Pamekasan|ID||-7.157|113.475|7|92
Clementi Housing Estate|SG||1.316|103.765|8|92
Sendai|JP||31.817|130.3|9|92
Al Hārithah|IQ||30.585|47.761|3|92
Esslingen|DE||48.74|9.305|1|92
Darlington|GB||54.524|-1.55|0|92
Muğla|TR||37.218|28.366|3|92
Bang Phlat|TH||13.794|100.504|7|92
Tübingen|DE||48.523|9.052|1|92
Pandeglang|ID||-6.308|106.107|7|92
Miami Beach|US|FL|25.791|-80.13|-5|92
Rajpura|IN||30.479|76.593|5.5|92
Dongcun|CN||36.777|121.16|8|92
Lucas do Rio Verde|BR||-13.071|-55.915|-4|92
Sibolga|ID||1.74|98.781|7|92
Sakai|JP||36.147|136.194|9|92
Vila Formosa|BR||-23.568|-46.546|-3|92
Arden-Arcade|US|CA|38.602|-121.379|-8|92
Pariaman|ID||-0.619|100.12|7|92
Kudus|ID||-6.805|110.841|7|92
Ballarpur|IN||19.847|79.346|5.5|92
Rohri|PK||27.692|68.895|5|92
Westminster|US|CA|33.759|-118.007|-8|92
Alessandria|IT||44.909|8.61|1|92
Longonjo|AO||-12.908|15.248|1|92
Longmont|US|CO|40.167|-105.102|-7|92
Hohoe|GH||7.152|0.474|0|92
Delmas|ZA||-26.147|28.683|2|92
Nasinu|FJ||-18.071|178.513|12|92
Duitama|CO||5.824|-73.034|-5|92
Ponta Porã|BR||-22.536|-55.726|-4|92
Muan|KR||34.99|126.479|9|92
Danjiangkou|CN||32.543|111.509|8|92
Paranavaí|BR||-23.073|-52.465|-3|92
Kot Kapūra|IN||30.581|74.826|5.5|92
Tepatitlán de Morelos|MX||20.817|-102.763|-6|92
Bai’anba|CN||30.763|108.437|8|92
Kabirwala|PK||30.405|71.863|5|92
Erciş|TR||39.026|43.36|3|92
Bugulma|RU||54.538|52.798|3|92
El Shorouk|EG||30.138|31.616|2|92
Sassari|IT||40.726|8.556|1|92
Kilosa|TZ||-6.833|36.983|3|92
Cruzeiro do Sul|BR||-7.628|-72.678|-5|92
Gravatá|BR||-8.201|-35.565|-3|92
Manhuaçu|BR||-20.258|-42.034|-3|92
Caringin|ID||-6.706|106.821|7|92
Bhandāra|IN||21.168|79.649|5.5|92
Santa Barbara|US|CA|34.421|-119.698|-8|92
Pato Branco|BR||-26.229|-52.671|-3|92
Ubatuba|BR||-23.434|-45.071|-3|92
Iserlohn|DE||51.375|7.703|1|92
Witten|DE||51.444|7.353|1|92
Nisshin|JP||35.137|137.052|9|92
Higashi-Matsuyama|JP||36.033|139.417|9|92
Cuamba|MZ||-14.803|36.537|2|92
Stevenage|GB||51.902|-0.203|0|92
Pickering|CA||43.9|-79.133|-5|92
Cidade Ocidental|BR||-16.11|-47.933|-3|92
Zhongshu|CN||24.517|103.767|8|92
Türkmenbaşy|TM||40.022|52.955|5|92
Southport|GB||53.646|-3.01|0|92
Huazhou|CN||21.633|110.583|8|92
Phú Thọ|VN||21.4|105.222|7|92
Cáceres|BR||-16.071|-57.679|-4|92
Ratingen|DE||51.297|6.849|1|92
Porto Amboim|AO||-10.733|13.768|1|92
Soran|IQ||36.656|44.542|3|92
Redding|US|CA|40.587|-122.392|-8|92
Xingren|CN||25.433|105.233|8|92
Cárdenas|MX||18.001|-93.376|-6|92
Grahamstown|ZA||-33.304|26.533|2|92
Banga|PH||6.424|124.776|8|92
Longquan|CN||24.672|102.161|8|92
Kalamariá|GR||40.583|22.95|2|92
Yatou|CN||37.157|122.438|8|92
Tanfang|CN||36.7|118.671|8|91
Kars|TR||40.598|43.085|3|91
Lingyuan|CN||41.24|119.401|8|91
Surallah|PH||6.375|124.745|8|91
Lodja|CD||-3.521|23.601|2|91
Tartu|EE||58.381|26.725|2|91
Sablayan|PH||12.835|120.769|8|91
Molārband|IN||28.503|77.314|5.5|91
Pergamino|AR||-33.891|-60.575|-3|91
Marl|DE||51.657|7.09|1|91
Bagaha|IN||24.529|85.06|5.5|91
Macon|US|GA|32.841|-83.632|-5|91
Bạch Mai|VN||20.983|105.833|7|91
Tucuruí|BR||-3.766|-49.679|-3|91
Jirapa|GH||10.537|-2.702|0|91
Rayachoti|IN||14.057|78.751|5.5|91
Arujá|BR||-23.396|-46.321|-3|91
Al Minshāh|EG||26.477|31.804|2|91
Daisen|JP||39.441|140.49|9|91
Nakonde|ZM||-9.342|32.745|2|91
Bethlehem|ZA||-28.231|28.307|2|91
Niğde|TR||37.966|34.679|3|91
Newmarket|CA||44.05|-79.466|-5|91
Lünen|DE||51.616|7.529|1|91
Yaroslavskiy|RU||55.883|37.717|3|91
Lefortovo|RU||55.767|37.7|3|91
Launceston|AU||-41.439|147.135|10|91
Ga-Rankuwa|ZA||-25.617|27.995|2|91
Gaoyou|CN||32.789|119.442|8|91
Kunjah|PK||32.53|73.975|5|91
Lüleburgaz|TR||41.402|27.357|3|91
Myitkyina|MM||25.383|97.396|6.5|91
Lqoliaa|MA||30.298|-9.466|1|91
Yulinshi|CN||38.292|109.738|8|91
Chauk|MM||20.899|94.818|6.5|91
Al Badrashayn|EG||29.85|31.267|2|91
Thakhèk|LA||17.41|104.831|7|91
Chinhoyi|ZW||-17.367|30.2|2|91
Namyangju|KR||37.637|127.214|9|91
‘Amrān|YE||15.659|43.944|3|91
Imizu|JP||36.768|137.126|9|91
Meridian|US|ID|43.612|-116.392|-7|91
San Leandro|US|CA|37.725|-122.156|-8|91
Kishorganj|BD||24.439|90.783|6|91
Mtwapa|KE||-3.939|39.749|3|91
Emure-Ekiti|NG||7.436|5.459|1|91
Hanting|CN||36.771|119.211|8|91
Bohodukhivskyi|UA||47.967|37.863|2|91
Kattaqo’rg’on Shahri|UZ||39.905|66.266|5|91
Greenville|US|NC|35.613|-77.366|-5|91
Hradec Králové|CZ||50.209|15.833|1|91
Tongren|CN||27.717|109.185|8|91
Körfez|TR||40.767|29.783|3|91
Mihara|JP||34.4|133.083|9|91
Çankırı|TR||40.6|33.615|3|91
Eslāmābād-e Gharb|IR||34.109|46.53|3.5|91
Chester|GB||53.191|-2.892|0|91
Moḩammadīyeh|IR||36.224|50.182|3.5|91
Retalhuleu|GT||14.536|-91.678|-6|91
Nanaimo|CA||49.166|-123.94|-8|91
Ziway|ET||7.933|38.717|3|90
Palmerston North|NZ||-40.356|175.611|12|90
Kuznetsk|RU||53.117|46.6|3|90
Tual|ID||-5.629|132.752|9|90
Montelíbano|CO||7.979|-75.42|-5|90
Xihe|CN||31.686|113.466|8|90
Guliston|UZ||40.495|68.775|5|90
San Juan Bautista|VE||11.012|-63.944|-4|90
Ústí nad Labem|CZ||50.661|14.032|1|90
Cubal|AO||-13.039|14.245|1|90
Kadayanallur|IN||9.073|77.342|5.5|90
Phra Khanong|TH||13.702|100.602|7|90
Valparai|IN||10.327|76.951|5.5|90
Masvingo|ZW||-20.064|30.828|2|90
Abū Qurqāş|EG||27.93|30.838|2|90
Duobao|CN||30.67|112.69|8|90
Kirovo-Chepetsk|RU||58.551|50.031|3|90
Berdsk|RU||54.754|83.096|7|90
Bougouni|ML||11.418|-7.483|0|90
Bela Bela|ZA||-24.883|28.283|2|90
Pleven|BG||43.418|24.617|2|90
Reconquista|AR||-29.15|-59.65|-3|90
Huddinge|SE||59.237|17.982|1|90
Pollachi|IN||10.658|77.008|5.5|90
Daharki|PK||28.054|69.702|5|90
Sishui|CN||35.649|117.276|8|90
Prosperidad|PH||8.58|125.896|8|90
El Khroub|DZ||36.263|6.694|1|90
Alabel|PH||6.102|125.29|8|90
Wajir|KE||1.747|40.057|3|90
Araripina|BR||-7.576|-40.498|-3|90
Marudi|MY||4.183|114.317|8|90
New Plymouth|NZ||-39.067|174.083|12|90
Kāvali|IN||14.916|79.994|5.5|90
Edmond|US|OK|35.653|-97.478|-6|90
Wembley|GB||51.552|-0.297|0|90
Airdrie|CA||51.3|-114.035|-7|90
San Vicente|AR||-35.025|-58.424|-3|90
Botoşani|RO||47.75|26.667|2|90
Dubai Silicon Oasis|AE||25.12|55.387|4|90
Cela|AO||-11.422|15.123|1|90
Cafunfo|AO||-8.767|17.996|1|90
Quissecula|AO||-11.392|15.092|1|90
Kanata|CA||45.3|-75.916|-5|90
Gantang|CN||27.438|111.973|8|90
Roha|IN||18.437|73.12|5.5|90
Alvand|IR||36.189|50.064|3.5|90
Chinatown|US|NY|40.716|-73.996|-5|90
Luomen|CN||34.754|105.025|8|90
Fort-de-France|MQ||14.604|-61.074|-4|90
Ancona|IT||43.607|13.51|1|90
Isieke|NG||6.382|8.037|1|90
Huaidian|CN||33.433|115.033|8|90
Mancherial|IN||18.871|79.429|5.5|90
Dinga|PK||32.641|73.72|5|90
Kwail-ŭp|KP||38.446|125.019|9|90
Ponte Rasa|BR||-23.516|-46.494|-3|90
Mogok|MM||22.918|96.51|6.5|90
Nampa|US|ID|43.541|-116.563|-7|90
Patrocínio|BR||-18.944|-46.992|-3|90
Saphan Sung|TH||13.77|100.685|7|90
Point Pedro|LK||9.817|80.233|5.5|90
Butajīra|ET||8.117|38.367|3|90
Avignon|FR||43.948|4.809|1|90
Gatchina|RU||59.576|30.128|3|90
Baisha|CN||21.717|109.683|8|90
Grays|GB||51.476|0.325|0|90
Msaken|TN||35.729|10.581|1|90
Itapeva|BR||-23.982|-48.876|-3|90
Olavarría|AR||-36.894|-60.323|-3|90
Masasi|TZ||-10.717|38.8|3|90
Lillestrøm|NO||59.956|11.049|1|90
Calauan|PH||14.15|121.315|8|90
Avaniyāpuram|IN||9.882|78.113|5.5|90
Nyaunglebin|MM||17.954|96.722|6.5|90
Trenton|US|NJ|40.217|-74.743|-5|90
Kōka|JP||34.98|136.158|9|90
Sangyoung|MM||16.806|96.134|6.5|90
Miaohang|CN||31.325|121.44|8|90
Maitland|AU||-32.733|151.557|10|90
Sandy Hills|US|UT|40.581|-111.851|-7|90
Gurupi|BR||-11.729|-49.069|-3|90
Aricanduva|BR||-23.574|-46.516|-3|90
Murādnagar|IN||28.781|77.499|5.5|89
Tuggeranong|AU||-35.416|149.07|10|89
Ankleshwar|IN||21.632|72.99|5.5|89
Circoiscrizione VII|IT||45.078|7.697|1|89
Fujin|CN||47.247|132.03|8|89
Kadiri|IN||14.112|78.16|5.5|89
Granada|NI||11.931|-85.954|-6|89
Níkaia|GR||37.967|23.65|2|89
Tân Bình|VN||10.803|106.66|7|89
Katwa|CD||0.089|29.309|2|89
Mulongo|CD||-7.835|26.999|2|89
Marseille 13|FR||43.319|5.408|1|89
Lankaran|AZ||38.754|48.851|4|89
Huaicheng|CN||23.92|112.176|8|89
Shahdol|IN||23.294|81.362|5.5|89
Shrirampur|IN||19.622|74.657|5.5|89
Kwangyang|KR||34.975|127.589|9|89
Alīgūdarz|IR||33.404|49.692|3.5|89
Ŭndŏk|KP||42.519|130.335|9|89
Houmt Souk|TN||33.876|10.857|1|89
Miragoâne|HT||18.446|-73.09|-5|89
Gießen|DE||50.587|8.676|1|89
Polangui|PH||13.292|123.486|8|89
Hongseong|KR||36.601|126.665|9|89
Mahobā|IN||25.291|79.875|5.5|89
Guidonia Montecelio|IT||41.994|12.722|1|89
Micheng|CN||25.343|100.487|8|89
Kalibo (poblacion)|PH||11.706|122.364|8|89
Mudon|MM||16.256|97.725|6.5|89
Lucheng|CN||31.234|117.281|8|89
Hede|CN||33.772|120.262|8|89
Kūhdasht|IR||33.533|47.61|3.5|89
Chengxiang|CN||31.398|109.571|8|89
Biyalā|EG||31.174|31.222|2|89
Harrogate|GB||53.991|-1.537|0|89
Banjar|ID||-8.19|114.968|8|89
Bibir Hat|BD||22.683|91.791|6|89
Sambava|MG||-14.267|50.167|3|89
Biryulëvo Zapadnoye|RU||55.587|37.646|3|89
Nusaybin|TR||37.07|41.215|3|89
Cicurug|ID||-6.781|106.782|7|89
Nandajie|CN||29.338|105.892|8|89
Lengshuitan|CN||26.411|111.596|8|89
Kartasura|ID||-7.552|110.738|7|89
Calabanga|PH||13.707|123.209|8|89
Shwebo|MM||22.569|95.698|6.5|89
Iga|JP||34.758|136.135|9|89
Sao Domingos|BR||-23.493|-46.748|-3|89
Talavera de la Reina|ES||39.963|-4.831|1|89
Hartlepool|GB||54.686|-1.21|0|89
Ereğli|TR||41.283|31.418|3|89
Fusagasugá|CO||4.336|-74.364|-5|89
Mangaldan|PH||16.07|120.403|8|89
Newton|US|MA|42.337|-71.209|-5|89
Nuneaton|GB||52.523|-1.465|0|89
Toms River|US|NJ|39.954|-74.198|-5|89
Rāmgarh|IN||23.63|85.522|5.5|89
Habiganj|BD||24.38|91.413|6|89
Wangqing|CN||43.311|129.763|8|89
Budapest II. kerület|HU||47.52|19.022|1|89
Rafaela|AR||-31.253|-61.491|-3|89
Carmel|US|IN|39.978|-86.118|-5|89
Xiazhuang|CN||36.449|119.836|8|89
Contai|IN||21.78|87.749|5.5|89
Khan Na Yao|TH||13.826|100.677|7|89
Hanau am Main|DE||50.134|8.914|1|89
Montero|BO||-17.339|-63.251|-4|89
Sangrūr|IN||30.245|75.845|5.5|89
Dongxing|CN||21.55|107.967|8|89
Chosica|PE||-11.943|-76.709|-5|89
Val Dor|MY||5.252|100.49|8|89
Campo di Marte|IT||43.777|11.277|1|89
Alaghsas|NE||17.019|8.017|1|89
Thul|PK||28.24|68.775|5|89
Centro|ES||28.127|-15.431|0|89
Gengqing|CN||31.817|98.581|8|89
Pardubice|CZ||50.041|15.777|1|89
Linjiacun|CN||35.994|119.65|8|89
Zhoujiaba|CN||30.843|108.366|8|88
Norwalk|US|CT|41.118|-73.408|-5|88
Waukegan|US|IL|42.364|-87.845|-6|88
Deltona|US|FL|28.901|-81.264|-5|88
Takayama|JP||36.133|137.25|9|88
Berisso|AR||-34.871|-57.883|-3|88
La Haute-Saint-Charles|CA||46.89|-71.372|-5|88
Honghe|CN||36.403|118.918|8|88
Hawthorne|US|CA|33.916|-118.353|-8|88
Montepuez|MZ||-13.126|39.0|2|88
Nirmal|IN||19.097|78.344|5.5|88
Fūlād Shahr|IR||32.487|51.397|3.5|88
Al Bahah|SA||20.013|41.468|3|88
Fukuroi|JP||34.75|137.917|9|88
Bhimdatta|NP||28.964|80.177|5.75|88
Klangenan|ID||-6.709|108.44|7|88
El Puerto de Santa María|ES||36.594|-6.233|1|88
Mobara|JP||35.426|140.296|9|88
Ben Arous|TN||36.755|10.222|1|88
Ciénaga|CO||11.007|-74.248|-5|88
Le Kram|TN||36.836|10.316|1|88
Hastings|NZ||-39.638|176.849|12|88
Heroica Ciudad de Juchitán de Zaragoza|MX||16.434|-95.022|-6|88
Ifo|NG||6.815|3.195|1|88
Baixi|CN||28.7|104.549|8|88
Fort Smith|US|AR|35.386|-94.399|-6|88
Deoband|IN||29.695|77.68|5.5|88
North Vancouver|CA||49.316|-123.069|-8|88
Suffolk|US|VA|36.728|-76.585|-5|88
Sugar Land|US|TX|29.62|-95.635|-6|88
Livermore|US|CA|37.682|-121.768|-8|88
Lidu|CN||29.739|107.295|8|88
Kozan|TR||37.455|35.816|3|88
Neyyāttinkara|IN||8.399|77.086|5.5|88
Tāndā|IN||26.55|82.658|5.5|88
Bais|PH||9.591|123.123|8|88
Mogoditshane|BW||-24.627|25.866|2|88
Nowshera Kalan|PK||34.019|71.974|5|88
Taikkyi|MM||17.314|95.963|6.5|88
Sarov|RU||54.948|43.315|3|88
Arayat|PH||15.15|120.77|8|88
Nashua|US|NH|42.765|-71.468|-5|88
Yuzhou|CN||34.155|113.468|8|88
Qorveh|IR||35.166|47.806|3.5|88
Samannūd|EG||30.962|31.241|2|88
Yingge|TW||24.956|121.351|8|88
Wakiso|UG||0.404|32.459|3|88
Idiofa|CD||-4.966|19.592|1|88
Gusong|CN||28.313|105.238|8|88
Kolar|IN||23.165|77.419|5.5|88
Yozgat|TR||39.82|34.804|3|88
Al-Tabqa|SY||35.838|38.548|3|88
Reading|US|PA|40.336|-75.927|-5|88
Jhumri Telaiya|IN||24.435|85.53|5.5|88
Redditch|GB||52.306|-1.946|0|88
Surigao|PH||9.789|125.495|8|88
Perus|BR||-23.405|-46.755|-3|88
Balkanabat|TM||39.511|54.367|5|88
Guanambi|BR||-14.223|-42.781|-3|88
Yeysk|RU||46.693|38.279|3|88
Tagaytay|PH||14.095|120.934|8|88
Ŏrang|KP||41.448|129.656|9|88
Arecibo|PR||18.472|-66.716|-4|88
Hanchuan|CN||30.65|113.767|8|88
Aruppukkottai|IN||9.51|78.096|5.5|88
Takasago|JP||34.763|134.792|9|88
Maumere|ID||-8.62|122.211|8|88
Buzuluk|RU||52.778|52.259|5|88
Dapitan|PH||8.656|123.423|8|88
Concord|US|NC|35.409|-80.582|-5|88
Farīdkot|IN||30.674|74.756|5.5|88
Tiefu|CN||34.533|118.033|8|88
Maco|PH||7.362|125.855|8|88
San Antonio|CL||-33.595|-71.607|-4|88
Velbert|DE||51.335|7.043|1|88
Kadugli|SD||11.011|29.718|2|88
Qiongshan|CN||20.009|110.354|8|88
Madgaon|IN||15.275|73.958|5.5|88
Gitarama|RW||-2.074|29.757|2|88
Ludwigsburg|DE||48.897|9.192|1|88
Xiangxiang|CN||27.733|112.533|8|88
Deqing|CN||30.545|119.96|8|88
Indio|US|CA|33.721|-116.217|-8|88
Rio Rancho|US|NM|35.233|-106.664|-7|88
Enchanted Hills|US|NM|35.337|-106.593|-7|88
Taroudant|MA||30.47|-8.877|1|88
Shevchenkivskyi|UA||48.563|39.332|2|88
Junín|AR||-34.594|-60.946|-3|88
Santa Fe|US|NM|35.687|-105.938|-7|88
Sandy|US|UT|40.592|-111.884|-7|87
Xujiang|CN||26.839|116.32|8|87
Settsu|JP||34.778|135.595|9|87
Wonosari|ID||-7.966|110.604|7|87
Patnos|TR||39.225|42.857|3|87
Whittier|US|CA|33.979|-118.033|-8|87
Velampālaiyam|IN||11.138|77.311|5.5|87
Thượng Cát|VN||21.093|105.732|7|87
Ben Gardane|TN||33.138|11.22|1|87
Bantayan|PH||11.168|123.722|8|87
Midrand|ZA||-25.976|28.118|2|87
Maghnia|DZ||34.85|-1.728|1|87
Canarsie|US|NY|40.644|-73.901|-5|87
Caratinga|BR||-19.79|-42.139|-3|87
Jamūī|IN||24.926|86.225|5.5|87
Qaraçuxur|AZ||40.397|49.974|4|87
Maladziečna|BY||54.317|26.854|3|87
Bishan New Town|SG||1.35|103.849|8|87
Glyfáda|GR||37.863|23.758|2|87
Lisovyi Masyv|UA||50.472|30.631|2|87
Igede-Ekiti|NG||7.668|5.126|1|87
Kirkland|US|WA|47.681|-122.209|-8|87
Ende|ID||-8.843|121.662|8|87
Mishan|CN||45.55|131.883|8|87
Lund|SE||55.706|13.193|1|87
Nenjiang|CN||49.174|125.22|8|87
Sefrou|MA||33.832|-4.828|1|87
Anjār|IN||23.113|70.027|5.5|87
Menifee|US|CA|33.728|-117.146|-8|87
Cornellà de Llobregat|ES||41.35|2.083|1|87
Fulham|GB||51.48|-0.199|0|87
Londonderry County Borough|GB||54.997|-7.309|0|87
Paralakhemundi|IN||18.776|84.095|5.5|87
Houndé|BF||11.5|-3.517|0|87
Brindisi|IT||40.632|17.936|1|87
Newport Beach|US|CA|33.619|-117.929|-8|87
Tracy|US|CA|37.74|-121.426|-8|87
Ad Douiem|SD||14.001|32.312|2|87
Citrus Heights|US|CA|38.707|-121.281|-8|87
Norton|ZW||-17.883|30.7|2|87
Bend|US|OR|44.058|-121.315|-8|87
Lerik|AZ||38.774|48.415|4|87
Gubkin|RU||51.284|37.535|3|87
Vavoua|CI||7.382|-6.478|0|87
Brigittenau|AT||48.243|16.376|1|87
Effium|NG||6.631|8.058|1|87
Jharia|IN||23.741|86.415|5.5|87
Hacienda Santa Fe|MX||20.518|-103.381|-6|87
Kongolo|CD||-5.385|27.0|2|87
Serra Talhada|BR||-7.992|-38.298|-3|87
Ban Mai|TH||7.204|100.545|7|87
Sơn Trà|VN||16.061|108.233|7|87
Cacoal|BR||-11.439|-61.447|-4|87
Menglang|CN||22.562|99.91|8|87
San Ramón de la Nueva Orán|AR||-23.137|-64.324|-3|87
Ad Dawādimī|SA||24.508|44.392|3|87
Campana|AR||-34.163|-58.959|-3|87
Montréal-Nord|CA||45.602|-73.631|-5|87
Louis Trichardt|ZA||-23.044|29.903|2|87
Kāraikāl|IN||10.917|79.833|5.5|87
Canton|US|MI|42.309|-83.482|-5|87
Caguas|PR||18.234|-66.049|-4|87
Kāmthi|IN||21.216|79.197|5.5|87
Lehigh Acres|US|FL|26.625|-81.625|-5|87
Hānsi|IN||29.102|75.963|5.5|87
Greenburgh|US|NY|41.033|-73.843|-5|87
Kasoa|GH||5.534|-0.417|0|87
Shizilu|CN||35.171|118.829|8|87
Asnières-sur-Seine|FR||48.917|2.283|1|87
Batticaloa|LK||7.71|81.692|5.5|87
Nanterre|FR||48.892|2.207|1|87
Gbawe|GH||5.577|-0.31|0|87
Tumaco|CO||1.791|-78.793|-5|87
Chaykovskiy|RU||56.763|54.113|5|87
Rat Burana|TH||13.682|100.506|7|87
Atlixco|MX||18.908|-98.436|-6|87
Brno střed|CZ||49.193|16.607|1|87
Ixelles|BE||50.833|4.367|1|87
Barra do Corda|BR||-5.506|-45.243|-3|87
Mayiladuthurai|IN||11.104|79.655|5.5|87
Podilskyi|UA||48.504|32.28|2|87
Jiangshan|CN||36.678|120.529|8|87
Hualpén|CL||-36.789|-73.102|-4|87
Paraiso|MX||18.401|-93.214|-6|87
Unaí|BR||-16.358|-46.906|-3|87
Vĩnh Tuy|VN||21.0|105.883|7|87
Gotemba|JP||35.319|138.943|9|87
Abū an Numrus|EG||29.95|31.2|2|87
Bojonegoro|ID||-7.15|111.882|7|87
Zhaogezhuang|CN||39.765|118.412|8|87
Toledo|ES||39.858|-4.023|1|87
Al Farwānīyah|KW||29.277|47.959|3|87
Anakapalle|IN||17.691|83.004|5.5|87
Victorias|PH||10.902|123.07|8|87
Hamakita|JP||34.8|137.783|9|87
Tulcán|EC||0.812|-77.717|-5|86
Idanre|NG||7.113|5.116|1|86
Apartadó|CO||7.883|-76.626|-5|86
Bloomington|US|MN|44.841|-93.298|-6|86
West Town|US|IL|41.894|-87.675|-6|86
Anlong|CN||25.1|105.517|8|86
Tagbilaran City|PH||9.656|123.852|8|86
Puli|TW||23.966|120.97|8|86
Navegantes|BR||-26.899|-48.654|-3|86
Germantown|US|MD|39.173|-77.272|-5|86
Kitanagoya|JP||35.247|136.878|9|86
Le Sud-Ouest|CA||45.472|-73.59|-5|86
Gyōda|JP||36.141|139.46|9|86
Clifton|US|NJ|40.858|-74.164|-5|86
Nitra|SK||48.308|18.085|1|86
Miaoli|TW||24.564|120.824|8|86
Qamdo|CN||31.13|97.18|8|86
Cái Răng|VN||10.001|105.751|7|86
Kampung Manjoi|MY||4.619|101.069|8|86
Dunkirk|FR||51.034|2.377|1|86
Bangkalan|ID||-7.045|112.735|7|86
Chigorodó|CO||7.666|-76.681|-5|86
Kasihan|ID||-7.827|110.329|7|86
Viacha|BO||-16.65|-68.3|-4|86
Maduravoyal|IN||13.068|80.163|5.5|86
Ibshawāy|EG||29.359|30.681|2|86
Kashiwazaki|JP||37.367|138.55|9|86
Lyon 08|FR||45.736|4.869|1|86
Sārni|IN||22.103|78.172|5.5|86
Grimsby|GB||53.565|-0.076|0|86
Nanfeng|CN||23.727|111.797|8|86
Ama|JP||35.183|136.8|9|86
Cannock|GB||52.69|-2.031|0|86
Duluth|US|MN|46.783|-92.107|-6|86
Moncton|CA||46.095|-64.796|-4|86
Rutoma|UG||-0.567|30.383|3|86
Champaign|US|IL|40.116|-88.243|-6|86
Volos|GR||39.369|22.948|2|86
Samch’ŏn|KP||38.359|125.326|9|86
Gbarnga|LR||6.995|-9.471|0|86
Potiskum|NG||11.714|11.081|1|86
Ar Rumaylah|AE||25.403|55.433|4|86
Tajrīsh|IR||35.804|51.426|3.5|86
Lianozovo|RU||55.898|37.587|3|86
Babushkin|RU||55.869|37.73|3|86
Novi Pazar|RS||43.137|20.512|1|86
Melilla|ES||35.294|-2.938|1|86
Poitiers|FR||46.583|0.343|1|86
Dausa|IN||26.89|76.336|5.5|86
Kepong|MY||3.214|101.64|8|86
Keffi|NG||8.847|7.874|1|86
Galway|IE||53.272|-9.051|0|86
Usol’ye-Sibirskoye|RU||52.752|103.645|8|86
Bukit Timah|SG||1.328|103.791|8|86
Lichterfelde|DE||52.433|13.308|1|86
Panevėžys|LT||55.732|24.36|2|86
Zhonggulou|CN||30.825|108.384|8|86
Parādīp Garh|IN||20.316|86.609|5.5|86
Heidelberg|ZA||-26.505|28.359|2|86
Makoko|NG||6.496|3.388|1|86
Flensburg|DE||54.788|9.437|1|86
Longnan|CN||33.398|104.917|8|86
Peterborough|CA||44.3|-78.316|-5|86
Agua Rasa|BR||-23.567|-46.572|-3|86
Ryūgasaki|JP||35.9|140.183|9|86
Treviso|IT||45.667|12.242|1|86
Helong|CN||42.54|128.997|8|86
Near North Side|US|IL|41.9|-87.635|-6|86
Tecomán|MX||18.916|-103.877|-6|86
Peñaflor|CL||-33.606|-70.876|-4|86
Valença|BR||-13.37|-39.073|-3|86
Obruchevo|RU||55.659|37.523|3|86
Adwa|ET||14.163|38.899|3|86
Esmeraldas|BR||-19.762|-44.314|-3|86
Redenção|BR||-8.029|-50.031|-3|86
Chino|US|CA|34.012|-117.689|-8|86
Arauca|CO||7.085|-70.759|-5|86
El Bayadh|DZ||33.683|1.019|1|86
Mukachevo|UA||48.442|22.718|2|86
Krasnaya Glinka|RU||53.738|52.939|5|86
Yokote|JP||39.317|140.55|9|86
Alhambra|US|CA|34.095|-118.127|-8|86
Svetlanovskiy|RU||60.003|30.331|3|86
Bangil|ID||-7.599|112.819|7|86
Nanding|CN||36.748|118.056|8|85
Birni N Konni|NE||13.796|5.25|1|85
Moriyama|JP||35.067|135.983|9|85
Ogden|US|UT|41.223|-111.974|-7|85
Sóc Sơn|VN||21.258|105.849|7|85
Lakang|MM||24.661|97.189|6.5|85
Versailles|FR||48.804|2.134|1|85
Guozhen|CN||34.366|107.359|8|85
Voznesenskyi|UA||47.932|37.63|2|85
Sandnes|NO||58.852|5.735|1|85
Khalifah A City|AE||24.426|54.605|4|85
Tārūt|SA||26.573|50.04|3|85
Los Reyes Acaquilpan|MX||19.364|-98.977|-6|85
Maun|BW||-19.983|23.417|2|85
Santo Amaro|BR||-23.645|-46.704|-3|85
Torre del Greco|IT||40.789|14.368|1|85
Al Marj|LY||32.493|20.829|2|85
Lido di Ostia|IT||41.732|12.277|1|85
Redwood City|US|CA|37.485|-122.236|-8|85
Sekimachi|JP||35.483|136.917|9|85
Dengzhou|CN||37.808|120.759|8|85
Wedding|DE||52.547|13.356|1|85
Mehestan|IR||35.989|50.745|3.5|85
Yegor’yevsk|RU||55.38|39.041|3|85
Goiana|BR||-7.561|-35.002|-3|85
Courbevoie|FR||48.897|2.257|1|85
Bellingham|US|WA|48.76|-122.488|-8|85
Qufu|CN||35.597|116.991|8|85
Essaouira|MA||31.512|-9.77|1|85
Makeni|SL||8.886|-12.044|0|85
Iwamizawa|JP||43.2|141.76|9|85
Camboriú|BR||-27.025|-48.654|-3|85
Hingoli|IN||19.715|77.142|5.5|85
Gia Nghĩa|VN||12.004|107.691|7|85
Muñoz|PH||15.716|120.903|8|85
Monte Chingolo|AR||-34.73|-58.354|-3|85
O'Fallon|US|MO|38.811|-90.7|-6|85
Puerto Maldonado|PE||-12.589|-69.199|-5|85
Santa Inês|BR||-3.667|-45.38|-3|85
Mohammed Bin Zayed City|AE||24.348|54.554|4|85
Sintang|ID||0.067|111.5|7|85
Rukban|JO||33.314|38.703|3|85
Damansara Damai|MY||3.199|101.592|8|85
Vwawa|TZ||-9.108|32.935|3|85
Repentigny|CA||45.742|-73.45|-5|85
Gonaïves|HT||19.448|-72.689|-5|85
Sathon|TH||13.709|100.526|7|85
Bāruni|IN||25.475|85.968|5.5|85
Lorena|BR||-22.731|-45.125|-3|85
Hoover|US|AL|33.405|-86.811|-6|85
Créteil|FR||48.793|2.466|1|85
Jeypore|IN||18.856|82.572|5.5|85
Amsterdam-Zuidoost|NL||52.307|4.972|1|85
Como|IT||45.808|9.083|1|85
Ílion|GR||38.033|23.7|2|85
Madaripur|BD||23.171|90.209|6|85
Ciudad Mante|MX||22.743|-98.972|-6|85
Konotop|UA||51.233|33.2|2|85
Ijuí|BR||-28.388|-53.915|-3|85
Rivera|UY||-30.905|-55.551|-3|85
Komae|JP||35.634|139.575|9|85
Laojunmiao|CN||39.833|97.733|8|85
Cottbus|DE||51.758|14.329|1|85
Túxpam de Rodríguez Cano|MX||20.958|-97.408|-6|85
Seropédica|BR||-22.744|-43.708|-3|85
Chiguayante|CL||-36.926|-73.028|-4|85
Epe|NG||6.584|3.983|1|85
El Ejido|ES||36.776|-2.815|1|85
Nakatsu|JP||33.598|131.188|9|85
Melbourne|US|FL|28.084|-80.608|-5|85
Gamboru|NG||12.373|14.207|1|85
Dien Bien Phu|VN||21.386|103.023|7|85
Tlaxcala|MX||19.318|-98.238|-6|85
Hawr al ‘Anz|AE||25.277|55.337|4|85
Akhisar|TR||38.919|27.84|3|85
Danbury|US|CT|41.395|-73.454|-5|85
Sumenep|ID||-7.012|113.86|7|85
Ushiku|JP||35.967|140.133|9|85
Katunayaka|LK||7.17|79.888|5.5|85
Yeongju|KR||36.822|128.631|9|85
Pinheiro|BR||-2.521|-45.083|-3|85
Dacheng|CN||19.509|109.393|8|85
Mianyang|CN||33.157|106.694|8|85
Bijnor|IN||29.373|78.136|5.5|85
Tanjay|PH||9.516|123.158|8|85
St Albans|GB||51.75|-0.333|0|85
Fnidek|MA||35.849|-5.357|1|85
Dhoraji|IN||21.734|70.45|5.5|85
East Norwalk|US|CT|41.106|-73.398|-5|85
Gununo|ET||6.925|37.653|3|85
Āreka|ET||7.067|37.7|3|84
Edinburg|US|TX|26.302|-98.163|-6|84
Vīrappanchathiram|IN||11.353|77.713|5.5|84
Sunrise|US|FL|26.134|-80.113|-5|84
Salina Cruz|MX||16.175|-95.194|-6|84
Sant'Ana do Livramento|BR||-30.891|-55.533|-3|84
Dundee|ZA||-28.167|30.234|2|84
Carrao|BR||-23.551|-46.538|-3|84
Wilhelmshaven|DE||53.548|8.104|1|84
Qūş|EG||25.915|32.763|2|84
Nowy Sącz|PL||49.622|20.697|1|84
Ogaminana|NG||7.594|6.218|1|84
Akçapınar|TR||38.947|38.942|3|84
Kasserine|TN||35.168|8.837|1|84
Chita|JP||35.003|136.864|9|84
Karakol|KG||42.49|78.392|6|84
Piet Retief|ZA||-27.007|30.813|2|84
Mackay|AU||-21.153|149.166|10|84
Dazhong|CN||33.2|120.458|8|84
Ettadhamen|TN||36.832|10.11|1|84
Suceava|RO||47.633|26.25|2|84
Heróica Zitácuaro|MX||19.437|-100.356|-6|84
Liaolan|CN||36.674|119.875|8|84
Bālāghāt|IN||21.816|80.188|5.5|84
Trinidad|BO||-14.832|-64.903|-4|84
Phuthaditjhaba|ZA||-28.524|28.816|2|84
Çerkezköy|TR||41.286|27.999|3|84
Jinxiang|CN||27.433|120.606|8|84
Yurga|RU||55.723|84.886|7|84
Timbuktu|ML||16.773|-3.007|0|84
Voskresenka|UA||50.485|30.603|2|84
Quixadá|BR||-4.971|-39.015|-3|84
Hellersdorf|DE||52.533|13.609|1|84
Moju|BR||-1.884|-48.769|-3|84
Dongxia|CN||36.749|118.583|8|84
Saint-Pierre|RE||-21.339|55.478|4|84
Techiman|GH||7.591|-1.939|0|84
Bloomington|US|IN|39.165|-86.526|-5|84
Komendantsky aerodrom|RU||60.004|30.275|3|84
Kampung Sungai Kajang|MY||3.416|101.173|8|84
Feni|BD||23.014|91.397|6|84
Udhampur|IN||32.924|75.136|5.5|84
Wanju|KR||35.845|127.148|9|84
Najībābād|IN||29.612|78.343|5.5|84
Wako|JP||35.789|139.623|9|84
Binonga|PH||10.772|122.982|8|84
Reinickendorf|DE||52.564|13.336|1|84
Degan|CN||29.278|106.232|8|84
Xiannü|CN||32.428|119.56|8|84
Bāghestān|IR||35.647|51.134|3.5|84
Ayase|JP||35.435|139.426|9|84
Idaiyarpālaiyam|IN||11.039|76.924|5.5|84
Higashiyamato|JP||35.763|139.446|9|84
Cicero|US|IL|41.846|-87.754|-6|84
Darhan|MN||49.487|105.923|8|84
Paris 10 Entrepôt|FR||48.871|2.356|1|84
Yinma|CN||36.661|119.463|8|84
Hemet|US|CA|33.748|-116.973|-8|84
Chiclana de la Frontera|ES||36.42|-6.144|1|84
Cianorte|BR||-23.663|-52.605|-3|84
Ocotlán|MX||20.351|-102.768|-6|84
Fredrikstad|NO||59.218|10.93|1|84
Sliven|BG||42.686|26.326|2|84
Jardim Paulista|BR||-23.567|-46.664|-3|84
South Shields|GB||54.999|-1.432|0|84
Derry|GB||54.998|-7.309|0|84
Belo Jardim|BR||-8.336|-36.424|-3|84
Hilversum|NL||52.223|5.176|1|84
Lingdong|CN||46.554|131.145|8|84
Nanzhang Chengguanzhen|CN||31.784|111.828|8|84
Hamma Bouziane|DZ||36.412|6.596|1|84
Al Qanāţir al Khayrīyah|EG||30.193|31.137|2|84
San Pedro|US|CA|33.736|-118.292|-8|84
Ahwatukee Foothills|US|AZ|33.342|-111.984|-7|83
Paris 10e Arrondissement|FR||48.877|2.359|1|83
Kisilevsk|RU||53.996|86.648|7|83
Busto Arsizio|IT||45.611|8.849|1|83
Şabrātah|LY||32.793|12.488|2|83
Yangp'yŏng|KR||37.49|127.491|9|83
Ungsang|KR||35.406|129.169|9|83
Kafr az Zayyāt|EG||30.825|30.818|2|83
Johns Creek|US|GA|34.029|-84.199|-5|83
La Piedad de Cabadas|MX||20.341|-102.023|-6|83
Mission|US|TX|26.216|-98.325|-6|83
Yamatokōriyama|JP||34.607|135.77|9|83
Troy|US|MI|42.606|-83.15|-5|83
São Bento do Sul|BR||-26.25|-49.379|-3|83
Marilao|PH||14.758|120.948|8|83
Buena Park|US|CA|33.868|-117.998|-8|83
Xucheng|CN||20.33|110.166|8|83
Ihiala|NG||5.855|6.859|1|83
Harihar|IN||14.513|75.807|5.5|83
Chilla Soroda Bāngar|IN||28.596|77.302|5.5|83
Kapiri Mposhi|ZM||-13.971|28.67|2|83
Carpina|BR||-7.851|-35.255|-3|83
Fort Abbas|PK||29.193|72.855|5|83
Sirsilla|IN||18.389|78.81|5.5|83
Ceuta|ES||35.889|-5.32|1|83
Sinwŏn-ŭp|KP||38.235|125.762|9|83
Pori|FI||61.481|21.785|2|83
Owariasahi|JP||35.208|137.03|9|83
Margahayukencana|ID||-6.971|107.567|7|83
Wensu|CN||41.275|80.236|6|83
Al Khārjah|EG||25.451|30.547|2|83
Al-Khārijah|EG||25.25|30.55|2|83
Bulacan|PH||14.793|120.879|8|83
San José de Guanipa|VE||8.887|-64.165|-4|83
Picos|BR||-7.077|-41.467|-3|83
Amakusa|JP||32.459|130.193|9|83
Echizen|JP||35.886|136.171|9|83
Kimitsu|JP||35.35|139.87|9|83
Galesong|ID||-5.317|119.366|8|83
Bambari|CF||5.768|20.676|1|83
Mar del Tuyú|AR||-36.574|-56.694|-3|83
Hecun|CN||36.533|114.111|8|83
San Fernando|PH||16.616|120.317|8|83
Kamigyō-ku|JP||35.03|135.757|9|83
Mid-City|US|CA|34.041|-118.361|-8|83
Ḩawsh ‘Īsá|EG||30.913|30.29|2|83
Ningyang|CN||35.764|116.791|8|83
Bingerville|CI||5.356|-3.885|0|83
Lodwar|KE||3.12|35.596|3|83
Karauli|IN||26.498|77.028|5.5|83
Mānsa|IN||29.988|75.402|5.5|83
Uccle|BE||50.802|4.339|1|83
Prešov|SK||48.999|21.235|1|83
David|PA||8.427|-82.431|-5|83
Jinshi|CN||29.605|111.87|8|83
Weston-super-Mare|GB||51.346|-2.977|0|83
Palm Coast|US|FL|29.585|-81.208|-5|83
Yuanping|CN||38.715|112.757|8|83
Minden|DE||52.29|8.915|1|83
Charlesbourg|CA||46.899|-71.305|-5|83
Montego Bay|JM||18.471|-77.919|-5|83
Kraljevo|RS||43.726|20.689|1|83
Norderstedt|DE||53.702|9.993|1|83
Fayetteville|US|AR|36.063|-94.157|-6|83
Sioux City|US|IA|42.5|-96.4|-6|83
Yacuiba|BO||-22.016|-63.678|-4|83
Pontevedra|ES||42.431|-8.644|1|83
Muhanga|RW||-2.023|29.707|2|83
Shīrvān|IR||37.397|57.93|3.5|83
Marj Al Hamam|JO||31.903|35.846|3|83
Sobradinho II|BR||-15.634|-47.835|-3|83
Ochota|PL||52.221|20.985|1|83
Havířov|CZ||49.78|18.437|1|83
La Villa del Rosario|VE||10.326|-72.313|-4|83
Shikokuchūō|JP||33.975|133.549|9|83
Bayeux|BR||-7.125|-34.932|-3|83
Atlantis|ZA||-33.567|18.483|2|83
Aoxi|CN||27.426|115.836|8|83
Liping|CN||26.231|109.131|8|83
Pau|FR||43.311|-0.356|1|83
Rutshuru|CD||-1.187|29.447|2|83
Kelo|TD||9.309|15.807|1|83
An Hải|VN||16.067|108.233|7|83
Sidi Kacem|MA||34.221|-5.708|1|83
Algorta|ES||43.349|-3.009|1|83
Halifax|GB||53.717|-1.85|0|83
Torrevieja|ES||37.979|-0.682|1|83
Changqing|CN||36.557|116.727|8|83
Jacobina|BR||-11.181|-40.514|-3|83
Malapatan|PH||5.969|125.289|8|83
Lyon 07|FR||45.745|4.842|1|83
Dali Old Town|CN||25.689|100.159|8|83
Sinhyeon|KR||34.883|128.627|9|83
Xindian|CN||36.797|118.294|8|83
San Martín|AR||-33.083|-68.473|-3|83
Saint-Hubert|CA||45.5|-73.416|-5|83
Jangipur|IN||24.47|88.077|5.5|83
Ecunna|AO||-12.679|15.506|1|83
Muş|TR||38.732|41.485|3|83
Douar Hicher|TN||36.827|10.09|1|83
Anzhero-Sudzhensk|RU||56.076|86.024|7|83
Yima|CN||34.738|111.884|8|83
Sahand|IR||37.951|46.11|3.5|82
Lake Forest|US|CA|33.647|-117.689|-8|82
Pernik|BG||42.597|23.033|2|82
Qiaoguan|CN||36.564|118.884|8|82
Manono|CD||-7.299|27.399|2|82
Merced|US|CA|37.302|-120.483|-8|82
Minyat an Naşr|EG||31.126|31.643|2|82
Sant Boi de Llobregat|ES||41.344|2.037|1|82
Pozuelo de Alarcón|ES||40.433|-3.813|1|82
Bagamoyo|TZ||-6.442|38.904|3|82
Cukai|MY||4.25|103.417|8|82
Parit Sulung|MY||1.976|102.883|8|82
Nangong|CN||37.355|115.389|8|82
Mbalmayo|CM||3.517|11.5|1|82
Sabaneta|CO||6.152|-75.617|-5|82
Limão|BR||-23.493|-46.669|-3|82
Lüshun|CN||38.8|121.267|8|82
Troitsk|RU||54.092|61.568|5|82
Mādabā|JO||31.716|35.794|3|82
Maţāy|EG||28.419|30.779|2|82
Hengelo|NL||52.266|6.793|1|82
Reef Al Fujairah City|AE||25.145|56.248|4|82
Nizip|TR||37.01|37.794|3|82
Nakhon Sawan|TH||15.705|100.137|7|82
Três Rios|BR||-22.117|-43.209|-3|82
Colombes|FR||48.919|2.254|1|82
Lākshām|BD||23.24|91.121|6|82
Longview|US|TX|32.501|-94.74|-6|82
Les Corts|ES||41.387|2.13|1|82
Gobindgarh|IN||30.671|76.302|5.5|82
Dondo|MZ||-19.609|34.743|2|82
Maple Ridge|CA||49.219|-122.602|-8|82
Macaíba|BR||-5.858|-35.354|-3|82
Caldas|CO||6.091|-75.636|-5|82
Ōmihachiman|JP||35.129|136.098|9|82
Budapest VIII. kerület|HU||47.489|19.07|1|82
Atambua|ID||-9.106|124.892|8|82
Anguo|CN||34.831|116.819|8|82
Quixeramobim|BR||-5.199|-39.293|-3|82
Fatsa|TR||41.029|37.5|3|82
Azov|RU||47.107|39.415|3|82
Pagbilao|PH||13.967|121.698|8|82
Bryan|US|TX|30.674|-96.37|-6|82
Ipoti|NG||7.874|5.077|1|82
Tanashichō|JP||35.729|139.538|9|82
Shiwan|CN||23.001|113.077|8|82
Arcoverde|BR||-8.419|-37.054|-3|82
Edmonton|GB||51.626|-0.058|0|82
Westland|US|MI|42.324|-83.4|-5|82
Ishwardi|BD||24.129|89.066|6|82
Tamworth|GB||52.634|-1.696|0|82
Limay|PH||14.562|120.598|8|82
Bolgatanga|GH||10.786|-0.851|0|82
Donghe|CN||32.233|106.301|8|82
Gosport|GB||50.795|-1.129|0|82
La Dorada|CO||5.448|-74.663|-5|82
Le Tampon|RE||-21.277|55.518|4|82
Ratodero|PK||27.802|68.289|5|82
Saunda|IN||23.665|85.327|5.5|82
Akiruno|JP||35.729|139.232|9|82
Breña|PE||-12.056|-77.053|-5|82
Moema|BR||-23.595|-46.664|-3|82
Presidencia Roque Sáenz Peña|AR||-26.791|-60.441|-3|82
Maraimalainagar|IN||12.798|80.025|5.5|82
Huaiyang|CN||37.761|114.517|8|82
Coslada|ES||40.424|-3.561|1|82
Ashoknagar|IN||24.576|77.731|5.5|82
Qal‘at Bīshah|SA||20.001|42.605|3|82
Sesto San Giovanni|IT||45.533|9.226|1|82
Gwangju|KR||37.41|127.257|9|82
Agboville|CI||5.928|-4.213|0|82
Villingen-Schwenningen|DE||48.062|8.494|1|82
Tamanghasset|DZ||22.785|5.523|1|82
Kaspiysk|RU||42.882|47.639|3|82
Lucca|IT||43.844|10.504|1|82
Babamba|CD||0.183|27.483|2|82
Phulwari Sharif|IN||25.578|85.072|5.5|82
Tangping|CN||22.032|111.935|8|82
Ar Rass|SA||25.869|43.497|3|82
Mhow|IN||22.559|75.765|5.5|82
Warwick|US|RI|41.7|-71.416|-5|82
Bartın|TR||41.636|32.337|3|82
Luzern|CH||47.05|8.306|1|82
Barkā’|OM||23.679|57.886|4|82
Concórdia|BR||-27.234|-52.028|-3|82
Al Khānkah|EG||30.21|31.368|2|82
Kasongo|CD||-4.427|26.667|2|82
Lakewood|US|CA|33.854|-118.134|-8|82
Guider|CM||9.933|13.947|1|82
Salmās|IR||38.197|44.765|3.5|82
Yirga ‘Alem|ET||6.75|38.417|3|82
An Khê|VN||13.95|108.65|7|82
Naqadeh|IR||36.955|45.388|3.5|82
São Sebastião|BR||-23.76|-45.41|-3|82
Timóteo|BR||-19.581|-42.65|-3|82
Scunthorpe|GB||53.579|-0.654|0|82
Tiznit|MA||29.697|-9.732|1|82
Muntilan|ID||-7.581|110.293|7|82
Paysandú|UY||-32.317|-58.081|-3|82
Uman|UA||48.75|30.219|2|82
Pacatuba|BR||-3.984|-38.62|-3|82
Yan Nawa|TH||13.696|100.542|7|82
Tianguá|BR||-3.732|-40.992|-3|82
Remedios de Escalada de San Martín|AR||-34.726|-58.397|-3|81
Beauport|CA||46.859|-71.192|-5|81
Yudong|CN||29.385|106.519|8|81
Malout|IN||30.211|74.482|5.5|81
Kadi|IN||23.299|72.334|5.5|81
Bulungu|CD||-4.544|18.604|1|81
Chapadinha|BR||-3.742|-43.36|-3|81
Balqash|KZ||46.845|74.982|5|81
Guaynabo|PR||18.357|-66.111|-4|81
Farmington Hills|US|MI|42.485|-83.377|-5|81
Sarishābāri|BD||24.751|89.831|6|81
Fatehjang|PK||33.565|72.643|5|81
San Tan Valley|US|AZ|33.191|-111.528|-7|81
Mount Pleasant|US|SC|32.794|-79.863|-5|81
Athi River|KE||-1.456|36.978|3|81
Lambayong|PH||6.519|125.044|8|81
Konstanz|DE||47.66|9.176|1|81
Tatebayashi|JP||36.25|139.533|9|81
Mweka|CD||-4.852|21.559|2|81
Konin|PL||52.223|18.251|1|81
Nangen|KR||35.41|127.386|9|81
Changning|CN||28.578|104.921|8|81
Vijalpor|IN||20.922|72.909|5.5|81
Pozzuoli|IT||40.844|14.095|1|81
Reşiţa|RO||45.301|21.889|2|81
Žilina|SK||49.223|18.739|1|81
Palakollu|IN||16.517|81.73|5.5|81
Kabalo|CD||-6.053|26.914|2|81
Baudhuinville|CD||-7.084|29.737|2|81
Sokcho|KR||38.207|128.592|9|81
Xiugu|CN||27.911|116.776|8|81
Himatnagar|IN||23.599|72.966|5.5|81
Lalupon|NG||7.468|4.066|1|81
Pilar|AR||-34.459|-58.914|-3|81
Al Ḩurshah|LY||32.765|12.674|2|81
Worms|DE||49.633|8.359|1|81
Cranston|US|RI|41.78|-71.437|-5|81
Ozersk|RU||55.756|60.703|5|81
Tallaght|IE||53.286|-6.373|0|81
Rockhampton|AU||-23.38|150.506|10|81
Moabit|DE||52.526|13.339|1|81
San Timoteo|VE||9.79|-71.071|-4|81
Yessentuki|RU||44.048|42.856|3|81
São Miguel|BR||-23.494|-46.432|-3|81
Vitry-sur-Seine|FR||48.787|2.403|1|81
Largo|US|FL|27.91|-82.788|-5|81
Naesŏ|KR||35.25|128.52|9|81
Santa Cecilia|BR||-23.532|-46.653|-3|81
Diyarb Najm|EG||30.754|31.44|2|81
Dholka|IN||22.727|72.441|5.5|81
Feicheng|CN||35.261|117.968|8|81
Mooca|BR||-23.561|-46.596|-3|81
Aveiro|PT||40.646|-8.646|0|81
Ravenna|IT||44.413|12.201|1|81
Shanting|CN||35.075|117.458|8|81
Rouissat|DZ||31.924|5.35|1|81
Madido|ZM||-15.355|28.374|2|81
Klin|RU||56.332|36.729|3|81
Getxo|ES||43.357|-3.011|1|81
Buta|CD||2.786|24.73|2|81
Kotkapura|IN||30.582|74.833|5.5|81
East Hastings|CA||49.272|-123.062|-8|81
Homestead|US|FL|25.469|-80.478|-5|81
Junlian|CN||28.171|104.512|8|81
Lecce|IT||40.355|18.172|1|81
South Suffolk|US|VA|36.717|-76.59|-5|81
Avondale|US|AZ|33.436|-112.35|-7|81
Atakpamé|TG||7.533|1.133|0|81
Berestovskyi|UA||48.044|37.877|2|81
Curvelo|BR||-18.756|-44.431|-3|81
Lai Vung|VN||10.257|105.593|7|81
Mijas|ES||36.596|-4.637|1|81
Güigüe|VE||10.083|-67.778|-4|81
Bargarh|IN||21.333|83.619|5.5|81
Nianzhuang|CN||34.297|117.772|8|81
Aulnay-sous-Bois|FR||48.938|2.494|1|81
Kharghar|IN||19.05|73.07|5.5|81
Tepeji del Río de Ocampo|MX||19.905|-99.344|-6|81
Kōtari|JP||34.921|135.705|9|81
Chatham|GB||51.379|0.528|0|81
Varese|IT||45.821|8.825|1|81
Tustin|US|CA|33.746|-117.826|-8|81
Santa Catarina Pinula|GT||14.57|-90.499|-6|81
Bustos|PH||14.958|120.918|8|81
Samā’il|OM||23.298|57.953|4|81
Casa Verde|BR||-23.501|-46.657|-3|81
Khemis Miliana|DZ||36.261|2.22|1|81
Ambalantota|LK||6.12|81.021|5.5|81
Bakhmut|UA||48.594|37.999|2|80
Bani Yas City|AE||24.31|54.629|4|80
Água Rasa|BR||-20.433|-45.167|-3|80
Yingjiang|CN||24.71|97.937|8|80
Elbistan|TR||38.206|37.198|3|80
Kondoa|TZ||-4.9|35.783|3|80
Serrinha|BR||-11.664|-39.008|-3|80
Mountain View|US|CA|37.386|-122.084|-8|80
Napa|US|CA|38.297|-122.286|-8|80
Kairāna|IN||29.395|77.205|5.5|80
Brajarajnagar|IN||21.817|83.917|5.5|80
Zhuanghe|CN||39.701|122.991|8|80
Hannō|JP||35.852|139.318|9|80
Bonāb|IR||37.34|46.056|3.5|80
Loushanguan|CN||28.137|106.822|8|80
Somerville|US|MA|42.388|-71.1|-5|80
Kāmāreddi|IN||18.32|78.342|5.5|80
Baoying|CN||33.229|119.309|8|80
Giugliano in Campania|IT||40.928|14.202|1|80
Kedungwaru|ID||-8.067|111.917|7|80
Kendall|US|FL|25.679|-80.317|-5|80
Lawrence|US|MA|42.707|-71.163|-5|80
Dashiqiao|CN||40.637|122.503|8|80
Budapest XV. kerület|HU||47.563|19.117|1|80
Panshi|CN||42.937|126.057|8|80
Palwancha|IN||17.582|80.677|5.5|80
Neumünster|DE||54.074|9.985|1|80
Serpong|ID||-6.317|106.664|7|80
Meru|KE||0.046|37.656|3|80
João Monlevade|BR||-19.81|-43.174|-3|80
Piotrków Trybunalski|PL||51.405|19.703|1|80
Purmerend|NL||52.505|4.96|1|80
Vinhedo|BR||-23.03|-46.975|-3|80
Qŭnghirot|UZ||43.043|58.839|5|80
Alahabad|PK||30.877|74.055|5|80
Nyeri|KE||-0.42|36.948|3|80
Cachoeira do Sul|BR||-30.039|-52.894|-3|80
Xichang|CN||21.633|108.95|8|80
Gamagōri|JP||34.833|137.233|9|80
Manmād|IN||20.253|74.438|5.5|80
Srikalahasti|IN||13.755|79.701|5.5|80
Huanglou|CN||36.647|118.606|8|80
Dushan|CN||25.833|107.533|8|80
Kanyama|CD||-7.517|24.174|2|80
Vorkuta|RU||67.509|64.067|3|80
Sangmélima|CM||2.933|11.983|1|80
El Cafetal|VE||10.465|-66.83|-4|80
Rikaze|CN||29.25|88.883|8|80
Sha Tin Wai|HK||22.378|114.198|8|80
Hajiawa|IQ||36.236|44.795|3|80
Khewra|PK||32.649|73.011|5|80
Fili|RU||55.745|37.488|3|80
Cung Kiệm|VN||21.187|106.161|7|80
Ughelli|NG||5.49|6.004|1|80
Dorsten|DE||51.662|6.965|1|80
Stockton-on-Tees|GB||54.568|-1.319|0|80
Tan-Tan|MA||28.438|-11.103|1|80
Parma|US|OH|41.405|-81.723|-5|80
Miabi|CD||-6.221|23.393|2|80
Drobeta-Turnu Severin|RO||44.627|22.653|2|80
New Rochelle|US|NY|40.911|-73.782|-5|80
San José Pinula|GT||14.546|-90.413|-6|80
Paco|PH||14.588|120.993|8|80
Kottagūdem|IN||17.551|80.618|5.5|80
Lynchburg|US|VA|37.414|-79.142|-5|80
Lelystad|NL||52.508|5.475|1|80
Medford|US|OR|42.327|-122.876|-8|80
Zrenjanin|RS||45.384|20.382|1|80
Deerfield Beach|US|FL|26.318|-80.1|-5|80
Songlou|CN||34.572|116.602|8|80
Pongch’ŏn-ŭp|KP||38.124|126.205|9|80
Bella Vista|AR||-34.565|-58.69|-3|80
San Francisco|PH||8.536|125.95|8|80
Lerdo|MX||25.536|-103.525|-6|80
Taixing|CN||32.167|120.014|8|80
Genteng|ID||-8.367|114.15|7|80
Kidapawan|PH||7.008|125.089|8|80
Bolenge|CD||0.0|18.217|1|80
Amstelveen|NL||52.301|4.864|1|80
Sathorn|TH||13.75|100.517|7|80
Bende|NG||5.559|7.634|1|80
Sylmar|US|CA|34.308|-118.449|-8|80
Kropotkin|RU||45.437|40.57|3|80
Itumbiara|BR||-18.419|-49.215|-3|80
Calarcá|CO||4.529|-75.641|-5|80
Oke Mesi|NG||7.817|4.917|1|80
Kimpese|CD||-5.561|14.432|1|80
Khrustalnyi|UA||48.142|38.924|2|80
Kafanchan|NG||9.581|8.293|1|80
Edfu|EG||24.979|32.877|2|80
Pleasanton|US|CA|37.662|-121.875|-8|80
Saint-Léonard|CA||45.588|-73.595|-5|79
Tangjiazhuang|CN||39.743|118.451|8|79
São Roque|BR||-23.529|-47.135|-3|79
Shadrinsk|RU||56.086|63.638|5|79
Willowdale|CA||43.767|-79.399|-5|79
Talagang|PK||32.928|72.416|5|79
Huehuetenango|GT||15.321|-91.47|-6|79
Dosso|NE||13.049|3.194|1|79
Bang Sue subdistrict|TH||13.806|100.531|7|79
Lüdenscheid|DE||51.22|7.627|1|79
Zarzis|TN||33.504|11.112|1|79
Phuket|TH||7.891|98.398|7|79
Kahna Nau|PK||31.367|74.369|5|79
Polotsk|BY||55.488|28.786|3|79
Tefé|BR||-3.368|-64.721|-4|79
Sant Cugat del Vallès|ES||41.471|2.086|1|79
Nawābganj|IN||26.931|81.198|5.5|79
Gedangan|ID||-7.391|112.727|7|79
Cyberjaya|MY||2.923|101.657|8|79
Yanta|CN||36.241|115.667|8|79
Belmont Cragin|US|IL|41.932|-87.769|-6|79
Bwizibwera|UG||-0.592|30.629|3|79
Brooklyn Park|US|MN|45.094|-93.356|-6|79
Gueckedou|GN||8.567|-10.134|0|79
Gokak|IN||16.169|74.824|5.5|79
Ceará-Mirim|BR||-5.634|-35.426|-3|79
Mamou|GN||10.375|-12.091|0|79
Zhuangyuan|CN||37.306|120.827|8|79
Tīkamgarh|IN||24.743|78.831|5.5|79
Ikom|NG||5.967|8.706|1|79
Arakkonam|IN||13.084|79.671|5.5|79
Wuyang|CN||31.992|116.247|8|79
Kashihara|JP||34.583|135.617|9|79
Xiongzhou|CN||25.117|114.3|8|79
Chaigou|CN||36.249|119.624|8|79
Būmahen|IR||35.73|51.869|3.5|79
Matão|BR||-21.603|-48.366|-3|79
Ponorogo|ID||-7.869|111.462|7|79
Arāria|IN||26.149|87.513|5.5|79
Agulu|NG||6.1|7.061|1|79
Netrakona|BD||24.884|90.729|6|79
Goodyear|US|AZ|33.435|-112.358|-7|79
Kaambooni|SO||-1.638|41.587|3|79
Alfenas|BR||-21.429|-45.947|-3|79
Catanzaro|IT||38.882|16.601|1|79
Prince George|CA||53.917|-122.753|-8|79
Mossel Bay|ZA||-34.183|22.146|2|79
Nakatsugawa|JP||35.483|137.5|9|79
New Westminster|CA||49.207|-122.911|-8|79
Kennewick|US|WA|46.211|-119.137|-8|79
Marburg an der Lahn|DE||50.809|8.771|1|79
Bistriţa|RO||47.133|24.5|2|79
Marseille 08|FR||43.271|5.382|1|79
Cẩm Lệ|VN||16.018|108.204|7|79
Xinzhou|CN||30.867|114.8|8|79
Shitanjing|CN||39.234|106.344|8|79
Coffs Harbour|AU||-30.296|153.114|10|79
Chiang Rai|TH||19.909|99.832|7|79
Deurne|BE||51.221|4.466|1|79
Sagaing|MM||21.879|95.98|6.5|79
Koch Bihār|IN||26.325|89.445|5.5|79
Mooka|JP||36.433|140.017|9|79
Tumen|CN||42.966|129.842|8|79
Natori-shi|JP||38.167|140.883|9|79
Avilés|ES||43.555|-5.925|1|79
Três Lagoas|BR||-20.788|-51.703|-4|79
Armant|EG||25.62|32.543|2|79
Kharakvasla|IN||18.44|73.775|5.5|79
Gualeguaychú|AR||-33.008|-58.518|-3|79
Thanhlyin|MM||16.782|96.247|6.5|79
Isiolo|KE||0.355|37.582|3|79
Vyborg|RU||60.708|28.753|3|79
Alameda|US|CA|37.771|-122.261|-8|79
Palencia|ES||42.01|-4.524|1|79
Curepipe|MU||-20.316|57.526|4|79
Danané|CI||7.26|-8.155|0|79
Arona|ES||28.1|-16.681|0|79
Waliso|ET||8.534|37.965|3|79
Tupi|PH||6.334|124.953|8|79
São João del Rei|BR||-21.136|-44.262|-3|79
Qinggang|CN||29.468|106.236|8|79
Hengbei|CN||23.88|115.725|8|79
Honjō|JP||36.238|139.19|9|79
Bhadohi|IN||25.395|82.57|5.5|79
Torrent|ES||39.437|-0.465|1|79
Circoiscrizione I|IT||45.066|7.687|1|79
Lins|BR||-21.679|-49.742|-3|79
Carlisle|GB||54.895|-2.938|0|78
Town 'n' Country|US|FL|28.011|-82.577|-5|78
Bellflower|US|CA|33.882|-118.117|-8|78
Kőbánya|HU||47.484|19.139|1|78
Yishan|CN||36.221|118.697|8|78
Kātoya|IN||23.646|88.133|5.5|78
Youhao|CN||47.853|128.836|8|78
Joensuu|FI||62.601|29.763|2|78
Medininagar|IN||24.04|84.066|5.5|78
Wāshīm|IN||20.111|77.133|5.5|78
Reutov|RU||55.763|37.863|3|78
Bagbera|IN||22.759|86.19|5.5|78
Savarkundla|IN||21.337|71.303|5.5|78
Bandar-e Emam Khomeyni|IR||30.437|49.103|3.5|78
Toyooka|JP||35.54|134.82|9|78
Putatan|MY||5.926|116.061|8|78
Chino Hills|US|CA|33.994|-117.759|-8|78
Bang Kruai|TH||13.805|100.473|7|78
Denov|UZ||38.267|67.899|5|78
Bloomington|US|IL|40.484|-88.994|-6|78
Basoda|IN||23.852|77.937|5.5|78
Santa Cruz del Quiché|GT||15.03|-91.149|-6|78
Daura|NG||11.554|11.406|1|78
Al Ḩayy|IQ||32.174|46.043|3|78
Bamban|PH||15.274|120.567|8|78
Pingyi|CN||35.501|117.631|8|78
Southall|GB||51.509|-0.371|0|78
Budapest XVII. kerület|HU||47.48|19.254|1|78
Mogi Mirim|BR||-22.432|-46.958|-3|78
Wulong|CN||29.324|107.761|8|78
Valvedditturai|LK||9.817|80.167|5.5|78
Rheinhausen|DE||51.401|6.712|1|78
Linping|CN||30.422|120.297|8|78
Huai Khwang|TH||13.777|100.579|7|78
Sirs al Layyānah|EG||30.443|30.97|2|78
Ilioúpoli|GR||37.931|23.768|2|78
San Juan|PE||-3.776|-73.281|-5|78
Zahlé|LB||33.847|35.902|2|78
Daet|PH||14.112|122.955|8|78
Daugavpils|LV||55.883|26.533|2|78
Blue Mountains|AU||-33.713|150.331|10|78
Rugby|GB||52.371|-1.264|0|78
Kashiba|JP||34.535|135.709|9|78
Alafaya|US|FL|28.564|-81.211|-5|78
Wa|GH||10.061|-2.502|0|78
Vanadzor|AM||40.807|44.497|4|78
Kouvola|FI||60.867|26.7|2|78
Donggongon|MY||5.907|116.101|8|78
Szombathely|HU||47.231|16.622|1|78
Xixiang|CN||22.593|113.889|8|78
Matala|AO||-14.733|15.035|1|78
Colón|PA||9.36|-79.9|-5|78
Alekseyevka|RU||55.63|37.8|3|78
Kuacjok|SS||8.303|27.98|2|78
Tanuku|IN||16.754|81.681|5.5|78
Gurdaspur|IN||32.039|75.403|5.5|78
Castrop-Rauxel|DE||51.557|7.312|1|78
Marsala|IT||37.799|12.437|1|78
Kizugawa|JP||34.737|135.84|9|78
Pakse|LA||15.12|105.799|7|78
Tome|JP||38.709|141.156|9|78
Springdale|US|AR|36.187|-94.129|-6|78
Luleå|SE||65.584|22.155|1|78
Edattala|IN||10.056|76.385|5.5|78
Shap Pat Heung|HK||22.425|114.036|8|78
Marseille 15|FR||43.372|5.354|1|78
Jardim Botânico|BR||-15.865|-47.815|-3|78
Huankou|CN||34.87|116.67|8|78
Ciranjang-hilir|ID||-6.82|107.257|7|78
Linkou|CN||45.276|130.273|8|78
Nchelenge|ZM||-9.345|28.734|2|78
Racine|US|WI|42.726|-87.783|-6|78
Ipiales|CO||0.825|-77.64|-5|78
Roosendaal|NL||51.531|4.465|1|78
Hakkâri|TR||37.574|43.741|3|78
Ukunda|KE||-4.293|39.564|3|78
Bauang|PH||16.531|120.333|8|78
Nikkō|JP||36.75|139.617|9|78
Hasselt|BE||50.931|5.338|1|78
Keningau|MY||5.338|116.16|8|78
Gateshead|GB||54.962|-1.602|0|78
Huangmei|CN||30.192|116.025|8|78
Campo Limpo Paulista|BR||-23.206|-46.784|-3|78
Numan|NG||9.464|12.031|1|78
Hammond|US|IN|41.583|-87.5|-6|78
Feicheng|CN||36.249|116.766|8|78
Ītāy al Bārūd|EG||30.887|30.667|2|78
Milpitas|US|CA|37.428|-121.907|-8|78
Ouarzazate|MA||30.919|-6.893|1|78
Inowrocław|PL||52.799|18.264|1|78
Ünye|TR||41.14|37.289|3|78
Bodhan|IN||18.662|77.886|5.5|78
Songling|CN||31.193|120.718|8|78
Bogenhausen|DE||48.152|11.616|1|78
Jishui|CN||33.733|115.4|8|78
Aalst|BE||50.936|4.035|1|78
Lubin|PL||51.401|16.201|1|78
Mechelen|BE||51.026|4.478|1|78
Lisburn|GB||54.523|-6.035|0|78
Welk’īt’ē|ET||8.283|37.783|3|78
Bagong Barrio|PH||14.666|120.993|8|77
Kambar|PK||27.588|68.001|5|77
Barracas|AR||-34.65|-58.383|-3|77
Nazareth|IL||32.701|35.297|2|77
Mazatenango|GT||14.534|-91.503|-6|77
Khomeyn|IR||33.639|50.08|3.5|77
Shulan|CN||44.411|126.948|8|77
Balrāmpur|IN||27.429|82.185|5.5|77
Tsubame|JP||37.664|138.925|9|77
Mandela|GH||5.552|-0.339|0|77
Suva|FJ||-18.137|178.425|12|77
Jelenia Góra|PL||50.9|15.729|1|77
Matehuala|MX||23.648|-100.643|-6|77
Gebiley|SO||9.7|43.624|3|77
Quatre Bornes|MU||-20.264|57.479|4|77
Fukuchiyama|JP||35.3|135.117|9|77
Mungyeong|KR||36.595|128.199|9|77
Bāramūla|IN||34.209|74.343|5.5|77
Paisley|GB||55.832|-4.433|0|77
Keur Médoune|SN||14.758|-15.904|0|77
Agua Prieta|MX||31.322|-109.543|-7|77
Pesaro|IT||43.909|12.916|1|77
Kanasín|MX||20.935|-89.558|-6|77
Cozumel|MX||20.5|-86.943|-5|77
Baicheng|CN||36.327|119.779|8|77
Lod|IL||31.947|34.89|2|77
Wawer|PL||52.197|21.178|1|77
Aş Şuwayrah|IQ||32.926|44.776|3|77
Akihabara|JP||35.698|139.773|9|77
Siedlce|PL||52.168|22.29|1|77
Damiao|CN||34.264|117.364|8|77
Jiexiu|CN||37.024|111.912|8|77
South Surrey|CA||49.05|-122.792|-8|77
Santa Cruz de Barahona|DO||18.209|-71.101|-4|77
Gary|US|IN|41.593|-87.346|-6|77
Shūsh|IR||32.194|48.244|3.5|77
Putney|GB||51.461|-0.218|0|77
Karwar|IN||14.814|74.13|5.5|77
Ovalle|CL||-30.601|-71.199|-4|77
Kunitachi|JP||35.683|139.438|9|77
Scranton|US|PA|41.409|-75.665|-5|77
Şurmān|LY||32.757|12.572|2|77
Mafikeng|ZA||-25.865|25.644|2|77
Coyah|GN||9.706|-13.385|0|77
Pok Fu Lam|HK||22.269|114.129|8|77
Voskresensk|RU||55.313|38.691|3|77
Canaã dos Carajás|BR||-6.524|-49.852|-3|77
Keratsíni|GR||37.962|23.62|2|77
Baldwin Park|US|CA|34.085|-117.961|-8|77
Dhuliān|IN||24.681|87.954|5.5|77
Yên Hòa|VN||21.022|105.791|7|77
Hunchun|CN||42.867|130.357|8|77
Nabari|JP||34.617|136.083|9|77
Kagoro|NG||9.608|8.39|1|77
Auburn|US|WA|47.307|-122.228|-8|77
Rabkavi-Banhatti|IN||16.47|75.12|5.5|77
Yalta|UA||44.502|34.166|3|77
Dubai Festival City|AE||25.222|55.357|4|77
Les Rivières|CA||46.818|-71.272|-5|77
Hassi Bahbah|DZ||35.071|3.03|1|77
Zahir Pir|PK||28.813|70.523|5|77
Mawāna|IN||29.103|77.922|5.5|77
Tsurusaki|JP||33.245|131.692|9|77
Santa Rosa|BR||-27.871|-54.481|-3|77
Józsefváros|HU||47.489|19.073|1|77
Khlong Chan|TH||13.781|100.645|7|77
Sarqant|KZ||45.413|79.917|5|77
Santo Ângelo|BR||-28.299|-54.263|-3|77
Shirpur|IN||21.348|74.88|5.5|77
Kiserian|KE||-1.427|36.687|3|77
Marseille 09|FR||43.254|5.406|1|77
Puerto Padre|CU||21.196|-76.604|-5|77
Budge Budge|IN||22.483|88.182|5.5|77
Arraiján|PA||8.94|-79.64|-5|77
La Rochelle|FR||46.163|-1.152|1|77
Kundla|IN||21.342|71.306|5.5|77
Fishers|US|IN|39.956|-86.014|-5|77
Shrewsbury|GB||52.71|-2.752|0|77
Saint Joseph|US|MO|39.769|-94.847|-6|77
Al Maţār al ‘Atīq|QA||25.251|51.556|3|77
Biguaçu|BR||-27.494|-48.656|-3|77
Sandu|CN||19.789|109.215|8|77
Mmabatho|ZA||-25.85|25.633|2|77
Visnagar|IN||23.699|72.552|5.5|77
Liangxiang|CN||39.736|116.133|8|77
Champigny-sur-Marne|FR||48.816|2.494|1|77
Melong|CM||5.122|9.961|1|77
Brookes Point|PH||8.772|117.837|8|77
Kannauj|IN||27.055|79.919|5.5|77
Zhaodun|CN||34.303|117.857|8|77
Luxembourg|LU||49.61|6.133|1|77
Yenakiyeve|UA||48.239|38.204|2|77
La Louvière|BE||50.487|4.188|1|77
Pančevo|RS||44.872|20.642|1|77
Fenghua|CN||29.656|121.406|8|77
Khajoori Khas|IN||28.71|77.259|5.5|77
Rueil-Malmaison|FR||48.877|2.19|1|77
Neelankarai|IN||12.95|80.259|5.5|77
Nagīna|IN||29.444|78.436|5.5|77
Caledon|CA||43.865|-79.993|-5|77
Juhaynah|EG||26.674|31.497|2|77
Biruaca|VE||7.845|-67.517|-4|77
Pharr|US|TX|26.195|-98.184|-6|77
Fuorigrotta|IT||40.833|14.2|1|77
Fylde|GB||53.833|-2.917|0|76
Badagara|IN||11.598|75.581|5.5|76
Fazilka|IN||30.402|74.028|5.5|76
Rheine|DE||52.285|7.441|1|76
Hujra Shah Muqim|PK||30.742|73.823|5|76
Bawku|GH||11.059|-0.242|0|76
Bunbury|AU||-33.327|115.641|8|76
Shiki|JP||35.833|139.583|9|76
Upland|US|CA|34.098|-117.648|-8|76
Crewe|GB||53.098|-2.442|0|76
Viçosa|BR||-20.754|-42.882|-3|76
Oss|NL||51.765|5.518|1|76
Yaxing|CN||19.448|109.263|8|76
Yuktae-dong|KP||40.025|128.16|9|76
Dangkao|KH||11.509|104.891|7|76
Ciudad Satelite|PE||-16.431|-71.529|-5|76
Fünfhaus|AT||48.196|16.318|1|76
Antibes|FR||43.581|7.125|1|76
Crateús|BR||-5.178|-40.669|-3|76
Yangliuqing|CN||39.138|117.0|8|76
Stoney Creek|CA||43.217|-79.766|-5|76
Folsom|US|CA|38.678|-121.176|-8|76
Modiin Ilit|IL||31.932|35.044|2|76
Bebedouro|BR||-20.949|-48.479|-3|76
Basoko|CD||1.239|23.616|2|76
Odendaalsrus|ZA||-27.874|26.691|2|76
Thawi Watthana|TH||13.783|100.378|7|76
Electronic City Phase I|IN||12.855|77.663|5.5|76
Aira|JP||31.774|130.592|9|76
Qiuji|CN||33.8|118.0|8|76
Budapest XXI. kerület|HU||47.422|19.066|1|76
Baytown|US|TX|29.735|-94.977|-6|76
Furukawa|JP||38.572|140.956|9|76
Latina|IT||41.466|12.904|1|76
Zhlobin|BY||52.893|30.024|3|76
Mineralnye Vody|RU||44.21|43.135|3|76
Babahoyo|EC||-1.805|-79.525|-5|76
Midyat|TR||37.419|41.339|3|76
Lae|PG||-6.723|146.996|10|76
Matara|LK||5.949|80.535|5.5|76
Manresa|ES||41.728|1.824|1|76
Nahāvand|IR||34.191|48.374|3.5|76
Ramla|IL||31.926|34.864|2|76
Tuban|ID||-6.898|112.065|7|76
Thanh Liệt|VN||20.967|105.817|7|76
Sakon Nakhon|TH||17.161|104.147|7|76
Ratnagiri|IN||16.992|73.31|5.5|76
Mbabane|SZ||-26.317|31.133|2|76
Kiyose|JP||35.78|139.53|9|76
Keshod|IN||21.303|70.249|5.5|76
Qingquan|CN||30.451|115.256|8|76
Viersen|DE||51.254|6.394|1|76
Esteio|BR||-29.861|-51.179|-3|76
San Ramon|US|CA|37.78|-121.978|-8|76
Adzopé|CI||6.107|-3.862|0|76
Camden|US|NJ|39.926|-75.12|-5|76
Bracknell|GB||51.414|-0.751|0|76
Shibukawa|JP||36.483|139.0|9|76
Oleksandriya|UA||48.675|33.118|2|76
Konnagar|IN||22.705|88.344|5.5|76
Shirbīn|EG||31.197|31.524|2|76
Yurihonjō|JP||39.389|140.058|9|76
Ash Shuhadā’|EG||30.597|30.899|2|76
Lake Charles|US|LA|30.213|-93.204|-6|76
Chintamani|IN||13.401|78.052|5.5|76
Kalamazoo|US|MI|42.292|-85.587|-5|76
Shouxian|CN||34.846|116.459|8|76
Paharpur|PK||32.105|70.971|5|76
Brick|US|NJ|40.059|-74.137|-5|76
Nagornyy|RU||55.65|37.617|3|76
Kebomas|ID||-7.167|112.633|7|76
Cinisello Balsamo|IT||45.558|9.215|1|76
Itapema|BR||-27.09|-48.611|-3|76
Arlington Heights|US|IL|42.088|-87.981|-6|76
San Sebastián de los Reyes|ES||40.556|-3.627|1|76
Plymouth|US|MN|45.011|-93.456|-6|76
Maymana|AF||35.921|64.784|4.5|76
Delmenhorst|DE||53.051|8.631|1|76
Lintong|CN||34.378|109.209|8|76
La Libertad|EC||-2.233|-80.91|-5|76
South Ozone Park|US|NY|40.67|-73.819|-5|76
Doral|US|FL|25.82|-80.355|-5|76
Ciudad Choluteca|HN||13.306|-87.179|-6|76
Pammal|IN||12.975|80.135|5.5|76
Karangsembung|ID||-6.849|108.642|7|76
Buchanan|LR||5.877|-10.05|0|76
Mashtūl as Sūq|EG||30.361|31.378|2|76
Sindhnūr|IN||15.77|76.756|5.5|76
Sankt Gallen|CH||47.424|9.375|1|76
Kamensk-Shakhtinsky|RU||48.318|40.259|3|76
Belovo|RU||54.421|86.299|7|76
Takefu|JP||35.904|136.167|9|76
Tarub|ID||-6.933|109.167|7|76
Waterford|US|MI|42.693|-83.412|-5|76
Madhubani|IN||26.354|86.072|5.5|76
Kageleke|CN||37.301|79.601|6|76
Kotido|UG||2.981|34.133|3|76
Turbat|PK||26.001|63.048|5|76
Bodināyakkanūr|IN||10.012|77.35|5.5|76
Kanjia|CN||36.372|119.582|8|76
Yinzhu|CN||35.879|119.975|8|76
Khadki|IN||18.564|73.852|5.5|76
Battersea|GB||51.475|-0.155|0|76
Sapiranga|BR||-29.638|-51.007|-3|76
Chekhov|RU||55.146|37.462|3|76
Bihać|BA||44.817|15.871|1|76
Souk El Arbaa|MA||34.685|-6.003|1|76
Battaramulla South|LK||6.896|79.918|5.5|76
Warabi|JP||35.822|139.685|9|76
Ibiúna|BR||-23.656|-47.222|-3|76
Kita|ML||13.039|-9.488|0|76
Gare|FR||48.833|2.375|1|76
Dhrāngadhra|IN||22.992|71.468|5.5|76
Kryukiv|UA||49.029|33.438|2|76
Al Karama|AE||25.24|55.301|4|76
Tezpur|IN||26.633|92.8|5.5|76
Osijek|HR||45.551|18.694|1|76
Lapa|BR||-23.524|-46.707|-3|76
Piła|PL||53.151|16.738|1|76
Nevşehir|TR||38.625|34.712|3|76
Evanston|US|IL|42.041|-87.69|-6|76
Kanaker-Zeytun|AM||40.22|44.538|4|76
Gladbeck|DE||51.571|6.986|1|75
Três Corações|BR||-21.697|-45.253|-3|75
Ode|NG||7.79|5.712|1|75
Miki|JP||34.8|134.983|9|75
Manteca|US|CA|37.797|-121.216|-8|75
Schiedam|NL||51.919|4.389|1|75
Ra'anana|IL||32.184|34.874|2|75
Döbling|AT||48.25|16.333|1|75
Saint-Maur-des-Fossés|FR||48.794|2.493|1|75
Srivilliputhur|IN||9.513|77.634|5.5|75
Anhanguera|BR||-23.431|-46.793|-3|75
Bariq|SA||18.93|41.93|3|75
Ulu Tiram|MY||1.6|103.817|8|75
Chaoyang|CN||42.662|126.026|8|75
Dawbon|MM||16.516|95.603|6.5|75
Benipur|IN||26.055|86.146|5.5|75
Ekpé|BJ||6.392|2.537|1|75
Kai|JP||35.685|138.51|9|75
East Kilbride|GB||55.764|-4.177|0|75
Wyoming|US|MI|42.913|-85.705|-5|75
Kruševac|RS||43.58|21.334|1|75
Hongch’ŏn|KR||37.692|127.886|9|75
Kampong Chhnang|KH||12.25|104.667|7|75
Trujillo Alto|PR||18.355|-66.007|-4|75
Shangmei|CN||27.743|111.296|8|75
Pāloncha|IN||17.602|80.705|5.5|75
Igbo-Ukwu|NG||6.018|7.02|1|75
Mek’ī|ET||8.15|38.817|3|75
Loveland|US|CO|40.398|-105.075|-7|75
Rundu|NA||-17.918|19.773|2|75
Cheektowaga|US|NY|42.903|-78.755|-5|75
Hove|GB||50.831|-0.167|0|75
Fuyu|CN||47.795|124.458|8|75
Lagoa Santa|BR||-19.63|-43.901|-3|75
Virac|PH||13.585|124.237|8|75
Kings Bridge|US|NY|40.879|-73.905|-5|75
Pedro Juan Caballero|PY||-22.549|-55.739|-3|75
Bismarck|US|ND|46.808|-100.784|-6|75
Basyūn|EG||30.94|30.813|2|75
Kpalimé|TG||6.9|0.633|0|75
Okegawa|JP||36.0|139.557|9|75
Kumanovo|MK||42.133|21.716|1|75
Telêmaco Borba|BR||-24.324|-50.616|-3|75
Barbalha|BR||-7.311|-39.304|-3|75
Katano|JP||34.793|135.686|9|75
Gela|IT||37.074|14.24|1|75
Barra do Dande|AO||-8.472|13.37|1|75
Feriana|TN||34.945|8.568|1|75
Katoro|TZ||-3.0|31.933|3|75
Tekstylnyk|UA||47.946|37.698|2|75
Củ Chi|VN||10.973|106.493|7|75
Sukagawa|JP||37.283|140.383|9|75
Spijkenisse|NL||51.845|4.329|1|75
Encarnación|PY||-27.332|-55.867|-3|75
Aprilia|IT||41.595|12.654|1|75
Xinying|TW||23.307|120.311|8|75
Perris|US|CA|33.783|-117.229|-8|75
Haninge|SE||59.168|18.145|1|75
Cruzeiro|BR||-22.573|-44.971|-3|75
Maozhou|CN||22.764|113.813|8|75
Jaora|IN||23.638|75.127|5.5|75
Bethlehem|US|PA|40.626|-75.37|-5|75
Gävle|SE||60.675|17.142|1|75
Arnsberg|DE||51.383|8.083|1|75
Topi|PK||34.07|72.621|5|75
Molepolole|BW||-24.407|25.495|2|75
Tura|IN||25.514|90.202|5.5|75
Gūdūr|IN||14.151|79.852|5.5|75
Albany|US|GA|31.579|-84.156|-5|75
El Tocuyo|VE||9.787|-69.793|-4|75
Hihyā|EG||30.671|31.588|2|75
Ouro Preto|BR||-20.395|-43.505|-3|75
Huilong|CN||31.811|121.655|8|75
Keren|ER||15.778|38.451|3|75
Ubud|ID||-8.51|115.265|8|75
Yotsuya|JP||35.69|139.716|9|75
Nam Cheong|HK||22.328|114.154|8|75
Beidao|CN||34.569|105.893|8|75
Troisdorf|DE||50.809|7.15|1|75
Moroni|KM||-11.702|43.255|3|75
Aylesbury|GB||51.817|-0.815|0|75
Valdemoro|ES||40.191|-3.679|1|75
Bhalwal|PK||32.266|72.898|5|75
Ciudad Real|ES||38.986|-3.929|1|75
Helmond|NL||51.482|5.661|1|75
Yanggu|CN||36.111|115.775|8|75
Kowloon West End|HK||22.328|114.185|8|75
Alicia|PH||16.779|121.697|8|75
Schaumburg|US|IL|42.033|-88.083|-6|75
Am Timan|TD||11.043|20.283|1|75
Évosmos|GR||40.671|22.908|2|75
Parque Do Carmo|BR||-23.576|-46.463|-3|75
Changnyeong|KR||35.541|128.495|9|75
Mirpur Mathelo|PK||28.021|69.549|5|75
Gobernador Gálvez|AR||-33.03|-60.64|-3|75
Vedado del Cotorro|CU||23.05|-82.25|-5|75
Jōyō|JP||34.844|135.806|9|75
Longgang|CN||29.697|105.714|8|75
Banská Bystrica|SK||48.739|19.149|1|75
Asbest|RU||57.008|61.463|5|75
Narnaul|IN||28.044|76.108|5.5|75
Sunāmganj|BD||25.069|91.402|6|75
Cannes|FR||43.551|7.013|1|75
Gastonia|US|NC|35.262|-81.187|-5|75
Senhor do Bonfim|BR||-10.461|-40.189|-3|75
Irecê|BR||-11.304|-41.856|-3|75
Hyosha|CD||0.698|29.519|2|75
Brownsville|US|NY|40.661|-73.92|-5|74
Balotra|IN||25.832|72.24|5.5|74
Union City|US|CA|37.596|-122.019|-8|74
Bismil|TR||37.845|40.659|3|74
Aramoko-Ekiti|NG||7.705|5.041|1|74
Katori-shi|JP||35.898|140.499|9|74
Kharar|IN||30.746|76.647|5.5|74
Shancheng|CN||34.795|116.082|8|74
Bilecik|TR||40.142|29.979|3|74
Zhangzhai|CN||34.617|116.95|8|74
Calais|FR||50.952|1.856|1|74
Izumiōtsu|JP||34.5|135.4|9|74
Nanma|CN||36.185|118.155|8|74
Méagui|CI||5.412|-6.56|0|74
Iţsā|EG||29.238|30.789|2|74
Huicheng|CN||29.869|118.434|8|74
Asti|IT||44.902|8.208|1|74
Foumbot|CM||5.508|10.633|1|74
Tatsuno|JP||34.832|134.543|9|74
Bolingbrook|US|IL|41.699|-88.068|-6|74
Yadgir|IN||16.77|77.138|5.5|74
Bosaso|SO||11.284|49.182|3|74
Rāmhormoz|IR||31.28|49.604|3.5|74
Kilifi|KE||-3.63|39.85|3|74
Harda|IN||22.344|77.095|5.5|74
Yuanshang|CN||36.768|120.346|8|74
Ragusa|IT||36.926|14.724|1|74
Silao de la Victoria|MX||20.944|-101.427|-6|74
Iowa City|US|IA|41.661|-91.53|-6|74
Pilkhua|IN||28.713|77.656|5.5|74
Seosan|KR||36.782|126.452|9|74
Tosu|JP||33.367|130.517|9|74
Khalándrion|GR||38.024|23.801|2|74
Vélez-Málaga|ES||36.781|-4.103|1|74
Canindé|BR||-4.359|-39.312|-3|74
Suixi|CN||33.891|116.775|8|74
Eusébio|BR||-3.89|-38.451|-3|74
Layton|US|UT|41.06|-111.971|-7|74
Xinmin|CN||41.991|122.825|8|74
Missouri City|US|TX|29.619|-95.538|-6|74
Appleton|US|WI|44.262|-88.415|-6|74
Igbara-Odo|NG||7.503|5.063|1|74
Zhangzhuang|CN||34.519|117.006|8|74
Ambājogāi|IN||18.733|76.386|5.5|74
Meshgīn Shahr|IR||38.399|47.682|3.5|74
Al Qā’im|IQ||34.393|40.989|3|74
Shelby|US|MI|42.671|-83.033|-5|74
Fuentes del Valle|MX||19.633|-99.139|-6|74
Imerintsiatosika|MG||-18.983|47.317|3|74
Béziers|FR||43.341|3.214|1|74
Kāpas Herd|IN||28.526|77.084|5.5|74
Bafia|CM||4.75|11.233|1|74
Gucheng Chengguanzhen|CN||32.266|111.635|8|74
Xianshuigu|CN||38.985|117.383|8|74
Zaraza|VE||9.35|-65.325|-4|74
Fort Myers|US|FL|26.622|-81.841|-5|74
Inuyama|JP||35.38|136.943|9|74
Bela|IN||25.921|81.996|5.5|74
Ostrowiec Świętokrzyski|PL||50.929|21.385|1|74
Sarai Alamgir|PK||32.905|73.755|5|74
Boynton Beach|US|FL|26.525|-80.066|-5|74
Wattenscheid|DE||51.481|7.143|1|74
Bocholt|DE||51.839|6.615|1|74
Yunyang|CN||33.447|112.714|8|74
Casoria|IT||40.908|14.293|1|74
Msalātah|LY||32.583|14.036|2|74
Jonesboro|US|AR|35.842|-90.704|-6|74
Majene|ID||-3.54|118.971|8|74
Kortrijk|BE||50.828|3.265|1|74
Grajaú|BR||-5.819|-46.139|-3|74
Youssoufia|MA||32.246|-8.529|1|74
Sipalay|PH||9.752|122.404|8|74
Gbadolite|CD||4.279|21.003|1|74
Rabkavi|IN||16.476|75.111|5.5|74
Pistoia|IT||43.931|10.924|1|74
Chimbas|AR||-31.493|-68.533|-3|74
Gandia|ES||38.967|-0.183|1|74
South Lawndale|US|IL|41.844|-87.713|-6|74
Coari|BR||-4.085|-63.141|-4|74
Prilep|MK||41.346|21.554|1|74
Ozubulu|NG||5.958|6.853|1|74
Vlaardingen|NL||51.913|4.342|1|74
Ifrane|MA||33.527|-5.11|1|74
Kyōtanabe|JP||34.804|135.767|9|74
Bundaberg|AU||-24.866|152.348|10|74
Aku|NG||6.709|7.318|1|74
Huayuan|CN||28.286|117.207|8|74
Caçador|BR||-26.775|-51.015|-3|74
Shibīn al Qanāţir|EG||30.313|31.32|2|74
Goianésia|BR||-15.318|-49.117|-3|74
Lanxi|CN||29.216|119.472|8|74
Logan Square|US|IL|41.923|-87.699|-6|74
Oudtshoorn|ZA||-33.6|22.2|2|74
Drohobych|UA||49.352|23.511|2|74
Detmold|DE||51.939|8.873|1|74
Bawāna|IN||28.798|77.034|5.5|74
Al Buraymī|OM||24.251|55.793|4|74
Kasama|JP||36.383|140.267|9|74
Genhe|CN||50.783|121.517|8|74
Gresik|ID||-7.154|112.656|7|74
Birobidzhan|RU||48.793|132.92|10|74
Oyan|NG||8.05|4.767|1|74
Shāhābād|IN||27.643|79.94|5.5|74
Chokolivka|UA||50.424|30.447|2|74
Walvis Bay|NA||-22.957|14.505|2|74
Don Carlos|PH||7.68|125.005|8|74
Sewon|ID||-7.876|110.359|7|74
Virudhachalam|IN||11.515|79.328|5.5|74
Luocheng|CN||29.385|104.029|8|74
Kabanjahe|ID||3.1|98.491|7|74
Rapid City|US|SD|44.081|-103.231|-7|74
Necochea|AR||-38.554|-58.74|-3|74
Chāndpur|IN||29.135|78.272|5.5|74
Cao Bằng|VN||22.666|106.258|7|74
Pirassununga|BR||-21.996|-47.426|-3|74
Târgu Jiu|RO||45.05|23.283|2|74
Bat Khela|PK||34.618|71.972|5|74
Jega|NG||12.223|4.38|1|73
Warner Robins|US|GA|32.616|-83.627|-5|73
Heguan|CN||36.89|118.574|8|73
Solok|ID||-0.801|100.657|7|73
Kāsipālaiyam|IN||11.32|77.71|5.5|73
Rochester Hills|US|MI|42.658|-83.15|-5|73
Viana|BR||-20.39|-40.496|-3|73
Chibuto|MZ||-24.687|33.531|2|73
Canary Wharf|GB||51.505|-0.021|0|73
Sikandarābād|IN||28.452|77.7|5.5|73
Asaba|NG||6.198|6.732|1|73
Chilca|PE||-12.086|-75.208|-5|73
Cloverdale|CA||49.108|-122.728|-8|73
Ohafia-Ifigh|NG||5.615|7.812|1|73
Juegang|CN||32.317|121.186|8|73
Virudunagar|IN||9.585|77.958|5.5|73
Bonao|DO||18.942|-70.411|-4|73
Khlong San|TH||13.73|100.509|7|73
Yoshikawa|JP||35.892|139.842|9|73
Belek|TR||36.863|31.065|3|73
Decatur|US|IL|39.84|-88.955|-6|73
Kadiyivka|UA||48.568|38.644|2|73
Tatvan|TR||38.492|42.283|3|73
General Roca|AR||-39.033|-67.583|-3|73
Kawit|PH||14.444|120.902|8|73
Fada N'gourma|BF||12.062|0.358|0|73
Peterhof|RU||59.883|29.9|3|73
Shostka|UA||51.864|33.473|2|73
Pierrefonds-Roxboro|CA||45.502|-73.842|-5|73
Taman Senai|MY||1.601|103.642|8|73
Dazaifu|JP||33.513|130.524|9|73
Southfield|US|MI|42.473|-83.222|-5|73
Richard-Toll|SN||16.462|-15.701|0|73
Pattukkottai|IN||10.424|79.319|5.5|73
Siemianowice Śląskie|PL||50.327|19.029|1|73
Negēlē|ET||5.317|39.583|3|73
Mayagüez|PR||18.201|-67.14|-4|73
Néa Smýrni|GR||37.945|23.714|2|73
Castro|BR||-24.789|-50.012|-3|73
Ţāmiyah|EG||29.476|30.961|2|73
Joypur Hāt|BD||25.101|89.027|6|73
Ishioka|JP||36.183|140.267|9|73
Majalengka|ID||-6.836|108.228|7|73
Pusad|IN||19.913|77.578|5.5|73
Berdychiv|UA||49.894|28.582|2|73
Sihanoukville|KH||10.609|103.53|7|73
Ratchathewi|TH||13.759|100.534|7|73
Santa Isabel do Pará|BR||-1.299|-48.161|-3|73
Jatibarang|ID||-6.475|108.315|7|73
Beled Hawo|SO||3.928|41.88|3|73
Shixing|CN||24.948|114.066|8|73
Koch'ang|KR||35.433|126.7|9|73
Rubí|ES||41.492|2.033|1|73
Zlín|CZ||49.226|17.671|1|73
Jurong East|SG||1.329|103.74|8|73
Dongdu|CN||35.85|117.7|8|73
Balanga|PH||14.676|120.536|8|73
San Juan de la Maguana|DO||18.806|-71.226|-4|73
Bayreuth|DE||49.948|11.579|1|73
Oyem|GA||1.599|11.579|1|73
Russas|BR||-4.94|-37.976|-3|73
Rābigh|SA||22.799|39.035|3|73
Lappeenranta|FI||61.059|28.189|2|73
Ostrów Wielkopolski|PL||51.655|17.807|1|73
Saint George|US|UT|37.104|-113.584|-7|73
Padre Las Casas|CL||-38.761|-72.598|-4|73
Rosh Ha‘Ayin|IL||32.096|34.957|2|73
Caserta|IT||41.073|14.332|1|73
Yanjia|CN||29.828|106.997|8|73
Dachnoye|RU||59.842|30.256|3|73
Bethal|ZA||-26.458|29.466|2|73
Krathum Baen|TH||13.653|100.26|7|73
Nanyuki|KE||0.006|37.074|3|73
New Britain|US|CT|41.661|-72.78|-5|73
Tindivanam|IN||12.234|79.656|5.5|73
Dongkan|CN||34.0|119.831|8|73
Chopda|IN||21.246|75.299|5.5|73
Minusinsk|RU||53.701|91.708|7|73
Paine|CL||-33.808|-70.741|-4|73
Almelo|NL||52.357|6.662|1|73
Thaba Nchu|ZA||-29.209|26.839|2|73
Cascavel|BR||-4.133|-38.242|-3|73
Selva Alegre|PE||-16.371|-71.527|-5|73
Barra do Garças|BR||-15.89|-52.257|-4|73
Amparo|BR||-22.701|-46.764|-3|73
Hương Trà|VN||16.525|107.475|7|73
Huangchuan|CN||32.139|115.043|8|73
Georgiyevsk|RU||44.149|43.47|3|73
Daytona Beach|US|FL|29.211|-81.023|-5|73
Yelabuga|RU||55.762|52.044|3|73
Franklin|US|TN|35.925|-86.869|-6|73
Naro-Fominsk|RU||55.388|36.733|3|73
Port Area|PH||14.589|120.967|8|73
Sitrah|BH||26.155|50.621|3|73
Rio do Sul|BR||-27.214|-49.643|-3|73
Wusu|CN||44.431|84.676|6|73
Gaspar|BR||-26.931|-48.959|-3|73
Nutana Sector|CA||52.1|-106.637|-6|73
Talā|EG||30.68|30.944|2|73
Lanxi|CN||46.258|126.281|8|73
Guamúchil|MX||25.459|-108.077|-7|72
Tailândia|BR||-2.947|-48.953|-3|72
Miyang|CN||24.404|103.443|8|72
Ferkessédougou|CI||9.593|-5.194|0|72
Taliparamba|IN||12.042|75.359|5.5|72
Steglitz|DE||52.456|13.332|1|72
Hekinan|JP||34.883|136.983|9|72
Jiangzhuang|CN||36.494|119.794|8|72
Beichengqu|CN||40.439|113.154|8|72
Gongju|KR||36.456|127.125|9|72
Alegrete|BR||-29.783|-55.792|-3|72
Arua|UG||3.02|30.911|3|72
Candeias|BR||-12.668|-38.551|-3|72
Socopó|VE||8.231|-70.822|-4|72
Sangāreddi|IN||17.625|78.087|5.5|72
Shumen|BG||43.271|26.923|2|72
Venado Tuerto|AR||-33.746|-61.967|-3|72
Pālghar|IN||19.697|72.765|5.5|72
Maroúsi|GR||38.05|23.8|2|72
Kalima|CD||-5.485|28.216|2|72
Bangkok Yai|TH||13.723|100.476|7|72
Xinzhi|CN||36.499|111.705|8|72
Finlyandskiy|RU||59.968|30.364|3|72
Turlock|US|CA|37.495|-120.847|-8|72
Dharapuram|IN||10.738|77.532|5.5|72
Tabatinga|BR||-4.231|-69.939|-4|72
Abancay|PE||-13.634|-72.884|-5|72
Temple|US|TX|31.098|-97.343|-6|72
Licheng|CN||31.428|119.484|8|72
Sobradinho|BR||-15.647|-47.793|-3|72
Adelaide Hills|AU||-34.911|138.707|9.5|72
Guanajuato|MX||21.019|-101.259|-6|72
Suva Reka|XK||42.359|20.825|1|72
West Ridge|US|IL|42.0|-87.693|-6|72
Radès|TN||36.769|10.275|1|72
K’olīto|ET||7.317|38.083|3|72
Chiryū|JP||35.0|137.033|9|72
Ash Shafā|SA||21.073|40.318|3|72
Apple Valley|US|CA|34.501|-117.186|-8|72
Sagay|PH||10.945|123.424|8|72
Santo Antônio do Descoberto|BR||-15.94|-48.255|-3|72
Sarnia|CA||42.979|-82.404|-5|72
Kyosai|KR||34.85|128.589|9|72
Mysłowice|PL||50.207|19.167|1|72
Payyanur|IN||12.094|75.202|5.5|72
Ōtawara|JP||36.867|140.033|9|72
Casa Nova|BR||-9.174|-40.975|-3|72
Nizwá|OM||22.933|57.533|4|72
Zhoucheng|CN||35.912|116.312|8|72
Sault Ste. Marie|CA||46.517|-84.333|-5|72
Sakrand|PK||26.138|68.274|5|72
Itapira|BR||-22.436|-46.822|-3|72
Thị Trấn Mạo Khê|VN||21.059|106.593|7|72
Mariano Roque Alonso|PY||-25.208|-57.532|-3|72
Larnaca|CY||34.922|33.628|2|72
Purley|GB||51.337|-0.112|0|72
Bandar Saujana Utama|MY||3.207|101.477|8|72
Al Līth|SA||20.148|40.272|3|72
Bromma|SE||59.34|17.94|1|72
Lynwood|US|CA|33.93|-118.211|-8|72
La Paz|PH||15.441|120.729|8|72
Waukesha|US|WI|43.012|-88.231|-6|72
Le Bardo|TN||36.811|10.135|1|72
Gouda|NL||52.017|4.708|1|72
Sheopur|IN||25.665|76.696|5.5|72
Channapatna|IN||12.651|77.207|5.5|72
Bothaville|ZA||-27.389|26.617|2|72
Araranguá|BR||-28.936|-49.495|-3|72
Goianira|BR||-16.496|-49.426|-3|72
Antalaha|MG||-14.9|50.279|3|72
Caidian|CN||30.583|114.033|8|72
Busia|KE||0.46|34.112|3|72
Canton|US|OH|40.799|-81.378|-5|72
Guildford|GB||51.235|-0.574|0|72
Koyilandy|IN||11.438|75.693|5.5|72
Mbouda|CM||5.626|10.254|1|72
Afikpo|NG||5.893|7.935|1|72
Landshut|DE||48.53|12.162|1|72
Santa Lucía|ES||27.912|-15.541|0|72
Gulfport|US|MS|30.367|-89.093|-6|72
Panzos|GT||15.399|-89.641|-6|72
Sunzha|RU||43.321|45.049|3|72
Amatitlán|GT||14.477|-90.635|-6|72
Jaboticabal|BR||-21.255|-48.322|-3|72
Saint John|CA||45.271|-66.056|-4|72
São Sebastião do Paraíso|BR||-20.917|-46.991|-3|72
Farīdpur|IN||28.21|79.541|5.5|72
Tando Jam|PK||25.428|68.529|5|72
Yüksekova|TR||37.574|44.287|3|72
Birkhadem|DZ||36.715|3.05|1|72
Zaandam|NL||52.439|4.826|1|72
Borås|SE||57.721|12.94|1|72
Shakhtarsk|UA||48.057|38.438|2|72
Nyvky|UA||50.465|30.406|2|72
Mānikganj|BD||23.858|90.01|6|72
Esbjerg|DK||55.47|8.452|1|72
Bouar|CF||5.934|15.596|1|72
Rolândia|BR||-23.31|-51.369|-3|72
Migori|KE||-1.063|34.473|3|72
Barauni|IN||25.471|85.976|5.5|72
Yawata|JP||34.87|135.703|9|72
Apomu|NG||7.352|4.183|1|72
Minami-Alps|JP||35.616|138.463|9|72
Xiuyan|CN||40.293|123.274|8|72
Dārayyā|SY||33.458|36.233|3|72
Delgado|SV||13.722|-89.169|-6|72
Pawtucket|US|RI|41.879|-71.383|-5|72
Chernogorsk|RU||53.829|91.31|7|72
Lauderhill|US|FL|26.14|-80.213|-5|72
Peckham|GB||51.474|-0.07|0|72
Indaial|BR||-26.898|-49.232|-3|72
Rock Hill|US|SC|34.925|-81.025|-5|72
Khanabad|AF||36.683|69.113|4.5|72
Sragen|ID||-7.426|111.022|7|72
Luohuang|CN||29.347|106.435|8|72
Madīnat as Sādāt|EG||30.367|30.509|2|72
Tākestān|IR||36.071|49.696|3.5|71
Dias d'Ávila|BR||-12.613|-38.297|-3|71
Fuengirola|ES||36.54|-4.625|1|71
Solana|PH||17.653|121.691|8|71
Shangsi|CN||22.156|107.98|8|71
Valença|BR||-22.246|-43.7|-3|71
Fiditi|NG||7.714|3.917|1|71
Silver Spring|US|MD|38.991|-77.026|-5|71
Barnsley|GB||53.55|-1.483|0|71
Qarasu|CN||44.203|80.416|6|71
Tokmok|KG||42.842|75.301|6|71
Yumbo|CO||3.582|-76.491|-5|71
Borongan|PH||11.608|125.432|8|71
Yukuhashi|JP||33.729|130.983|9|71
Medenine|TN||33.355|10.505|1|71
Triyuga|NP||26.792|86.699|5.75|71
Shahrixon|UZ||40.713|72.057|5|71
Campo Formoso|BR||-10.508|-40.321|-3|71
Oroquieta|PH||8.486|123.805|8|71
Upington|ZA||-28.448|21.256|2|71
Trujillo|VE||9.366|-70.437|-4|71
Don Torcuato|AR||-34.495|-58.627|-3|71
Zelenogorsk|RU||56.109|94.587|7|71
West Gulfport|US|MS|30.404|-89.094|-6|71
Lowestoft|GB||52.475|1.752|0|71
Krishnagiri|IN||12.519|78.214|5.5|71
Parys|ZA||-26.903|27.457|2|71
Agios Dimitrios|GR||37.933|23.733|2|71
Sopur|IN||34.287|74.472|5.5|71
Yalova|TR||40.655|29.277|3|71
Winneba|GH||5.351|-0.623|0|71
Szolnok|HU||47.181|20.198|1|71
Changtu|CN||42.779|124.095|8|71
Ban Ko Sire|TH||7.887|98.426|7|71
Växjö|SE||56.878|14.809|1|71
Huashan|CN||34.63|116.736|8|71
Ilidža|BA||43.831|18.307|1|71
Lüneburg|DE||53.251|10.415|1|71
Tôlanaro|MG||-25.032|46.983|3|71
El Pueblito|MX||20.54|-100.441|-6|71
Flower Mound|US|TX|33.015|-97.097|-6|71
Stargard|PL||53.337|15.05|1|71
Cremona|IT||45.133|10.021|1|71
Rāyagada|IN||19.171|83.414|5.5|71
Serendah|MY||3.365|101.604|8|71
Anlu|CN||31.258|113.678|8|71
Guasave|MX||25.568|-108.469|-7|71
Fernandópolis|BR||-20.284|-50.246|-3|71
Yilan|CN||46.322|129.561|8|71
Zahirābād|IN||17.681|77.607|5.5|71
Sur|OM||22.567|59.529|4|71
Linjiang|CN||31.1|108.22|8|71
Carpi|IT||44.782|10.878|1|71
Khopoli|IN||18.786|73.346|5.5|71
San Francisco del Rincón|MX||21.019|-101.858|-6|71
Centreville|US|VA|38.84|-77.429|-5|71
Grazhdanka|RU||60.017|30.417|3|71
Ratangarh|IN||28.081|74.619|5.5|71
Lafayette|US|IN|40.417|-86.875|-5|71
Moanda|GA||-1.567|13.199|1|71
Thākurgaon|BD||26.031|88.47|6|71
Hala|PK||25.815|68.422|5|71
Mārkāpur|IN||15.735|79.268|5.5|71
Passaic|US|NJ|40.857|-74.128|-5|71
Billstedt|DE||53.55|10.133|1|71
Guiping|CN||23.395|110.074|8|71
Gemlik|TR||40.431|29.16|3|71
Campo Belo|BR||-23.628|-46.668|-3|71
Tenri|JP||34.583|135.833|9|71
Riverview|US|FL|27.866|-82.326|-5|71
Kalamassery|IN||10.061|76.326|5.5|71
Sougueur|DZ||35.186|1.496|1|71
Redlands|US|CA|34.056|-117.183|-8|71
Orita-Eruwa|NG||7.556|3.441|1|71
Zográfos|GR||37.976|23.769|2|71
Missoula|US|MT|46.872|-113.994|-7|71
Rancho Cordova|US|CA|38.589|-121.303|-8|71
Farshūţ|EG||26.055|32.163|2|71
Celle|DE||52.623|10.08|1|71
Prymorskyi|UA||47.071|37.5|2|71
Bolpur|IN||23.663|87.697|5.5|71
Panjim|IN||15.496|73.826|5.5|71
Rānāghāt|IN||23.176|88.567|5.5|71
Pacajus|BR||-4.173|-38.461|-3|71
Horizonte|BR||-4.098|-38.486|-3|71
Tanabe|JP||33.733|135.367|9|71
Doba|TD||8.664|16.853|1|71
Hongwŏn|KP||40.025|127.956|9|71
Aubervilliers|FR||48.917|2.383|1|71
Wilmington|US|DE|39.746|-75.547|-5|71
Al Ghanāyim|EG||26.875|31.33|2|71
Kuandian|CN||40.729|124.785|8|71
Gwadar|PK||25.122|62.325|5|71
Musashimurayama|JP||35.742|139.426|9|71
Shenzhen City Centre|CN||22.536|114.077|8|71
Vila Nova de Gaia|PT||41.124|-8.612|0|71
Aïn Temouchent|DZ||35.297|-1.14|1|71
Uwajima|JP||33.224|132.56|9|71
Ejura|GH||7.386|-1.356|0|71
Poyang|CN||28.992|116.668|8|71
Yongfeng|CN||27.455|112.169|8|71
Lahraouyine|MA||33.541|-7.528|1|71
Kopeysk|RU||55.117|61.618|5|71
Eha Amufu|NG||6.659|7.76|1|71
Fatehābād|IN||29.515|75.456|5.5|71
Bāpatla|IN||15.904|80.467|5.5|71
Södertälje|SE||59.196|17.625|1|71
Gongchangling|CN||41.117|123.45|8|71
Beypore|IN||11.172|75.806|5.5|71
Bir el Ater|DZ||34.745|8.06|1|71
Jimo|CN||36.39|120.462|8|71
Malumfashi|NG||11.789|7.621|1|71
Cổ Đô|VN||21.28|105.364|7|71
Janaúba|BR||-15.803|-43.309|-3|71
Koppal|IN||15.345|76.155|5.5|71
Buenavista|PH||8.977|125.409|8|71
Al Qanāyāt|EG||30.619|31.462|2|71
Pala|TD||9.365|14.907|1|71
Tongyeong|KR||34.85|128.428|9|71
Badvel|IN||14.745|79.063|5.5|71
Antanifotsy|MG||-19.65|47.317|3|71
Dialakorodji|ML||12.704|-7.965|0|71
Sherwood Park|CA||53.517|-113.319|-7|71
Dādri|IN||28.553|77.554|5.5|71
Kurortnyy|RU||60.166|29.908|3|71
Chingford|GB||51.63|0.001|0|71
Samar|UA||48.629|35.259|2|71
Thenkasi|IN||8.96|77.315|5.5|71
New Braunfels|US|TX|29.703|-98.124|-6|71
Pabianice|PL||51.664|19.355|1|71
Altamura|IT||40.827|16.55|1|71
Berekum|GH||7.453|-2.584|0|71
Suratgarh|IN||29.322|73.9|5.5|71
Santa María Chimalhuacán|MX||19.422|-98.95|-6|71
Mariano|PH||8.833|125.117|8|71
Brumado|BR||-14.204|-41.665|-3|71
Auraiya|IN||26.465|79.509|5.5|71
Lamezia Terme|IT||38.963|16.309|1|71
Vol’sk|RU||52.042|47.383|4|70
Nungua|GH||5.601|-0.077|0|70
Bailundo|AO||-9.575|15.994|1|70
Halmstad|SE||56.674|12.857|1|70
Cherry Hill|US|NJ|39.935|-75.031|-5|70
Mykytivskyi|UA||48.314|38.004|2|70
Baiquan|CN||47.607|126.082|8|70
Beloretsk|RU||53.962|58.4|5|70
Palani|IN||10.45|77.521|5.5|70
Benidorm|ES||38.538|-0.131|1|70
Contramaestre|CU||20.299|-76.245|-5|70
Nabeul|TN||36.456|10.738|1|70
Ishimbay|RU||53.448|56.039|5|70
Alamata|ET||12.416|39.56|3|70
Capanema|BR||-1.196|-47.181|-3|70
Pagar Alam|ID||-4.025|103.247|7|70
Grande Prairie|CA||55.167|-118.803|-7|70
Linares|MX||24.858|-99.568|-6|70
Bayramaly|TM||37.619|62.167|5|70
Jiangyan|CN||32.506|120.143|8|70
Maidenhead|GB||51.523|-0.72|0|70
Shiguai|CN||40.706|110.286|8|70
Faro|PT||37.019|-7.927|0|70
Maebaru-chūō|JP||33.559|130.201|9|70
Eniwa|JP||42.894|141.576|9|70
Flagstaff|US|AZ|35.198|-111.651|-7|70
Rittō|JP||35.027|136.0|9|70
Chivacoa|VE||10.16|-68.895|-4|70
Farroupilha|BR||-29.225|-51.348|-3|70
Anan|JP||33.917|134.65|9|70
Martil|MA||35.617|-5.275|1|70
Danao|PH||10.521|124.027|8|70
Gniezno|PL||52.535|17.583|1|70
Alphen aan den Rijn|NL||52.129|4.655|1|70
Kadirli|TR||37.374|36.096|3|70
Goya|AR||-29.14|-59.263|-3|70
Châu Đốc|VN||10.7|105.117|7|70
Phaya Thai|TH||13.78|100.543|7|70
Dārāb|IR||28.752|54.541|3.5|70
Şirvan|AZ||39.938|48.929|4|70
Schweizer-Reneke|ZA||-27.189|25.329|2|70
Adler|RU||43.429|39.924|3|70
Dimbokro|CI||6.647|-4.705|0|70
Confederation|CA||52.139|-106.704|-6|70
Fuyang|CN||30.053|119.952|8|70
Faranah|GN||10.04|-10.743|0|70
Haining|CN||30.536|120.686|8|70
Doğubayazıt|TR||39.547|44.084|3|70
Alcalá de Guadaira|ES||37.338|-5.84|1|70
Shankou|CN||21.6|109.717|8|70
Chapayevsk|RU||52.977|49.709|4|70
Stafford|GB||52.805|-2.116|0|70
Mauban|PH||14.191|121.731|8|70
Tsurugashima|JP||35.96|139.403|9|70
Nallūr|IN||11.1|77.391|5.5|70
Taungdwingyi|MM||20.006|95.545|6.5|70
Inaruwa|NP||26.607|87.148|5.75|70
Indang|PH||14.195|120.877|8|70
Muncie|US|IN|40.193|-85.386|-5|70
Mineiros|BR||-17.569|-52.551|-3|70
Pan’an|CN||34.755|105.112|8|70
Cahama|AO||-16.286|14.31|1|70
Bamberg|DE||49.899|10.901|1|70
Khāliş|IQ||33.808|44.533|3|70
Ayvalık|TR||39.319|26.693|3|70
Uxbridge|GB||51.549|-0.482|0|70
Baikonur|KZ||45.617|63.317|5|70
Dainava (Kaunas)|LT||54.915|23.968|2|70
Rabwah|PK||31.755|72.914|5|70
Fordon|PL||53.148|18.17|1|70
Vikindu|TZ||-7.007|39.298|3|70
Mira Mesa|US|CA|32.916|-117.144|-8|70
Woodland Hills|US|CA|34.168|-118.606|-8|70
Linh Đàm|VN||20.964|105.831|7|70
Raha|ID||-4.838|122.721|8|70
Duyên Hải|VN||9.635|106.492|7|70
Weston|US|FL|26.1|-80.4|-5|70
Imola|IT||44.359|11.713|1|70
Aigáleo|GR||37.983|23.683|2|70
Izmayil|UA||45.351|28.838|2|70
Mengcheng Chengguanzhen|CN||33.266|116.566|8|70
San Joaquín|VE||10.261|-67.793|-4|70
Abhar|IR||36.147|49.218|3.5|70
Xinhe|CN||36.925|119.593|8|70
Moquegua|PE||-17.197|-70.936|-5|70
Shima|CN||28.988|105.924|8|70
Güira de Melena|CU||22.797|-82.507|-5|70
Chamrajnagar|IN||11.923|76.939|5.5|70
Mertoyudan|ID||-7.52|110.226|7|70
Votuporanga|BR||-20.423|-49.973|-3|70
Consolación del Sur|CU||22.505|-83.513|-5|70
Mīthepur|IN||28.497|77.319|5.5|70
Vaasa|FI||63.096|21.616|2|70
Segamat|MY||2.515|102.816|8|70
Rājbirāj|NP||26.54|86.748|5.75|70
Ciro|ET||7.833|38.233|3|70
Vidradnyi|UA||50.432|30.422|2|70
Mérignac|FR||44.842|-0.645|1|70
Bondowoso|ID||-7.913|113.821|7|70
Satpayev|KZ||47.904|67.541|5|70
Santa Cruz de Mara|VE||10.793|-71.685|-4|70
Māngrol|IN||21.123|70.115|5.5|70
Kahror Pakka|PK||29.624|71.914|5|70
Kaura Namoda|NG||12.594|6.586|1|70
Basavakalyan|IN||17.874|76.95|5.5|70
Planeta Rica|CO||8.412|-75.585|-5|70
Āsosa|ET||10.067|34.533|3|70
Las Piedras|UY||-34.73|-56.219|-3|70
Kladno|CZ||50.147|14.103|1|70
Pul Pehlad|IN||28.499|77.291|5.5|70
Tacarigua|VE||10.086|-67.92|-4|70
Abū ‘Arīsh|SA||16.969|42.833|3|70
Bairro Parque Nossa Senhora do Carmo|BR||-23.406|-46.316|-3|70
Khāsh|IR||28.221|61.216|3.5|70
Fengping|CN||24.397|98.518|8|70
Brossard|CA||45.45|-73.466|-5|70
Chāībāsa|IN||22.55|85.802|5.5|70
Dougnane|SN||14.959|-16.87|0|70
Tournai|BE||50.607|3.389|1|70
Yokota|JP||35.75|139.383|9|70
Linares|CL||-35.847|-71.593|-4|70
Rhondda|GB||51.659|-3.449|0|70
Karonga|MW||-9.933|33.933|2|69
Frederick|US|MD|39.414|-77.411|-5|69
Fuefuki|JP||35.635|138.639|9|69
Frontera|MX||26.928|-101.452|-6|69
Minamiarupusu|JP||35.609|138.465|9|69
Villa Carlos Paz|AR||-31.418|-64.49|-3|69
Pasco|US|WA|46.24|-119.101|-8|69
Mobārakeh|IR||32.346|51.502|3.5|69
Thanlyin|MM||16.769|96.245|6.5|69
Dobrich|BG||43.565|27.831|2|69
Chengxian Chengguanzhen|CN||33.748|105.733|8|69
Pittsburg|US|CA|38.028|-121.885|-8|69
Luquembo|AO||-10.739|17.718|1|69
Núi Thành|VN||15.432|108.659|7|69
Sayyān|YE||15.172|44.324|3|69
Tripunittura|IN||9.943|76.333|5.5|69
Alenquer|BR||-1.942|-54.738|-3|69
Bongabon|PH||15.632|121.145|8|69
Gujar Khan|PK||33.254|73.304|5|69
Kungsholmen|SE||59.332|18.041|1|69
Xininglu|CN||44.34|84.904|6|69
Kot Malik Barkhurdar|PK||30.204|66.987|5|69
Chuhar Kana|PK||31.75|73.8|5|69
Ridgewood|US|NY|40.7|-73.906|-5|69
Palatine|US|IL|42.11|-88.034|-6|69
Kampung Baru Balakong|MY||3.029|101.747|8|69
Toyoake|JP||35.038|136.999|9|69
Bitola|MK||41.032|21.336|1|69
Ambovombe|MG||-25.178|46.087|3|69
Shājāpur|IN||23.426|76.278|5.5|69
Anseong|KR||37.011|127.27|9|69
Xuantan|CN||29.209|105.57|8|69
Jiehu|CN||35.543|118.455|8|69
Bargny|SN||14.697|-17.23|0|69
Ōdate|JP||40.272|140.558|9|69
Verdun|CA||45.46|-73.571|-5|69
Suwałki|PL||54.112|22.931|1|69
Mettupalayam|IN||11.3|76.935|5.5|69
North Richland Hills|US|TX|32.834|-97.229|-6|69
San Leonardo|PH||15.363|120.964|8|69
Valdefuentes|ES||40.494|-3.636|1|69
Union City|US|NJ|40.78|-74.024|-5|69
Kissimmee|US|FL|28.305|-81.417|-5|69
Linjiang|CN||41.807|126.908|8|69
Hunedoara|RO||45.75|22.9|2|69
Las Cumbres|PA||9.092|-79.539|-5|69
San Carlo All'Arena|IT||40.865|14.263|1|69
Khlong Kum|TH||13.788|100.68|7|69
Sunām|IN||30.129|75.799|5.5|69
Tantou|CN||26.03|119.597|8|69
Bhawānipatna|IN||19.907|83.167|5.5|69
Sōja|JP||34.675|133.751|9|69
Mindelo|CV||16.89|-24.98|-1|69
Ostend|BE||51.216|2.927|1|69
Nganjuk|ID||-7.605|111.903|7|69
Sint-Niklaas|BE||51.165|4.144|1|69
Chicoutimi|CA||48.42|-71.064|-5|69
Calauag|PH||13.957|122.288|8|69
Xiaoshi|CN||41.297|124.121|8|69
Ziauddin Pur|IN||28.709|77.277|5.5|69
Boconó|VE||9.254|-70.251|-4|69
Magalang|PH||15.215|120.66|8|69
Ihnāsyā al Madīnah|EG||29.09|30.943|2|69
Jamkhandi|IN||16.505|75.291|5.5|69
Bogale|MM||16.294|95.397|6.5|69
Güines|CU||22.838|-82.027|-5|69
Royal Tunbridge Wells|GB||51.133|0.263|0|69
Walnut Creek|US|CA|37.906|-122.065|-8|69
Ad Dilinjāt|EG||30.828|30.536|2|69
Darnytskyi Masyv|UA||50.443|30.628|2|69
Koson|UZ||39.038|65.585|5|69
Cantaura|VE||9.306|-64.358|-4|69
Granada|CO||3.546|-73.707|-5|69
Inongo|CD||-1.927|18.288|1|69
Hoorn|NL||52.642|5.06|1|69
Basmat|IN||19.329|77.157|5.5|69
Libon|PH||13.3|123.439|8|69
Assen|NL||52.997|6.562|1|69
Chulucanas|PE||-5.093|-80.162|-5|69
Tuymazy|RU||54.606|53.712|5|69
Taj Pul|IN||28.495|77.306|5.5|69
Enugu-Ukwu|NG||6.171|7.005|1|69
Cordova|US|TN|35.156|-89.776|-6|69
Moriya|JP||35.933|140.0|9|69
Itō|JP||34.967|139.083|9|69
Yachimata|JP||35.65|140.317|9|69
Venâncio Aires|BR||-29.606|-52.192|-3|69
Ponferrada|ES||42.547|-6.596|1|69
Jinjiang|CN||19.729|110.009|8|69
Lupon|PH||6.898|126.01|8|69
Gion|JP||34.433|132.467|9|69
Idah|NG||7.113|6.739|1|69
Yunmen|CN||30.083|106.324|8|69
Lys’va|RU||58.107|57.811|5|69
Knysna|ZA||-34.036|23.047|2|69
Wushan|CN||34.721|104.886|8|69
Kayamkulam|IN||9.182|76.501|5.5|69
Mount Vernon|US|NY|40.913|-73.837|-5|69
Darya Khan|PK||31.784|71.102|5|69
Dharmapuri|IN||12.128|78.158|5.5|69
Heishan|CN||41.689|122.113|8|69
Conroe|US|TX|30.312|-95.456|-6|69
Borisoglebsk|RU||51.369|42.098|3|69
Obonoma|NG||4.711|6.791|1|69
Dothan|US|AL|31.223|-85.39|-6|69
Sosnovyy Bor|RU||59.9|29.086|3|69
Feodosiya|UA||45.032|35.382|3|69
Porto Nacional|BR||-10.708|-48.417|-3|69
Aschaffenburg|DE||49.977|9.152|1|69
Bouïra|DZ||36.375|3.902|1|69
Chinchiná|CO||4.982|-75.604|-5|69
Budapest XVI. kerület|HU||47.515|19.17|1|68
Tsuruga|JP||35.653|136.063|9|68
Hämeenlinna|FI||60.996|24.464|2|68
Northridge|US|CA|34.228|-118.537|-8|68
Waterloo|US|IA|42.493|-92.343|-6|68
Tanauan|PH||14.086|121.15|8|68
Pengcheng|CN||36.431|114.17|8|68
Wenjiang|CN||28.388|104.563|8|68
Al Balyanā|EG||26.236|32.004|2|68
Rivas-Vaciamadrid|ES||40.326|-3.511|1|68
Sheki|AZ||41.192|47.171|4|68
Nakivale Refugee Camp|UG||-0.741|30.996|3|68
Maple Grove|US|MN|45.072|-93.456|-6|68
Baranoa|CO||10.794|-74.916|-5|68
Shima|CN||24.446|117.812|8|68
Aparri|PH||18.357|121.641|8|68
Bīsalpur|IN||28.293|79.805|5.5|68
Peruíbe|BR||-24.32|-46.998|-3|68
Mingguang|CN||32.78|117.964|8|68
Ninghai|CN||29.289|121.425|8|68
Framingham|US|MA|42.279|-71.416|-5|68
San Isidro|PE||-12.097|-77.043|-5|68
Sabae|JP||35.946|136.185|9|68
Oriximiná|BR||-1.766|-55.866|-3|68
Al Faḩāḩīl|KW||29.082|48.13|3|68
Saldanha|ZA||-33.012|17.944|2|68
Adrar|DZ||27.874|-0.294|1|68
Issia|CI||6.492|-6.586|0|68
Dolgoprudnyy|RU||55.95|37.502|3|68
Formiga|BR||-20.464|-45.426|-3|68
Söke|TR||37.748|27.406|3|68
Altagracia de Orituco|VE||9.86|-66.381|-4|68
Nghĩa Lộ|VN||21.6|104.517|7|68
Attili|IN||16.7|81.6|5.5|68
Wimbledon|GB||51.422|-0.208|0|68
Ina|JP||35.828|137.954|9|68
Redondo Beach|US|CA|33.849|-118.388|-8|68
Corby|GB||52.496|-0.689|0|68
Aïn Harrouda|MA||33.637|-7.45|1|68
Notre-Dame-de-Grâce|CA||45.477|-73.614|-5|68
Langarūd|IR||37.195|50.153|3.5|68
Guiglo|CI||6.544|-7.494|0|68
Cadereyta Jiménez|MX||25.591|-100.001|-6|68
Majadahonda|ES||40.474|-3.872|1|68
Bossier City|US|LA|32.516|-93.732|-6|68
Cumbum|IN||9.736|77.285|5.5|68
Morón|VE||10.487|-68.201|-4|68
Neubrandenburg|DE||53.557|13.261|1|68
Artemisa|CU||22.814|-82.758|-5|68
Valle de Santiago|MX||20.391|-101.191|-6|68
Stamford Hill|GB||51.569|-0.073|0|68
Sanlúcar de Barrameda|ES||36.778|-6.351|1|68
Bir el Djir|DZ||35.72|-0.545|1|68
Bungoma|KE||0.564|34.561|3|68
Macenta|GN||8.544|-9.471|0|68
Munnar|IN||10.088|77.062|5.5|68
Dorogomilovo|RU||55.742|37.547|3|68
Balanbale|SO||5.769|45.763|3|68
Panipat Taraf Makhdum Zadgan|IN||29.416|76.988|5.5|68
Cadereyta|MX||25.583|-99.983|-6|68
Bourges|FR||47.083|2.4|1|68
Yorba Linda|US|CA|33.889|-117.813|-8|68
Nābha|IN||30.376|76.153|5.5|68
Mustamäe|EE||59.405|24.681|2|68
Ardeşen|TR||41.191|40.979|3|68
Chaihe|CN||44.76|129.678|8|68
Budyonnovsk|RU||44.784|44.166|3|68
Bihāt|IN||25.425|86.021|5.5|68
Minggang|CN||32.459|114.049|8|68
Tangzhai|CN||34.433|116.591|8|68
Xunyang|CN||32.824|109.365|8|68
Barberton|ZA||-25.788|31.053|2|68
Samāstipur|IN||25.862|85.78|5.5|68
Calbayog City|PH||12.067|124.596|8|68
Belogorsk|RU||50.912|128.512|9|68
Hashima|JP||35.329|136.681|9|68
Kāranja|IN||20.483|77.489|5.5|68
Stróvolos|CY||35.149|33.334|2|68
Campiña|ES||38.219|-2.981|1|68
Yanghe|CN||38.279|106.248|8|68
Gode|ET||5.951|43.552|3|68
Concepción del Uruguay|AR||-32.485|-58.232|-3|68
San Mateo Atenco|MX||19.268|-99.532|-6|68
Angat|PH||14.928|121.03|8|68
Woodbury|US|MN|44.924|-92.959|-6|68
San Fernando|PE||-8.398|-74.538|-5|68
Tanjung Selor|ID||2.837|117.365|8|68
Conceição do Coité|BR||-11.564|-39.283|-3|68
Dongfeng|CN||42.674|125.529|8|68
Roman|RO||46.921|26.926|2|68
Sītāmarhi|IN||26.594|85.491|5.5|68
Bârlad|RO||46.232|27.669|2|68
Blagoevgrad|BG||42.015|23.098|2|68
Deva|RO||45.883|22.9|2|68
Kamuli|UG||0.947|33.12|3|68
Xo‘jayli Shahri|UZ||42.409|59.445|5|68
Rājsamand|IN||25.071|73.88|5.5|68
Huamak|TH||13.758|100.647|7|68
Kaga|JP||36.3|136.333|9|68
Tamano|JP||34.517|133.946|9|68
Quillota|CL||-32.883|-71.249|-4|68
Eau Claire|US|WI|44.811|-91.498|-6|68
Jiang’an|CN||28.733|105.068|8|68
Kesklinn|EE||59.435|24.757|2|68
Saraburi|TH||14.533|100.917|7|68
Ishim|RU||56.113|69.487|5|68
Zhenlai|CN||45.85|123.198|8|68
Velsen-Zuid|NL||52.46|4.65|1|68
Waldorf|US|MD|38.625|-76.939|-5|68
Dessau|DE||51.839|12.246|1|68
Malkāpur|IN||20.886|76.199|5.5|68
La Carlota|PH||10.424|122.921|8|68
Santo Domingo Tehuantepec|MX||16.325|-95.241|-6|68
Shuangfengqiao|CN||29.719|106.627|8|68
Forest Hills|US|NY|40.716|-73.85|-5|68
Apac|UG||1.976|32.539|3|68
Dāmghān|IR||36.168|54.343|3.5|68
Mococa|BR||-21.468|-47.005|-3|68
Hwadae|KP||40.838|129.497|9|68
Songjianghe|CN||42.186|127.479|8|68
Ede|NL||52.033|5.658|1|68
Davis|US|CA|38.545|-121.741|-8|68
Subic|PH||14.879|120.232|8|68
Şırnak|TR||37.514|42.454|3|68
Tsushima|JP||35.167|136.717|9|68
Yan Besar|MY||5.799|100.373|8|68
Pālang|BD||23.218|90.351|6|68
Modāsa|IN||23.463|73.299|5.5|68
Glen Burnie|US|MD|39.163|-76.625|-5|68
Arenella|IT||40.857|14.223|1|68
Banepā|NP||27.633|85.522|5.75|68
Agbor|NG||6.254|6.194|1|68
Camarillo|US|CA|34.216|-119.038|-8|68
Jaisalmer|IN||26.918|70.904|5.5|68
Xaçmaz|AZ||41.464|48.806|4|68
Luorong|CN||24.406|109.609|8|68
Tomé-Açu|BR||-2.419|-48.152|-3|68
Kovel|UA||51.215|24.701|2|68
Victoria|US|TX|28.805|-97.004|-6|68
Trapani|IT||38.018|12.536|1|68
Paignton|GB||50.436|-3.568|0|68
Rosales|PH||15.894|120.633|8|68
Lüeyang Chengguanzhen|CN||33.332|106.155|8|67
Tejen|TM||37.383|60.505|5|67
Gaithersburg|US|MD|39.143|-77.201|-5|67
Babati|TZ||-4.217|35.75|3|67
Shorkot|PK||31.91|70.878|5|67
Wenling|CN||28.375|121.384|8|67
Chaguanas|TT||10.517|-61.417|-4|67
Buldāna|IN||20.529|76.185|5.5|67
Montemorelos|MX||25.189|-99.829|-6|67
Omīdīyeh|IR||30.763|49.702|3.5|67
Liepāja|LV||56.505|21.011|2|67
Huajing|CN||31.122|121.449|8|67
Dhenkānāl|IN||20.657|85.597|5.5|67
Ezza-Ohu|NG||6.441|8.084|1|67
Ixtapa-Zihuatanejo|MX||17.643|-101.552|-6|67
Rossendale|GB||53.685|-2.277|0|67
Fuqing|CN||25.729|119.375|8|67
Urun-Islāmpur|IN||17.05|74.267|5.5|67
Caohe|CN||30.23|115.433|8|67
Eskilstuna|SE||59.367|16.508|1|67
Jacksonville|US|NC|34.754|-77.43|-5|67
Kiyosu|JP||35.217|136.833|9|67
Kostyantynivka|UA||48.527|37.706|2|67
Gaoliu|CN||36.8|118.5|8|67
Gopālganj|IN||26.467|84.44|5.5|67
City of Isabela|PH||6.704|121.971|8|67
Bongaigaon|IN||26.477|90.558|5.5|67
Xinzhou|CN||19.714|109.311|8|67
Zadar|HR||44.116|15.225|1|67
Sangamner|IN||19.568|74.212|5.5|67
San Luis|CU||20.188|-75.85|-5|67
Caicara del Orinoco|VE||7.635|-66.168|-4|67
Pingzhuang|CN||42.037|119.289|8|67
South San Francisco|US|CA|37.655|-122.408|-8|67
Sousa|BR||-6.759|-38.228|-3|67
Kstovo|RU||56.148|44.199|3|67
Shiojiri|JP||36.1|137.967|9|67
Lippstadt|DE||51.674|8.345|1|67
Oum el Bouaghi|DZ||35.875|7.114|1|67
Tomaszów Mazowiecki|PL||51.531|20.009|1|67
Tianliu|CN||37.0|118.783|8|67
Minchinabad|PK||30.164|73.569|5|67
Lushar|CN||36.484|101.563|8|67
Ödemiş|TR||38.228|27.97|3|67
Köpenick|DE||52.446|13.575|1|67
Wanggou|CN||34.671|116.492|8|67
Fengkou|CN||30.083|113.333|8|67
Néa Ionía|GR||38.036|23.757|2|67
Iranduba|BR||-3.285|-60.186|-4|67
Hāveri|IN||14.794|75.404|5.5|67
Dolores Hidalgo|MX||21.156|-100.933|-6|67
Shajing Town|CN||22.738|113.808|8|67
Kenner|US|LA|29.994|-90.242|-6|67
Melati|ID||-7.733|110.367|7|67
Santa Cruz Xoxocotlán|MX||17.03|-96.735|-6|67
Aalen|DE||48.838|10.093|1|67
Washington|GB||54.9|-1.517|0|67
Jackson Heights|US|NY|40.756|-73.885|-5|67
Saint-Nazaire|FR||47.275|-2.218|1|67
Fukutsu|JP||33.783|130.491|9|67
Przemyśl|PL||49.785|22.767|1|67
Estepona|ES||36.428|-5.146|1|67
Nunukan|ID||4.138|117.651|8|67
Mannargudi|IN||10.666|79.451|5.5|67
Dinslaken|DE||51.562|6.743|1|67
Nizhyn|UA||51.048|31.888|2|67
Rockville|US|MD|39.084|-77.153|-5|67
Liuhe|CN||42.285|125.745|8|67
Jackson|US|TN|35.615|-88.814|-6|67
Embu-Guaçu|BR||-23.832|-46.811|-3|67
Târgovişte|RO||44.925|25.457|2|67
Lincoln Park|US|IL|41.922|-87.648|-6|67
Kashima-shi|JP||35.965|140.645|9|67
Abū al Maţāmīr|EG||30.91|30.174|2|67
Yuba City|US|CA|39.14|-121.617|-8|67
Hanyin Chengguanzhen|CN||32.891|108.505|8|67
Tataouine|TN||32.93|10.452|1|67
Jhālāwār|IN||24.596|76.165|5.5|67
Solna|SE||59.36|18.001|1|67
Aleksin|RU||54.505|37.067|3|67
Portland|US|ME|43.657|-70.259|-5|67
Sidi Aïssa|DZ||35.885|3.772|1|67
Palo Alto|US|CA|37.442|-122.143|-8|67
Saiki|JP||32.95|131.9|9|67
Wacheng Neighborhood|CN||33.783|114.517|8|67
Seinäjoki|FI||62.794|22.828|2|67
Tarn Taran|IN||31.452|74.928|5.5|67
General Pico|AR||-35.659|-63.758|-3|67
Neuwied|DE||50.434|7.471|1|67
Ferrol|ES||43.485|-8.233|1|67
Casas Adobes|US|AZ|32.323|-110.995|-7|67
Bajos de Haina|DO||18.415|-70.033|-4|67
Point Cook|AU||-37.915|144.751|10|67
Marysville|US|WA|48.052|-122.177|-8|67
Duoba|CN||36.658|101.534|8|67
Siddipet|IN||18.105|78.849|5.5|67
Unna|DE||51.538|7.69|1|67
Shaozhuang|CN||36.747|118.317|8|67
Dambulla|LK||7.86|80.652|5.5|67
Trang|TH||7.556|99.611|7|67
Baní|DO||18.28|-70.332|-4|67
Sayhāt|SA||26.483|50.048|3|67
Tēpī|ET||7.2|35.45|3|67
Parnas|RU||60.07|30.349|3|67
Bakıxanov|AZ||40.419|49.967|4|67
Chiyoda|JP||35.684|139.751|9|67
Karlskrona|SE||56.162|15.587|1|67
Dinalupihan|PH||14.878|120.452|8|67
Bellampalli|IN||19.056|79.493|5.5|67
Focșani|RO||45.7|27.183|2|67
South Jordan|US|UT|40.562|-111.93|-7|67
Santa Cruz|PH||15.765|119.909|8|67
Tailai|CN||46.39|123.408|8|67
Lishi|CN||29.079|106.262|8|67
Quartu Sant'Elena|IT||39.229|9.25|1|67
La Mohammedia|TN||36.674|10.156|1|67
Jidd Ḩafş|BH||26.219|50.548|3|67
Chengyang|CN||35.579|118.833|8|67
Aluche|ES||40.392|-3.757|1|67
Sanchazi|CN||42.082|126.6|8|67
Fort McMurray|CA||56.727|-111.381|-7|67
Kurihara|JP||38.75|141.0|9|67
Daxu|CN||34.282|117.553|8|67
Oshkosh|US|WI|44.025|-88.543|-6|67
Ramos Arizpe|MX||25.539|-100.947|-6|67
Aflao|GH||6.12|1.19|0|67
Qaraqash|CN||37.272|79.734|6|67
Barbil|IN||22.102|85.378|5.5|67
Cabedelo|BR||-6.981|-34.834|-3|67
Taihe|CN||30.099|106.049|8|67
Lençóis Paulista|BR||-22.599|-48.8|-3|67
Koratla|IN||18.822|78.712|5.5|67
North Little Rock|US|AR|34.77|-92.267|-6|67
Lianyuan|CN||27.688|111.664|8|67
Goba|ET||7.017|39.983|3|66
Stalowa Wola|PL||50.583|22.053|1|66
Mansehra|PK||34.33|73.197|5|66
Sokaraja|ID||-7.458|109.288|7|66
Smila|UA||49.233|31.884|2|66
Bayside|US|NY|40.768|-73.777|-5|66
Bununka Kunda|GM||13.427|-16.685|0|66
Wuxi|CN||26.584|111.859|8|66
Vicálvaro|ES||40.4|-3.6|1|66
Folkestone|GB||51.082|1.167|0|66
Qipan|CN||34.245|118.221|8|66
Plauen|DE||50.497|12.138|1|66
Napier|NZ||-39.493|176.912|12|66
San Antonio del Táchira|VE||7.811|-72.444|-4|66
Rishīkesh|IN||30.108|78.293|5.5|66
Kungur|RU||57.414|56.972|5|66
Kituku|CD||-7.582|30.206|2|66
Castelldefels|ES||41.278|1.97|1|66
Goyerkāta|IN||26.7|89.026|5.5|66
Klintsy|RU||52.76|32.239|3|66
Tōgane|JP||35.55|140.367|9|66
Tangxiang|CN||29.702|105.724|8|66
Neryungri|RU||56.658|124.725|9|66
Huinan|CN||42.623|126.261|8|66
Bayonne|US|NJ|40.669|-74.114|-5|66
Brixton|GB||51.466|-0.107|0|66
Hounslow|GB||51.468|-0.361|0|66
Besbes|DZ||36.702|7.847|1|66
Eagan|US|MN|44.804|-93.167|-6|66
Beimeng|CN||36.604|119.496|8|66
Leninogorsk|RU||54.597|52.451|3|66
Cataguases|BR||-21.389|-42.697|-3|66
Bergen op Zoom|NL||51.495|4.292|1|66
Delray Beach|US|FL|26.461|-80.073|-5|66
Algueirão|PT||38.798|-9.344|0|66
Loures|PT||38.831|-9.168|0|66
Sosnovka|RU||60.017|30.35|3|66
Rajin|KP||42.256|130.283|9|66
Granby|CA||45.4|-72.732|-5|66
Marondera|ZW||-18.185|31.552|2|66
Gama|AO||-8.568|13.476|1|66
Luoyang|CN||24.959|118.683|8|66
Mandamarri|IN||18.965|79.475|5.5|66
Jesus Maria|PE||-12.07|-77.045|-5|66
Muling|CN||44.916|130.517|8|66
Viladecans|ES||41.314|2.014|1|66
Castellammare di Stabia|IT||40.702|14.487|1|66
Cheria|DZ||35.273|7.752|1|66
Kasungu|MW||-13.033|33.483|2|66
Huanren|CN||41.265|125.367|8|66
Qionghu|CN||28.841|112.355|8|66
I‘zāz|SY||36.587|37.046|3|66
Thái Hòa|VN||18.92|104.974|7|66
Camucuio|AO||-14.114|13.241|1|66
Gamping Lor|ID||-7.796|110.326|7|66
Nikki|BJ||9.94|3.211|1|66
Tanjong Malim|MY||3.681|101.52|8|66
Oued Lill|TN||36.834|10.041|1|66
Beruniy|UZ||41.691|60.752|5|66
Huanan|CN||46.236|130.546|8|66
Tissemsilt|DZ||35.607|1.811|1|66
Wamena|ID||-4.096|138.948|9|66
Gukovo|RU||48.051|39.93|3|66
Sagunto|ES||39.683|-0.267|1|66
Morón|CU||22.109|-78.627|-5|66
Liberdade|BR||-23.563|-46.632|-3|66
Puliyankudi|IN||9.175|77.398|5.5|66
Zamość|PL||50.723|23.252|1|66
Xiaolingwei|CN||32.032|118.854|8|66
Ambilobe|MG||-13.2|49.05|3|66
Johnson City|US|TN|36.313|-82.353|-5|66
Kitamoto|JP||36.033|139.538|9|66
Gwa|MM||17.594|94.58|6.5|66
Ţurayf|SA||31.672|38.663|3|66
Calapan|PH||13.412|121.18|8|66
Johor Jaya|MY||1.539|103.809|8|66
Kherson|UA||46.637|32.615|2|66
Ganshui|CN||28.742|106.711|8|66
Dale City|US|VA|38.637|-77.311|-5|66
Namyang-nodongjagu|KP||42.954|129.857|9|66
Silvan|TR||38.137|41.008|3|66
Lesosibirsk|RU||58.235|92.484|7|66
Cedar Park|US|TX|30.505|-97.82|-6|66
Jablah|SY||35.362|35.928|3|66
Waterfront Communities-The Island|CA||43.634|-79.377|-5|66
Niitsu-honchō|JP||37.8|139.122|9|66
Lahat|ID||-3.785|103.543|7|66
Tanabe|JP||34.822|135.766|9|66
Rotorua|NZ||-38.139|176.245|12|66
Duramē|ET||7.233|37.883|3|66
Itapetinga|BR||-15.249|-40.248|-3|66
Yaoji|CN||34.067|117.817|8|66
Qiantang|CN||30.184|106.317|8|66
Vilanova i la Geltrú|ES||41.224|1.725|1|66
Mengyin|CN||35.707|117.926|8|66
Parkchester|US|NY|40.839|-73.86|-5|66
Palín|GT||14.404|-90.697|-6|66
Lichtenburg|ZA||-26.152|26.16|2|66
Tatabánya|HU||47.592|18.381|1|66
Atascocita|US|TX|29.999|-95.177|-6|66
Jietou|CN||25.427|98.653|8|66
Saint Cloud|US|MN|45.561|-94.162|-6|66
Ellicott City|US|MD|39.267|-76.798|-5|66
Xiangcheng|CN||33.854|113.487|8|66
Palāsa|IN||18.773|84.41|5.5|66
Bayiji|CN||34.267|117.683|8|66
Finchley|GB||51.601|-0.195|0|66
Laguna Niguel|US|CA|33.523|-117.708|-8|66
Polewali|ID||-3.432|119.344|8|66
Chegutu|ZW||-18.13|30.141|2|66
Myŏngch’ŏn|KP||41.071|129.429|9|66
Saint Charles|US|MO|38.784|-90.481|-6|66
Harlingen|US|TX|26.191|-97.696|-6|66
Shangkou|CN||36.966|118.883|8|66
Polevskoy|RU||56.442|60.188|5|66
Pavia|IT||45.192|9.159|1|66
Montenegro|BR||-29.689|-51.461|-3|66
Maués|BR||-3.384|-57.719|-4|66
Ligezhuang|CN||36.358|120.143|8|66
Mitoyo|JP||34.211|133.675|9|66
Gohāna|IN||29.138|76.702|5.5|66
Pulivendla|IN||14.421|78.225|5.5|66
Từ Sơn|VN||21.1|105.967|7|66
Wrexham|GB||53.047|-2.991|0|66
Quwaysinā|EG||30.565|31.158|2|66
Chengalpattu|IN||12.692|79.977|5.5|66
Dashitou|CN||43.307|128.511|8|66
Rovaniemi|FI||66.499|25.689|2|66
San Ildefonso|PH||15.081|120.941|8|66
San Miguel|PH||15.142|120.976|8|66
Huanghua|CN||35.889|119.458|8|66
Kędzierzyn-Koźle|PL||50.35|18.226|1|66
Tulcea|RO||45.179|28.805|2|66
Qingyang|CN||37.496|121.258|8|66
Wadgaon Kolhati|IN||19.843|75.236|5.5|66
Babu|CN||24.417|111.517|8|66
Souq Sebt Oulad Nemma|MA||32.297|-6.703|1|66
Barreirinhas|BR||-2.756|-42.826|-3|66
Chivilcoy|AR||-34.897|-60.019|-3|66
Lādnūn|IN||27.653|74.4|5.5|66
Ioánnina|GR||39.663|20.852|2|66
Wufeng|TW||24.064|120.698|8|66
Fleetwood|CA||49.167|-122.8|-8|66
Bom Jesus da Lapa|BR||-13.255|-43.418|-3|66
Nūrābād|IR||34.073|47.972|3.5|66
Korba|TN||36.579|10.859|1|66
Basirpur|PK||30.578|73.839|5|66
Piripiri|BR||-4.273|-41.777|-3|66
Yebaishou|CN||41.398|119.641|8|66
Huaiyuan Chengguanzhen|CN||32.959|117.166|8|66
San Clemente|US|CA|33.427|-117.612|-8|66
West Lynchburg|US|VA|37.403|-79.178|-5|66
Iganga|UG||0.609|33.469|3|66
Al Manşūrah|QA||25.268|51.532|3|65
Middletown|US|NJ|40.394|-74.117|-5|65
Burām|SD||10.858|25.159|2|65
Dār Kulayb|BH||26.069|50.504|3|65
Afgooye|SO||2.138|45.121|3|65
Torremolinos|ES||36.62|-4.5|1|65
Sattahip|TH||12.666|100.902|7|65
Sokhumi|GE||43.007|40.989|3|65
Supaul|IN||26.115|86.595|5.5|65
Ellesmere Port Town|GB||53.279|-2.901|0|65
Narok|KE||-1.081|35.871|3|65
Fort Garry South|CA||49.792|-97.164|-6|65
São Félix do Xingu|BR||-6.645|-51.995|-3|65
Fīrūzābād|IR||28.845|52.572|3.5|65
Framingham Center|US|MA|42.297|-71.437|-5|65
Xincheng|CN||33.633|115.183|8|65
Itapoã|BR||-15.749|-47.769|-3|65
Colmar|FR||48.081|7.356|1|65
Ārān Bīdgol|IR||34.058|51.483|3.5|65
Głogów|PL||51.664|16.084|1|65
Tendō|JP||38.354|140.37|9|65
Torquay|GB||50.462|-3.525|0|65
Bāqershahr|IR||35.532|51.405|3.5|65
Bianzhuang|CN||34.849|118.045|8|65
Pankow|DE||52.569|13.402|1|65
Aïn M’Lila|DZ||36.037|6.572|1|65
Meleuz|RU||52.965|55.933|5|65
Ban Khoan|LA||20.35|100.09|7|65
Tultepec|MX||19.685|-99.128|-6|65
Suyangshan|CN||34.393|117.756|8|65
Kumertau|RU||52.765|55.788|5|65
Gangārāmpur|IN||25.401|88.53|5.5|65
Ramanathapuram|IN||9.372|78.831|5.5|65
Herten|DE||51.596|7.144|1|65
Jagraon|IN||30.788|75.474|5.5|65
Schenectady|US|NY|42.814|-73.94|-5|65
Perai|MY||5.383|100.383|8|65
Urgut Shahri|UZ||39.419|67.261|5|65
Sinnar|IN||19.845|73.999|5.5|65
Hepingjie|CN||42.06|126.916|8|65
Salamá|GT||15.102|-90.319|-6|65
Bairro Militar|GW||11.875|-15.616|0|65
Kopargaon|IN||19.882|74.476|5.5|65
Skhirate|MA||33.853|-7.032|1|65
Acaraú|BR||-2.886|-40.12|-3|65
Nioko I|BF||12.395|-1.439|0|65
Tulungagung|ID||-8.066|111.903|7|65
Liuxin|CN||34.369|117.115|8|65
Capelle aan den IJssel|NL||51.929|4.578|1|65
Gushikawa|JP||26.359|127.867|9|65
Ouricuri|BR||-7.883|-40.082|-3|65
Caoqiao|CN||34.34|118.11|8|65
Manhiça|MZ||-25.402|32.807|2|65
Alīpur Duār|IN||26.483|89.523|5.5|65
Belize City|BZ||17.5|-88.198|-6|65
Lala Musa|PK||32.701|73.957|5|65
Slavyansk-na-Kubani|RU||45.251|38.121|3|65
Longshan|CN||24.601|98.704|8|65
Craigieburn|AU||-37.6|144.95|10|65
Irpin|UA||50.522|30.24|2|65
Villa de Vallecas|ES||40.367|-3.601|1|65
Januária|BR||-15.479|-44.365|-3|65
Fengrun|CN||39.827|118.138|8|65
Pinheiros|BR||-23.567|-46.692|-3|65
Cheyenne|US|WY|41.14|-104.82|-7|65
Lalmonirhat|BD||25.917|89.446|6|65
Aquiraz|BR||-3.901|-38.391|-3|65
Tandur|IN||17.248|77.577|5.5|65
Ambarawa|ID||-7.263|110.397|7|65
Ouezzane|MA||34.796|-5.578|1|65
Kalush|UA||49.024|24.372|2|65
Villasis|PH||15.902|120.588|8|65
Estância|BR||-11.268|-37.438|-3|65
Itaberaba|BR||-12.527|-40.307|-3|65
Broomfield|US|CO|39.921|-105.087|-7|65
Ames|US|IA|42.035|-93.62|-6|65
Park Slope|US|NY|40.67|-73.986|-5|65
Shawnee|US|KS|39.042|-94.72|-6|65
Mecheria|DZ||33.545|-0.281|1|65
Kunyang|CN||27.666|120.566|8|65
Bāzār-e Yakāwlang|AF||34.735|66.974|4.5|65
Bāzārak|AF||35.313|69.515|4.5|65
Ganda|AO||-13.016|14.635|1|65
Patuakhali|BD||22.368|90.346|6|65
Cricklewood|GB||51.557|-0.215|0|65
Wrzeszcz|PL||54.376|18.608|1|65
King Faisal Military City|SA||28.45|45.967|3|65
Reseda|US|CA|34.201|-118.536|-8|65
Itauguá|PY||-25.393|-57.354|-3|65
Guildford|CA||49.192|-122.8|-8|65
Pampatar|VE||11.001|-63.793|-4|65
Conway|US|AR|35.089|-92.442|-6|65
Embu|KE||-0.54|37.457|3|65
Sumusţā al Waqf|EG||28.921|30.854|2|65
Tianzhuang|CN||36.796|119.737|8|65
Villa del Rosario|CO||7.834|-72.474|-5|65
East Orange|US|NJ|40.767|-74.205|-5|65
Khulm|AF||36.697|67.698|4.5|65
Gitega|BI||-3.427|29.925|2|65
Sodegaura|JP||35.414|140.021|9|65
Bodītī|ET||6.967|37.867|3|65
Busia|UG||0.466|34.092|3|65
Oas|PH||13.259|123.496|8|65
Kolonnawa|LK||6.933|79.885|5.5|65
Azul|AR||-36.778|-59.858|-3|65
Loughborough|GB||52.767|-1.2|0|65
Herford|DE||52.115|8.673|1|65
Lingao|CN||19.909|109.687|8|65
Hita|JP||33.321|130.941|9|65
Portage Park|US|IL|41.958|-87.765|-6|65
Igarapé Miri|BR||-1.975|-48.96|-3|65
Tongaat|ZA||-29.574|31.116|2|65
Skokie|US|IL|42.033|-87.733|-6|65
Shikang|CN||21.767|109.317|8|65
Bezerros|BR||-8.233|-35.797|-3|65
Massa|IT||44.035|10.139|1|65
Grevenbroich|DE||51.091|6.583|1|65
Čair|MK||42.015|21.441|1|65
Tecate|MX||32.566|-116.632|-8|65
Valverde|ES||40.5|-3.679|1|65
Dishnā|EG||26.122|32.467|2|65
Rechytsa|BY||52.362|30.392|3|65
Khatauli|IN||29.278|77.733|5.5|65
Weimar|DE||50.98|11.329|1|65
Bertioga|BR||-23.854|-46.139|-3|65
Hwawŏn|KR||35.802|128.501|9|65
Fenggang|CN||27.546|116.215|8|65
Vīrarāghavapuram|IN||13.073|80.108|5.5|65
Ahlat|TR||38.749|42.48|3|65
Asahi|JP||35.717|140.65|9|65
West Bloomfield Township|US|MI|42.569|-83.384|-5|65
Tamarac|US|FL|26.213|-80.25|-5|65
Yendi|GH||9.443|-0.01|0|65
Monte Mor|BR||-22.947|-47.316|-3|65
Siuri|IN||23.908|87.528|5.5|65
Rāipur|BD||23.039|90.768|6|65
Itaitinga|BR||-3.969|-38.528|-3|65
Meulaboh|ID||4.144|96.127|7|65
Dondo|AO||-9.685|14.428|1|65
Dondo|AO||-9.05|15.317|1|65
Malanville|BJ||11.868|3.383|1|65
Usta Muhammad|PK||28.177|68.044|5|65
Youngstown|US|OH|41.1|-80.65|-5|65
Taunton|GB||51.015|-3.103|0|65
Tomigusuku|JP||26.186|127.682|9|65
Talavera|PH||15.588|120.919|8|65
Chacao|VE||10.496|-66.854|-4|65
Guasdualito|VE||7.242|-70.732|-4|65
Crotone|IT||39.081|17.128|1|65
Lodi|US|CA|38.13|-121.272|-8|65
La Línea de la Concepción|ES||36.168|-5.348|1|65
North Hollywood|US|CA|34.172|-118.379|-8|65
Picheng|CN||34.467|117.967|8|65
Greenville|US|SC|34.853|-82.394|-5|65
Renzhao|CN||36.639|120.204|8|65
Kotikawatta|LK||6.927|79.909|5.5|65
Haskovo|BG||41.934|25.556|2|65
Puerto Madryn|AR||-42.768|-65.038|-3|65
Fujioka|JP||36.246|139.072|9|65
Muncar|ID||-8.433|114.333|7|65
Bīna|IN||24.172|78.188|5.5|65
Koboko|UG||3.414|30.96|3|64
Pālitāna|IN||21.525|71.823|5.5|64
Taman Senawang Indah|MY||2.691|101.989|8|64
Changli|CN||39.706|119.16|8|64
Yanagawa|JP||33.167|130.4|9|64
Afragola|IT||40.923|14.309|1|64
Preaek Prasab|KH||12.354|106.036|7|64
Akşehir|TR||38.358|31.416|3|64
Sahuayo de Morelos|MX||20.057|-102.716|-6|64
Celina|US|TX|33.325|-96.784|-6|64
Chaumu|IN||27.17|75.722|5.5|64
Bandar Seri Begawan|BN||4.89|114.94|8|64
Kaihua|CN||23.369|104.277|8|64
Yunmeng Chengguanzhen|CN||31.063|113.765|8|64
Tikhoretsk|RU||45.853|40.119|3|64
Gelang Patah|MY||1.448|103.587|8|64
Bantul|ID||-7.888|110.329|7|64
Waterlooville|GB||50.881|-1.03|0|64
Yangzhou|CN||33.222|107.543|8|64
Sandefjord|NO||59.131|10.217|1|64
Imaichi|JP||36.717|139.683|9|64
Rossosh’|RU||51.121|38.512|3|64
Maison Blanche|FR||48.826|2.351|1|64
Gimbi|ET||9.17|35.835|3|64
Sheptytskyi|UA||50.394|24.239|2|64
Tamana|JP||32.947|130.574|9|64
Enrique B. Magalona|PH||10.879|122.977|8|64
Kaposvár|HU||46.367|17.8|1|64
Mansfield|US|TX|32.563|-97.142|-6|64
Hālol|IN||22.503|73.472|5.5|64
T’aet’an-ŭp|KP||38.088|125.298|9|64
Taloqan|AF||36.736|69.535|4.5|64
Ongjin|KP||37.935|125.362|9|64
Punta Alta|AR||-38.88|-62.075|-3|64
Kodār|IN||16.998|79.966|5.5|64
Tuapse|RU||44.101|39.083|3|64
Alba Iulia|RO||46.067|23.583|2|64
Kerpen|DE||50.87|6.697|1|64
Skanes|TN||35.775|10.795|1|64
Santa Cruz|US|CA|36.974|-122.031|-8|64
Pico Rivera|US|CA|33.983|-118.097|-8|64
Bāngarda Chhota|IN||22.744|75.814|5.5|64
Tshela|CD||-4.997|12.948|1|64
Madera|US|CA|36.961|-120.061|-8|64
Vacaria|BR||-28.512|-50.934|-3|64
Qinggang|CN||46.698|126.092|8|64
Uga|NG||5.936|7.079|1|64
Fria|GN||10.367|-13.583|0|64
Tādepalle|IN||16.483|80.6|5.5|64
Koulikoro|ML||12.863|-7.56|0|64
Tirupattur|IN||12.492|78.568|5.5|64
Janesville|US|WI|42.683|-89.019|-6|64
Surubim|BR||-7.833|-35.755|-3|64
Ali Mendjeli|DZ||36.246|6.567|1|64
Boryspil|UA||50.351|30.953|2|64
West Des Moines|US|IA|41.577|-93.711|-6|64
Villa Elisa|PY||-25.368|-57.593|-3|64
Aleksandrov|RU||56.397|38.714|3|64
Narutochō-mitsuishi|JP||34.199|134.609|9|64
Santiago|PE||-13.527|-71.984|-5|64
Sibi|PK||29.543|67.877|5|64
Molina de Segura|ES||38.055|-1.208|1|64
Ihnāsīyah|EG||29.093|31.02|2|64
Mutengene|CM||4.091|9.314|1|64
Chinnachowk|IN||14.475|78.835|5.5|64
Bishnupur|IN||23.074|87.32|5.5|64
Paterna|ES||39.503|-0.441|1|64
Āmūr|IN||18.793|78.277|5.5|64
Palaió Fáliro|GR||37.928|23.701|2|64
Wik’ro|ET||13.795|39.603|3|64
Kotlovka|RU||55.659|37.604|3|64
Polomolok|PH||6.222|125.064|8|64
Ensenada|AR||-34.861|-57.912|-3|64
Baheri|IN||28.774|79.497|5.5|64
Nawalgarh|IN||27.852|75.274|5.5|64
Tupã|BR||-21.935|-50.514|-3|64
Paranoá|BR||-15.776|-47.781|-3|64
Montebello|US|CA|34.009|-118.105|-8|64
Ānaiyūr|IN||9.962|78.112|5.5|64
Kunnamkulam|IN||10.647|76.067|5.5|64
Tulangan Utara|ID||-7.474|112.65|7|64
Bognor Regis|GB||50.782|-0.68|0|64
Ambanja|MG||-13.669|48.453|3|64
Colón|CU||22.721|-80.904|-5|64
Rāghogarh|IN||24.443|77.198|5.5|64
San Antonio de Los Altos|VE||10.389|-66.952|-4|64
Tohāna|IN||29.713|75.904|5.5|64
Kangar|MY||6.441|100.199|8|64
Valence|FR||44.926|4.91|1|64
Newtownabbey|GB||54.66|-5.909|0|64
Cosenza|IT||39.299|16.253|1|64
Quimper|FR||47.996|-4.098|1|64
Pateros|PH||14.539|121.073|8|64
San Pedro de Copán|HN||14.617|-88.867|-6|64
Thành Phố Uông Bí|VN||21.034|106.77|7|64
Dengbu|CN||28.208|116.817|8|64
Pindi Gheb|PK||33.241|72.265|5|64
Machakos|KE||-1.522|37.265|3|64
Kulai|MY||1.656|103.603|8|64
Fulda|DE||50.552|9.675|1|64
Yangcun|CN||39.364|117.06|8|64
Zhicheng|CN||31.008|119.909|8|64
Shendi|SD||16.692|33.434|2|64
Magong|TW||23.565|119.586|8|64
Mpika|ZM||-11.834|31.453|2|64
Boké|GN||10.932|-14.291|0|64
Georgetown|US|TX|30.633|-97.677|-6|64
Mangai|CD||-4.023|19.534|1|64
As Safīrah|SY||36.077|37.373|3|64
Lulou|CN||34.717|116.767|8|64
Hull|CA||45.428|-75.711|-5|64
‘Alemaya|ET||9.393|42.01|3|64
Bongor|TD||10.281|15.374|1|64
Kanchanaburi|TH||14.004|99.548|7|64
Jatani|IN||20.16|85.707|5.5|64
Chokwé|MZ||-24.533|32.983|2|64
Alpharetta|US|GA|34.075|-84.294|-5|64
Fujiidera|JP||34.568|135.597|9|64
Arni|IN||12.668|79.285|5.5|64
Genk|BE||50.965|5.501|1|64
Shimodate|JP||36.3|139.983|9|64
Yambol|BG||42.482|26.5|2|64
Chik Ballāpur|IN||13.435|77.728|5.5|64
Kilju|KP||40.964|129.328|9|64
Lorain|US|OH|41.453|-82.182|-5|64
Baihecun|CN||22.113|107.236|8|64
Dédougou|BF||12.464|-3.461|0|64
Bowling Green|US|KY|36.99|-86.444|-6|64
Nong Khai|TH||17.878|102.742|7|64
Guanyin|CN||29.099|104.394|8|64
Flatlands|US|NY|40.621|-73.935|-5|64
Dundalk|US|MD|39.251|-76.521|-5|64
Capão da Canoa|BR||-29.746|-50.01|-3|64
New Halfa|SD||15.33|35.599|2|64
Dormagen|DE||51.097|6.832|1|64
Zarechnyy|RU||53.204|45.192|3|64
Užice|RS||43.859|19.849|1|64
Buckley|GB||53.167|-3.083|0|64
Mabai|CN||23.013|104.451|8|64
Benevides|BR||-1.361|-48.245|-3|64
Leszno|PL||51.84|16.575|1|64
Bergheim|DE||50.956|6.64|1|64
Nago|JP||26.615|127.985|9|64
El Mgarsa|TN||33.817|10.992|1|64
Ganta|LR||7.235|-8.984|0|64
Jelutong|MY||5.39|100.319|8|64
Samut Sakhon|TH||13.548|100.274|7|63
Eden Prairie|US|MN|44.855|-93.471|-6|63
Jitra|MY||6.268|100.422|8|63
Slatina|RO||44.433|24.367|2|63
North Bergen|US|NJ|40.804|-74.012|-5|63
Zayed City|AE||23.654|53.705|4|63
Pittwater|AU||-33.666|151.302|10|63
Most|CZ||50.503|13.636|1|63
Korydallós|GR||37.985|23.647|2|63
Great Yarmouth|GB||52.608|1.731|0|63
Buin|CL||-33.733|-70.743|-4|63
El Prat de Llobregat|ES||41.328|2.095|1|63
Nanlong|CN||31.353|106.063|8|63
Mitcham|GB||51.403|-0.168|0|63
Dhubri|IN||26.019|89.986|5.5|63
Florence-Graham|US|CA|33.968|-118.244|-8|63
Youxi|CN||29.209|106.144|8|63
Waltham|US|MA|42.376|-71.236|-5|63
Borsad|IN||22.408|72.898|5.5|63
Budapest XX. kerület|HU||47.437|19.101|1|63
Feltham|GB||51.446|-0.414|0|63
Siddharthanagar|NP||27.5|83.45|5.75|63
Garbsen|DE||52.414|9.59|1|63
Zagné|CI||6.21|-7.483|0|63
Pavlovo|RU||55.969|43.091|3|63
Mirassol|BR||-20.819|-49.521|-3|63
Margate|GB||51.381|1.386|0|63
Githunguri|KE||-1.058|36.776|3|63
Githunguri|KE||-1.3|36.99|3|63
Kenge|CD||-5.765|13.657|1|63
Xiazhuang|CN||34.916|118.639|8|63
Mercedes|AR||-34.651|-59.431|-3|63
West Hartford|US|CT|41.762|-72.742|-5|63
Kelaa Kebira|TN||35.873|10.537|1|63
Ōjima|JP||35.689|139.833|9|63
Mila|DZ||36.45|6.264|1|63
Padre Hurtado|CL||-33.568|-70.806|-4|63
Põhja-Tallinn|EE||59.449|24.698|2|63
Cajazeiras|BR||-6.89|-38.555|-3|63
Buduburam|GH||5.523|-0.477|0|63
Gorno-Altaysk|RU||51.961|85.919|7|63
Changcheng|CN||36.091|119.452|8|63
Shanwang|CN||36.545|118.711|8|63
Lugano|CH||46.01|8.96|1|63
Gadwāl|IN||16.235|77.796|5.5|63
Kuşadası|TR||37.86|27.257|3|63
Tetovo|MK||42.01|20.971|1|63
Hod HaSharon|IL||32.159|34.893|2|63
Żory|PL||50.045|18.701|1|63
Godean|ID||-7.77|110.294|7|63
Rogers|US|AR|36.332|-94.119|-6|63
Medicine Hat|CA||50.039|-110.677|-7|63
Lushnjë|AL||40.942|19.705|1|63
Qurayyāt|OM||23.263|58.92|4|63
Fredericton|CA||45.945|-66.666|-4|63
Pidugurālla|IN||16.479|79.886|5.5|63
Melipilla|CL||-33.689|-71.215|-4|63
Novaya Balakhna|RU||56.49|43.601|3|63
Limón|CR||9.991|-83.036|-6|63
Collado-Villalba|ES||40.635|-4.005|1|63
Botou|CN||38.074|116.567|8|63
Orion|PH||14.621|120.582|8|63
Uiwang|KR||37.365|126.948|9|63
Vaslui|RO||46.633|27.733|2|63
Carol City|US|FL|25.941|-80.246|-5|63
Pubal|KR||37.292|127.508|9|63
Agnibilékrou|CI||7.131|-3.204|0|63
Liuku|CN||25.851|98.856|8|63
Los Andes|CL||-32.834|-70.598|-4|63
Florida|CU||21.526|-78.226|-5|63
Kélibia|TN||36.848|11.094|1|63
Baoqing|CN||46.325|132.19|8|63
Urla|TR||38.323|26.764|3|63
Horad Zhodzina|BY||54.099|28.333|3|63
Nkwerre|NG||5.759|7.104|1|63
Mong Kok|HK||22.319|114.171|8|63
Al Bājūr|EG||30.43|31.037|2|63
Shizhai|CN||34.806|116.639|8|63
Halton Hills|CA||43.64|-79.931|-5|63
Encinitas|US|CA|33.037|-117.292|-8|63
Sheikhpura|IN||25.14|85.841|5.5|63
Jinggou|CN||36.282|119.552|8|63
Māhdāsht|IR||35.728|50.813|3.5|63
Auchi|NG||7.068|6.264|1|63
Bełchatów|PL||51.369|19.357|1|63
Graaff Reinet|ZA||-32.252|24.531|2|63
Campo Bom|BR||-29.679|-51.053|-3|63
Sirsi|IN||14.621|74.836|5.5|63
Nipāni|IN||16.399|74.383|5.5|63
Sorgun|TR||39.81|35.186|3|63
Fanlou|CN||34.481|116.852|8|63
Nasugbu|PH||14.067|120.632|8|63
Brighouse-City Centre|CA||49.167|-123.133|-8|63
Pueblo Nuevo|ES||40.426|-3.635|1|63
Kannur|IN||11.868|75.358|5.5|63
East Village|US|NY|40.729|-73.987|-5|63
Tagajō-shi|JP||38.3|141.0|9|63
Butare|RW||-2.597|29.739|2|63
Trnava|SK||48.378|17.586|1|63
Randers|DK||56.461|10.036|1|63
Moknine|TN||35.633|10.9|1|63
Caltanissetta|IT||37.49|14.062|1|63
Ashford|GB||51.146|0.874|0|63
Haverhill|US|MA|42.776|-71.077|-5|63
Changle|CN||21.833|109.417|8|63
Sumbawa Besar|ID||-8.493|117.42|8|63
Gus’-Khrustal’nyy|RU||55.612|40.65|3|63
Pesqueira|BR||-8.358|-36.696|-3|63
Bāri|IN||26.647|77.616|5.5|63
Jupiter|US|FL|26.934|-80.094|-5|63
Nokha|IN||27.562|73.471|5.5|63
Santa Lucía|AR||-31.541|-68.498|-3|63
Dovzhansk|UA||48.076|39.647|2|63
Puerto Peñasco|MX||31.317|-113.538|-7|63
Buynaksk|RU||42.818|47.127|3|63
Tiquipaya|BO||-17.338|-66.216|-4|63
Icó|BR||-6.401|-38.862|-3|63
Semporna|MY||4.482|118.611|8|63
Çubuk|TR||40.239|33.032|3|63
Krasnoturinsk|RU||59.767|60.209|5|63
Council Bluffs|US|IA|41.262|-95.861|-6|63
Phitsanulok|TH||16.825|100.259|7|63
Belebey|RU||54.108|54.117|5|63
Pedro Leopoldo|BR||-19.618|-44.043|-3|63
Nyunzu|CD||-5.956|28.016|2|63
Wellington|US|FL|26.659|-80.241|-5|63
Sale|GB||53.425|-2.324|0|63
Vinukonda|IN||16.053|79.74|5.5|63
Tonypandy|GB||51.622|-3.455|0|63
Miaojie|CN||25.312|100.28|8|63
Kaitong|CN||44.809|123.081|8|63
West Coon Rapids|US|MN|45.16|-93.35|-6|63
Colón|VE||8.031|-72.261|-4|63
Portel|BR||-1.936|-50.821|-3|63
Zhangjiachuan|CN||34.988|106.209|8|62
Drancy|FR||48.926|2.445|1|62
Pingnan|CN||23.542|110.389|8|62
Acton|GB||51.509|-0.276|0|62
Phalia|PK||32.431|73.579|5|62
Kosong|KR||38.379|128.468|9|62
Ntoum|GA||0.391|9.761|1|62
Shiroi|JP||35.8|140.067|9|62
North Miami|US|FL|25.89|-80.187|-5|62
Pervomaysk|UA||48.045|30.848|2|62
Noisy-le-Grand|FR||48.85|2.563|1|62
Fochville|ZA||-26.489|27.494|2|62
Renukūt|IN||24.216|83.036|5.5|62
Mohammadia|DZ||35.589|0.069|1|62
Érd|HU||47.395|18.914|1|62
Hamilton|US|OH|39.4|-84.561|-5|62
Dêqên|CN||29.962|90.719|8|62
Villeneuve-d'Ascq|FR||50.617|3.167|1|62
San Francisco Tesistán|MX||20.797|-103.477|-6|62
Songyang|CN||34.455|113.032|8|62
Salgueiro|BR||-8.074|-39.119|-3|62
Grao de Murviedro|ES||39.642|-0.239|1|62
Yucheng|CN||34.929|116.465|8|62
Benslimane|MA||33.616|-7.122|1|62
North Port|US|FL|27.044|-82.236|-5|62
Marechal Deodoro|BR||-9.71|-35.895|-3|62
La Seyne-sur-Mer|FR||43.103|5.878|1|62
Camocim|BR||-2.902|-40.841|-3|62
Shuikou|CN||23.984|115.896|8|62
Tulare|US|CA|36.208|-119.347|-8|62
Ras Tanura|SA||26.707|50.067|3|62
Humaitá|BR||-7.517|-63.031|-4|62
Kogon Shahri|UZ||39.727|64.555|5|62
Nagari|IN||13.321|79.586|5.5|62
Escada|BR||-8.359|-35.224|-3|62
Abepura|ID||-2.596|140.632|9|62
Sopron|HU||47.685|16.59|1|62
Rzhev|RU||56.263|34.329|3|62
Coon Rapids|US|MN|45.12|-93.288|-6|62
Berat|AL||40.706|19.952|1|62
Camaquã|BR||-30.851|-51.812|-3|62
Chistopol’|RU||55.366|50.644|3|62
Holosiyiv|UA||50.344|30.552|2|62
Shulyavka|UA||50.454|30.453|2|62
Asaka|UZ||40.642|72.239|5|62
Levallois-Perret|FR||48.894|2.289|1|62
Huaral|PE||-11.495|-77.208|-5|62
Inhulets|UA||47.73|33.252|2|62
Boituva|BR||-23.283|-47.672|-3|62
Viareggio|IT||43.867|10.25|1|62
Nioki|CD||-2.72|17.69|1|62
Chidambaram|IN||11.399|79.691|5.5|62
Tanba|JP||35.16|135.039|9|62
Tinongan|PH||10.215|123.035|8|62
Zarechnyy|RU||53.133|46.583|3|62
Millcreek|US|UT|40.687|-111.875|-7|62
Shuangyang|CN||43.523|125.659|8|62
Nianzishan|CN||47.513|122.888|8|62
La Habra|US|CA|33.932|-117.946|-8|62
Blaine|US|MN|45.161|-93.235|-6|62
Dabwāli|IN||29.949|74.738|5.5|62
Sibsāgar|IN||26.984|94.638|5.5|62
Asakusa|JP||35.717|139.796|9|62
Narwāna|IN||29.599|76.119|5.5|62
Yangambi|CD||0.768|24.44|2|62
Tikhvin|RU||59.639|33.526|3|62
Sagua la Grande|CU||22.806|-80.074|-5|62
Auburn|US|AL|32.61|-85.481|-6|62
Minglanilla|PH||10.245|123.796|8|62
Okha|IN||22.468|69.07|5.5|62
Kiffa|MR||16.621|-11.402|0|62
Pingyin|CN||36.283|116.445|8|62
Lār|IR||27.683|54.342|3.5|62
Floriano|BR||-6.767|-43.023|-3|62
Sanghar|PK||26.047|68.949|5|62
Korogwe|TZ||-5.15|38.483|3|62
Downtown Vancouver|CA||49.283|-123.119|-8|62
Nova Odessa|BR||-22.777|-47.296|-3|62
Łomża|PL||53.178|22.059|1|62
Bin Xian|CN||45.743|127.461|8|62
Kempas|MY||1.549|103.697|8|62
Angyalföld|HU||47.548|19.08|1|62
Meshkīn Dasht|IR||35.75|50.944|3.5|62
Qingshuping|CN||27.381|112.021|8|62
Mīzan Teferī|ET||6.999|35.589|3|62
Erzsébetváros|HU||47.502|19.072|1|62
Nani Daman|IN||20.414|72.832|5.5|62
Seremban 2|MY||2.69|101.908|8|62
Smederevo|RS||44.664|20.928|1|62
Rossosh’|RU||50.196|39.566|3|62
gorod Solnetchnogorsk|RU||56.186|36.976|3|62
Irun|ES||43.339|-1.789|1|62
Lake Elsinore|US|CA|33.668|-117.327|-8|62
Zhaobaoshan|CN||29.97|121.688|8|62
Hushitai|CN||41.942|123.503|8|62
Petrodvorets|RU||59.896|29.801|3|62
Kuchāman|IN||27.147|74.857|5.5|62
Miyoshi|JP||35.09|137.09|9|62
Nīmbāhera|IN||24.622|74.68|5.5|62
Labinsk|RU||44.636|40.736|3|62
Tenkodogo|BF||11.784|-0.372|0|62
Zhangji|CN||34.138|117.376|8|62
Marseille 14|FR||43.344|5.38|1|62
Picpus|FR||48.843|2.4|1|62
Maputsoe|LS||-28.887|27.899|2|62
Asker|NO||59.833|10.437|1|62
Huoqiu Chengguanzhen|CN||32.355|116.294|8|62
Mudu|CN||31.256|120.519|8|62
Zalaegerszeg|HU||46.837|16.844|1|62
Fengyi|CN||25.584|100.312|8|62
Nandu|CN||22.852|110.823|8|62
Pisco|PE||-13.71|-76.205|-5|62
Siddhapur|IN||23.918|72.372|5.5|62
Bāmyān|AF||34.822|67.827|4.5|62
Longfeng|CN||30.388|109.507|8|62
Taoluo|CN||35.274|119.37|8|62
Bassar|TG||9.25|0.782|0|62
Moca|DO||19.393|-70.523|-4|62
Zamora|ES||41.506|-5.745|1|62
Iskitim|RU||54.643|83.304|7|62
Kiryat Gat|IL||31.61|34.764|2|62
Svetlogorsk|BY||52.633|29.739|3|62
Carazinho|BR||-28.284|-52.786|-3|62
Diphu|IN||25.843|93.431|5.5|62
Attur|IN||11.594|78.601|5.5|62
Darāw|EG||24.408|32.923|2|62
Beni Enzar|MA||35.26|-2.93|1|62
Revda|RU||56.802|59.938|5|62
Long Mỹ|VN||9.681|105.572|7|62
Kōshi|JP||32.893|130.776|9|62
Lobnya|RU||56.027|37.468|3|62
Yingshang Chengguanzhen|CN||32.629|116.27|8|62
Tempelhof|DE||52.467|13.4|1|62
San Andrés Tuxtla|MX||18.449|-95.213|-6|62
Carmichael|US|CA|38.617|-121.328|-8|62
Songkhla|TH||7.199|100.595|7|62
Kokstad|ZA||-30.547|29.424|2|62
Kampong Cham|KH||11.993|105.463|7|62
Scarborough|GB||54.28|-0.404|0|62
Rāyadrug|IN||14.7|76.852|5.5|62
Xiangzhou|CN||36.164|119.419|8|62
Yamato-Takada|JP||34.517|135.75|9|62
Rāth|IN||25.595|79.567|5.5|62
Ngozi|BI||-2.908|29.831|2|62
Al Shamkhah City|AE||24.393|54.708|4|62
Lakshmīpur|BD||22.944|90.83|6|62
Yangiyŭl|UZ||41.112|69.047|5|62
Yongning|CN||22.761|108.484|8|62
Wesel|DE||51.667|6.62|1|62
Penápolis|BR||-21.42|-50.078|-3|62
Vyksa|RU||55.321|42.174|3|62
Cortazar|MX||20.483|-100.964|-6|62
Tríkala|GR||39.555|21.768|2|62
Kolea|DZ||36.639|2.768|1|62
Chambéry|FR||45.566|5.921|1|62
Kolding|DK||55.49|9.472|1|62
Extremoz|BR||-5.706|-35.307|-3|62
Xinye|CN||32.529|112.365|8|62
Cheruvannur|IN||11.19|75.828|5.5|62
Budapest XIX. kerület|HU||47.453|19.149|1|62
Ad Dir‘īyah|SA||24.752|46.539|3|62
Dmitrov|RU||56.345|37.52|3|62
Ueno-ebisumachi|JP||34.759|136.131|9|62
Sibay|RU||52.718|58.667|5|62
Faqirwali|PK||29.468|73.035|5|62
Lishu|CN||43.307|124.334|8|62
Oroqen Zizhiqi|CN||50.567|123.717|8|62
Béja|TN||36.726|9.182|1|62
Taylor|US|MI|42.241|-83.27|-5|62
La Fría|VE||8.215|-72.249|-4|62
Alcoy|ES||38.705|-0.474|1|62
Cayenne|GF||4.938|-52.335|-3|62
Hasuda|JP||35.971|139.649|9|62
Gaya|NE||11.884|3.449|1|62
Xianju|CN||28.855|120.732|8|62
Aş Şaff|EG||29.565|31.281|2|62
Malaybalay|PH||8.158|125.128|8|62
Mora|CM||11.046|14.14|1|62
Porirua|NZ||-41.133|174.85|12|62
Vriddhāchalam|IN||11.518|79.324|5.5|61
Korosten|UA||50.951|28.639|2|61
Karlstad|SE||59.379|13.504|1|61
Nieuwegein|NL||52.029|5.081|1|61
Burnsville|US|MN|44.768|-93.278|-6|61
Andradina|BR||-20.896|-51.379|-3|61
Tamba|JP||35.175|135.031|9|61
Bārh|IN||25.483|85.709|5.5|61
Jianguang|CN||28.194|115.784|8|61
Monterey Park|US|CA|34.063|-118.123|-8|61
Widnes|GB||53.362|-2.734|0|61
Djibo|BF||14.099|-1.627|0|61
Euclides da Cunha|BR||-10.508|-39.016|-3|61
Kispest|HU||47.452|19.14|1|61
Issy-les-Moulineaux|FR||48.821|2.277|1|61
Morada Nova|BR||-5.107|-38.373|-3|61
Dongning|CN||44.084|131.118|8|61
Aketi|CD||2.739|23.783|2|61
Dashi|CN||30.094|106.222|8|61
Stryi|UA||49.261|23.848|2|61
Kempten (Allgäu)|DE||47.727|10.314|1|61
Mdiq|MA||35.683|-5.329|1|61
Abū Ḩummuş|EG||31.093|30.314|2|61
Castro Valley|US|CA|37.694|-122.086|-8|61
Mariana|BR||-20.378|-43.416|-3|61
Shāhāda|IN||21.545|74.471|5.5|61
Tunasan|PH||14.379|121.052|8|61
Sig|DZ||35.528|-0.194|1|61
San Salvador Tizatlalli|MX||19.26|-99.591|-6|61
Coroatá|BR||-4.13|-44.124|-3|61
Arrecife|ES||28.963|-13.548|0|61
Savona|IT||44.309|8.477|1|61
Mushie|CD||-3.017|16.922|1|61
Irvington|US|NJ|40.732|-74.235|-5|61
Sindelfingen|DE||48.7|9.017|1|61
Výronas|GR||37.961|23.753|2|61
Mojo|ET||8.587|39.121|3|61
Neuilly-sur-Seine|FR||48.885|2.27|1|61
Tianchang|CN||37.998|114.016|8|61
Mizusawa|JP||39.133|141.133|9|61
Dabra|IN||25.886|78.332|5.5|61
Veenendaal|NL||52.029|5.559|1|61
Mateare|NI||12.235|-86.428|-6|61
La Chorrera|PA||8.878|-79.78|-5|61
Kuroiso|JP||36.967|140.05|9|61
Tauá|BR||-6.003|-40.293|-3|61
Nova Mutum|BR||-13.829|-56.082|-4|61
Schwäbisch Gmünd|DE||48.799|9.798|1|61
Rocklin|US|CA|38.791|-121.236|-8|61
Slawi|ID||-6.982|109.141|7|61
Gaalkacyo|SO||6.77|47.431|3|61
Apatity|RU||67.583|33.413|3|61
Chichibu|JP||35.99|139.076|9|61
Kesennuma|JP||38.901|141.577|9|61
Caicó|BR||-6.458|-37.098|-3|61
Runcorn|GB||53.342|-2.731|0|61
Udumalaippettai|IN||10.588|77.248|5.5|61
Dembī Dolo|ET||8.533|34.8|3|61
Utica|US|NY|43.101|-75.233|-5|61
Gubat|PH||12.921|124.123|8|61
Dar Naim|MR||18.108|-15.927|0|61
Xifeng|CN||42.737|124.722|8|61
Datong|CN||32.621|117.063|8|61
Punta de Mata|VE||9.691|-63.609|-4|61
Horsens|DK||55.861|9.85|1|61
Banfield|AR||-34.746|-58.394|-3|61
Malden|US|MA|42.425|-71.066|-5|61
Biga|TR||40.228|27.242|3|61
Hashimoto|JP||34.317|135.617|9|61
National City|US|CA|32.678|-117.099|-8|61
Novoaltaysk|RU||53.414|83.941|7|61
Pecangaan|ID||-6.698|110.711|7|61
Bury|GB||53.6|-2.3|0|61
Dewsbury|GB||53.691|-1.629|0|61
Valjevo|RS||44.275|19.898|1|61
Nanhu|CN||35.488|119.346|8|61
Yicheng|CN||31.705|112.256|8|61
Svobodnyy|RU||51.375|128.14|9|61
Bangor|GB||54.661|-5.668|0|61
Ban Tha Kham|TH||13.637|100.441|7|61
Itoman|JP||26.126|127.669|9|61
Felege Neway|ET||6.3|36.883|3|61
Villa Poeta José Gálvez Barrenechea|PE||-12.213|-76.905|-5|61
Sal’sk|RU||46.475|41.542|3|61
Stupino|RU||54.897|38.068|3|61
Fier-Çifçi|AL||40.717|19.567|1|61
Nekā|IR||36.651|53.299|3.5|61
Parit|MY||4.483|100.917|8|61
Kampong Sidam|MY||5.533|100.567|8|61
Granollers|ES||41.608|2.288|1|61
Fano|IT||43.841|13.017|1|61
Financial District|US|NY|40.708|-74.009|-5|61
Chinch'ŏn|KR||36.857|127.443|9|61
Tiptūr|IN||13.256|76.478|5.5|61
Sahaswān|IN||28.072|78.751|5.5|61
Wanparti|IN||16.367|78.069|5.5|61
Zeist|NL||52.09|5.233|1|61
Sidi Bennour|MA||32.652|-8.428|1|61
Anuradhapura|LK||8.312|80.413|5.5|61
Tarnowskie Góry|PL||50.445|18.861|1|61
Xiema|CN||29.774|106.369|8|61
Buluan|PH||6.72|124.802|8|61
Grosseto|IT||42.763|11.109|1|61
Kırıkhan|TR||36.499|36.358|3|61
Soroti|UG||1.715|33.611|3|61
Yanliang|CN||34.659|109.229|8|61
União dos Palmares|BR||-9.163|-36.032|-3|61
Tahe|CN||52.321|124.698|8|61
Springfield|US|OR|44.046|-123.022|-8|61
Mbinga|TZ||-10.933|35.017|3|61
Bethesda|US|MD|38.981|-77.1|-5|61
San Miguel|PE||-15.478|-70.125|-5|61
Uyovu|TZ||-3.283|31.526|3|61
Norfolk County|CA||42.833|-80.383|-5|61
Sirhind|IN||30.643|76.384|5.5|61
Dayr Mawās|EG||27.641|30.85|2|61
Jōsō|JP||36.036|139.961|9|61
Erdaojiang|CN||41.776|126.032|8|61
Aisai|JP||35.163|136.732|9|61
Terre Haute|US|IN|39.467|-87.414|-5|61
Bārdoli|IN||21.123|73.112|5.5|61
Kolomyia|UA||48.525|25.037|2|61
Tartagal|AR||-22.517|-63.806|-3|61
Vineland|US|NJ|39.486|-75.026|-5|61
West Hollywood|US|FL|26.021|-80.184|-5|61
Prokhladnyy|RU||43.757|44.03|3|61
Fort Portal|UG||0.662|30.275|3|61
Tianpeng|CN||30.987|103.939|8|61
Troyes|FR||48.301|4.085|1|61
Kertosono|ID||-7.583|112.1|7|61
North Delta|CA||49.167|-122.917|-8|61
Stodůlky|CZ||50.05|14.317|1|61
Sarandí|AR||-34.682|-58.346|-3|61
Xixiang|CN||35.163|112.865|8|61
Beckenham|GB||51.409|-0.025|0|61
Yazman|PK||29.121|71.745|5|61
Seraing|BE||50.584|5.501|1|61
San Marcos|CO||8.66|-75.128|-5|61
Chicacao|GT||14.543|-91.326|-6|61
Novo Repartimento|BR||-4.331|-49.796|-3|61
El Wak|KE||2.809|40.929|3|61
Republica|BR||-23.545|-46.641|-3|61
Gilgil|KE||-0.504|36.318|3|61
Upper Gilgil|KE||-0.212|36.272|3|61
Shuya|RU||56.849|41.387|3|61
Shchëkino|RU||54.007|37.506|3|61
Ban Lam Luk Ka|TH||13.977|100.778|7|61
Towada|JP||40.62|141.211|9|61
San Marcos|US|TX|29.883|-97.941|-6|61
Mokameh|IN||25.397|85.922|5.5|61
Yaowan|CN||34.183|118.067|8|61
Brentwood|US|NY|40.781|-73.246|-5|61
Farnborough|GB||51.294|-0.756|0|61
Bor|RU||56.359|44.073|3|61
Givatayim|IL||32.072|34.813|2|61
Arāmbāgh|IN||22.883|87.783|5.5|61
Lakeville|US|MN|44.65|-93.243|-6|61
Mujiayingzi|CN||42.117|118.783|8|61
West Allis|US|WI|43.017|-88.007|-6|61
Yame|JP||33.228|130.649|9|61
Poonamalle|IN||13.049|80.115|5.5|61
Tynemouth|GB||55.018|-1.426|0|61
Akim Oda|GH||5.927|-0.986|0|61
Dubna|RU||56.74|37.186|3|61
Redmond|US|WA|47.674|-122.122|-8|61
Motril|ES||36.751|-3.518|1|61
Kinokawa|JP||34.27|135.41|9|61
Keonjhargarh|IN||21.632|85.597|5.5|61
Tacuarembó|UY||-31.719|-55.979|-3|61
Dingjia|CN||29.409|106.142|8|61
Mene Grande|VE||9.846|-70.927|-4|61
Lokoja|NG||7.797|6.74|1|61
Canoga Park|US|CA|34.201|-118.598|-8|61
Cupertino|US|CA|37.323|-122.032|-8|61
Bhadravati|IN||20.1|79.114|5.5|61
Ualog|PH||10.574|123.393|8|61
Langzhong|CN||31.55|105.994|8|61
Ciudad Hidalgo|MX||19.69|-100.555|-6|61
Taylorsville|US|UT|40.668|-111.939|-7|61
Takaishi|JP||34.517|135.433|9|61
Liancheng|CN||25.718|116.749|8|61
Jiangbei|CN||29.728|106.635|8|60
Moramanga|MG||-18.949|48.23|3|60
Bristol|US|CT|41.672|-72.949|-5|60
Moore|US|OK|35.34|-97.487|-6|60
Gardena|US|CA|33.888|-118.309|-8|60
Longgang|CN||37.652|120.331|8|60
Itapecuru Mirim|BR||-3.393|-44.359|-3|60
Petaluma|US|CA|38.232|-122.637|-8|60
Fethiye|TR||36.64|29.128|3|60
Bensalem|US|PA|40.105|-74.951|-5|60
District of Taher|DZ||36.772|5.898|1|60
Zacapa|GT||14.969|-89.527|-6|60
Hereford|GB||52.057|-2.715|0|60
Matera|IT||40.666|16.605|1|60
Midelt|MA||32.685|-4.745|1|60
Grand Junction|US|CO|39.064|-108.551|-7|60
Taitou|CN||37.027|118.634|8|60
Świdnica|PL||50.844|16.489|1|60
Cruz das Almas|BR||-12.67|-39.102|-3|60
Olbia|IT||40.923|9.498|1|60
Mangochi|MW||-14.478|35.264|2|60
Gushu|CN||31.561|118.481|8|60
Sanyōonoda|JP||34.032|131.16|9|60
Panruti|IN||11.777|79.553|5.5|60
Al Burj|EG||31.582|30.981|2|60
Fenshui|CN||30.72|108.083|8|60
Mirdif|AE||25.224|55.414|4|60
Casper|US|WY|42.867|-106.313|-7|60
Monze|ZM||-16.271|27.477|2|60
Setia Tropika|MY||1.546|103.718|8|60
Shimotsuke|JP||36.413|139.866|9|60
Wujing|CN||36.45|118.4|8|60
Opava|CZ||49.939|17.903|1|60
Ilkal|IN||15.959|76.114|5.5|60
Rowlett|US|TX|32.903|-96.564|-6|60
Vejle|DK||55.709|9.536|1|60
Chełm|PL||51.143|23.472|1|60
Cogan|PH||10.593|124.018|8|60
Kīratpur|IN||29.507|78.206|5.5|60
Wucheng|CN||29.601|118.175|8|60
Cristalina|BR||-16.768|-47.615|-3|60
Yuxia|CN||34.062|108.629|8|60
Trinidad|CU||21.8|-79.983|-5|60
Tahara|JP||34.668|137.267|9|60
Runan|CN||33.0|114.346|8|60
Parkent|UZ||41.294|69.676|5|60
Vrindāvan|IN||27.581|77.697|5.5|60
Douane|TN||36.448|10.756|1|60
Kodungallūr|IN||10.233|76.195|5.5|60
Penedo|BR||-10.29|-36.586|-3|60
Bandar-e Kangān|IR||27.834|52.063|3.5|60
Vavuniya|LK||8.751|80.497|5.5|60
Ech Chettia|DZ||36.196|1.255|1|60
Zhijiang|CN||30.421|111.753|8|60
Rosenheim|DE||47.856|12.122|1|60
Nagakute|JP||35.173|137.057|9|60
Nedumangād|IN||8.603|77.001|5.5|60
Stroud|GB||51.75|-2.2|0|60
Gucheng|CN||36.953|118.762|8|60
Bambang|PH||16.387|121.107|8|60
Taozhuang|CN||34.85|117.333|8|60
Tczew|PL||54.092|18.778|1|60
Sandaohezi|CN||44.326|85.62|6|60
Pokrovsk|UA||48.28|37.177|2|60
Hpākān|MM||25.614|96.315|6.5|60
Ābyek|IR||36.04|50.531|3.5|60
Sennan|JP||34.348|135.268|9|60
Laascaanood|SO||8.477|47.36|3|60
Yongbei|CN||26.646|100.781|8|60
Halesowen|GB||52.449|-2.049|0|60
La Mesa|US|CA|32.768|-117.023|-8|60
Waterford|IE||52.258|-7.112|0|60
Pine Hills|US|FL|28.558|-81.453|-5|60
Martínez de la Torre|MX||20.071|-97.061|-6|60
Kuwait City|KW||29.367|47.974|3|60
Melbourne City Centre|AU||-37.815|144.967|10|60
Zushi|JP||35.295|139.578|9|60
Pavlovskiy Posad|RU||55.782|38.65|3|60
Hyūga|JP||32.423|131.641|9|60
Dazeshan|CN||36.989|119.922|8|60
Ibitinga|BR||-21.758|-48.829|-3|60
Bela Vista|BR||-23.561|-46.648|-3|60
São Borja|BR||-28.661|-56.004|-3|60
Sarāvān|IR||27.371|62.331|3.5|60
Monte Alegre|BR||-2.001|-54.081|-3|60
Villa Vicente Guerrero|MX||19.121|-98.166|-6|60
Nzagi|AO||-8.385|15.301|1|60
Hurlingham|AR||-34.59|-58.629|-3|60
Zhujiajiao|CN||31.108|121.057|8|60
Wuzhen|CN||30.745|120.485|8|60
Gamonal|ES||42.357|-3.673|1|60
Santutxu|ES||43.253|-2.916|1|60
Juan-les-Pins|FR||43.569|7.113|1|60
Chelsea|GB||51.488|-0.169|0|60
Bangaon|IN||25.867|86.512|5.5|60
Mbale|KE||0.082|34.721|3|60
Néma|MR||16.617|-7.256|0|60
Colonia Nativitas|MX||19.381|-99.137|-6|60
Putra Heights|MY||2.994|101.573|8|60
Ara Damansara|MY||3.119|101.587|8|60
Bukit Indah|MY||1.48|103.66|8|60
Faruka|PK||31.886|72.414|5|60
Sviblovo|RU||55.85|37.633|3|60
Ostankinskiy|RU||55.83|37.616|3|60
Bensonhurst|US|NY|40.602|-73.994|-5|60
Coney Island|US|NY|40.578|-73.994|-5|60
Rancho Penasquitos|US|CA|32.959|-117.115|-8|60
Valley Glen|US|CA|34.186|-118.42|-8|60
Vinhomes Ocean Park|VN||20.995|105.947|7|60
Meriden|US|CT|41.538|-72.807|-5|60
Dại Mỗ|VN||20.983|105.767|7|60
Narsimhapur|IN||22.949|79.184|5.5|60
Tanay|PH||14.497|121.285|8|60
Registro|BR||-24.488|-47.844|-3|60
Obando|PH||14.71|120.936|8|60
Uki|JP||32.622|130.662|9|60
Heroica Caborca|MX||30.718|-112.158|-7|60
Pontiac|US|MI|42.639|-83.291|-5|60
Temerluh|MY||3.451|102.418|8|60
Hwasun|KR||35.061|126.987|9|60
Ponnur|IN||16.071|80.549|5.5|60
Acerra|IT||40.945|14.371|1|60
Jiangkou|CN||25.487|119.198|8|60
Maqin County|CN||34.474|100.245|8|60
Yamethin|MM||20.432|96.139|6.5|60
Kathua|IN||32.369|75.525|5.5|60
Port Orange|US|FL|29.138|-80.996|-5|60
Mérida|ES||38.918|-6.343|1|60
Boyolali|ID||-7.533|110.596|7|60
Hamden|US|CT|41.396|-72.897|-5|60
Antony|FR||48.753|2.297|1|60
Jacundá|BR||-4.447|-49.116|-3|60
North Lakhimpur|IN||27.235|94.104|5.5|60
Cachoeiras de Macacu|BR||-22.462|-42.653|-3|60
Pucheng|CN||27.923|118.533|8|60
Lakewood|US|WA|47.172|-122.518|-8|60
Brandenburg an der Havel|DE||52.417|12.55|1|60
Balagtas|PH||14.817|120.867|8|60
Buyeo|KR||36.275|126.909|9|60
Bang Khae Nuea|TH||13.706|100.389|7|60
Masaurhi Buzurg|IN||25.354|85.032|5.5|60
Nerkunram|IN||13.062|80.209|5.5|60
Cosmópolis|BR||-22.646|-47.196|-3|60
Kosai|JP||34.701|137.523|9|60
Fountainebleau|US|FL|25.773|-80.348|-5|60
Piekary Śląskie|PL||50.38|18.927|1|60
Itogon|PH||16.364|120.677|8|60
Békéscsaba|HU||46.683|21.1|1|60
Rüsselsheim am Main|DE||49.99|8.423|1|60
Zvishavane|ZW||-20.327|30.066|2|60
Saint Clair Shores|US|MI|42.497|-82.889|-5|60
Viçosa do Ceará|BR||-3.562|-41.092|-3|60
Agía Paraskeví|GR||38.017|23.833|2|60
Metu|ET||8.3|35.583|3|60
Prachantakham|TH||14.064|101.516|7|60
Springfield|US|OH|39.924|-83.809|-5|60
Shegaon|IN||20.793|76.699|5.5|60
Pampán|VE||9.445|-70.476|-4|60
Mandideep|IN||23.082|77.533|5.5|60
Katiola|CI||8.137|-5.101|0|60
Great Falls|US|MT|47.5|-111.301|-7|60
Ksar el Boukhari|DZ||35.889|2.749|1|60
Date|JP||37.817|140.5|9|60
Ekpoma|NG||6.743|6.14|1|60
Pāchora|IN||20.667|75.353|5.5|60
Itamaraju|BR||-17.039|-39.531|-3|60
Nag Hammâdi|EG||26.049|32.241|2|60
Baimajing|CN||19.712|109.218|8|60
Tuanbao|CN||30.337|109.135|8|60
San Cristobal|CU||22.717|-83.056|-5|60
Den Helder|NL||52.96|4.759|1|60
Chapel Hill|US|NC|35.913|-79.056|-5|60
Berlin Köpenick|DE||52.443|13.582|1|60
Limoeiro do Norte|BR||-5.146|-38.098|-3|60
Molfetta|IT||41.2|16.599|1|60
Altamira|MX||22.393|-97.939|-6|60
Canyon Country|US|CA|34.423|-118.472|-8|60
Sengkang|ID||-4.128|120.03|8|60
Gobichettipalayam|IN||11.455|77.442|5.5|60
Gangoh|IN||29.78|77.263|5.5|60
Mielec|PL||50.287|21.424|1|60
Dayr al Balaḩ|PS||31.418|34.349|2|60
Ferizaj|XK||42.371|21.155|1|60
Shirakawa|JP||37.12|140.262|9|59
Itanagar|IN||27.087|93.61|5.5|59
Esfarāyen|IR||37.076|57.51|3.5|59
Drummondville|CA||45.883|-72.482|-5|59
Comitancillo|GT||15.089|-91.75|-6|59
Sonsonate|SV||13.717|-89.723|-6|59
Wenshang|CN||35.727|116.496|8|59
Mölndal|SE||57.655|12.014|1|59
Huntington Park|US|CA|33.982|-118.225|-8|59
Meïganga|CM||6.517|14.3|1|59
La Roche-sur-Yon|FR||46.67|-1.428|1|59
Chikuma|JP||36.527|138.089|9|59
Mingshui|CN||47.179|125.903|8|59
Ogōri|JP||33.387|130.549|9|59
Azrou|MA||33.434|-5.221|1|59
Galátsi|GR||38.017|23.75|2|59
Lancaster|US|PA|40.038|-76.306|-5|59
Jaitpur|IN||28.506|77.33|5.5|59
Huiqu|CN||36.271|119.049|8|59
Aş Şāliḩīyah al Jadīdah|EG||30.631|31.939|2|59
Narasapur|IN||16.434|81.698|5.5|59
Coconut Creek|US|FL|26.252|-80.179|-5|59
Wendo|ET||6.6|38.417|3|59
San Felipe|CL||-32.75|-70.726|-4|59
Dhone|IN||15.395|77.871|5.5|59
Irati|BR||-25.467|-50.651|-3|59
Gannan|CN||47.92|123.5|8|59
Offenburg|DE||48.474|7.945|1|59
Craigavon|GB||54.447|-6.387|0|59
Aboisso|CI||5.468|-3.207|0|59
Lamongan|ID||-7.117|112.417|7|59
Pánlóngchéng Jīngjì Kāifāqū|CN||30.693|114.271|8|59
Nabarūh|EG||31.098|31.303|2|59
Leander|US|TX|30.579|-97.853|-6|59
Hongjiang|CN||27.11|109.996|8|59
Mikhaylovsk|RU||45.131|42.027|3|59
Rājgarh|IN||28.642|75.386|5.5|59
Sahagún|CO||8.946|-75.443|-5|59
Jian’ou|CN||27.041|118.319|8|59
Idaho Falls|US|ID|43.467|-112.034|-7|59
Kotlas|RU||61.257|46.654|3|59
Fundación|CO||10.521|-74.185|-5|59
Veliko Tŭrnovo|BG||43.081|25.629|2|59
Tashan|CN||34.336|117.567|8|59
San Rafael|US|CA|37.974|-122.531|-8|59
Jixian|CN||46.726|131.133|8|59
Hezuo|CN||34.986|102.909|8|59
Azua|DO||18.453|-70.735|-4|59
Wanchaq|PE||-13.525|-71.965|-5|59
Chalkída|GR||38.464|23.603|2|59
Oltinko‘l|UZ||43.069|58.904|5|59
Ullal|IN||12.806|74.861|5.5|59
Ābādeh|IR||28.835|53.173|3.5|59
Abadeh|IR||31.161|52.651|3.5|59
Manaoag|PH||16.044|120.486|8|59
Rio Bonito|BR||-22.709|-42.61|-3|59
Langenfeld|DE||51.108|6.948|1|59
Al Warqaa|AE||25.193|55.42|4|59
Umm Al Quwain City|AE||25.565|55.555|4|59
Haizhou|CN||34.582|119.129|8|59
Pierrefonds|CA||45.46|-73.893|-5|59
Noblesville|US|IN|40.046|-86.009|-5|59
Panna|IN||24.721|80.188|5.5|59
Dilling|SD||12.05|29.65|2|59
Longgu|CN||34.903|116.807|8|59
Yigou|CN||35.811|114.317|8|59
Santo Tomé|AR||-31.663|-60.765|-3|59
Yagoua|CM||10.341|15.233|1|59
Marietta|US|GA|33.953|-84.55|-5|59
San Francisco|AR||-31.425|-62.084|-3|59
Verkhnyaya Pyshma|RU||56.97|60.582|5|59
Ferencváros|HU||47.478|19.091|1|59
As-Suwayda|SY||32.709|36.57|3|59
Fairfield|US|CT|41.141|-73.264|-5|59
Talnakh|RU||69.487|88.397|7|59
Langtoucun|CN||40.041|124.335|8|59
Owensboro|US|KY|37.774|-87.113|-6|59
Jose Rizal|PH||8.877|117.504|8|59
Eastvale|US|CA|33.964|-117.564|-8|59
Sarpsborg|NO||59.284|11.11|1|59
Içara|BR||-28.713|-49.3|-3|59
Simpang Renggam|MY||1.825|103.311|8|59
El Palomar|AR||-34.618|-58.602|-3|59
Qiryat Ata|IL||32.811|35.113|2|59
Acará|BR||-1.961|-48.197|-3|59
Royal Oak|US|MI|42.489|-83.145|-5|59
Minami-Sōma|JP||37.629|140.979|9|59
Camacupa|AO||-12.017|17.483|1|59
Mot’a|ET||11.083|37.867|3|59
Slutsk|BY||53.015|27.542|3|59
Gola Gokarannāth|IN||28.078|80.471|5.5|59
Mbera|MR||15.856|-5.791|0|59
Zarand|IR||30.813|56.564|3.5|59
Petroúpolis|GR||38.042|23.685|2|59
Stralsund|DE||54.309|13.082|1|59
Brentwood|US|CA|37.932|-121.696|-8|59
Goz Beida|TD||12.226|21.41|1|59
Gohad|IN||26.433|78.442|5.5|59
Golpāyegān|IR||33.454|50.288|3.5|59
Torbat-e Jām|IR||35.244|60.623|3.5|59
Fraijanes|GT||14.465|-90.441|-6|59
Kitahiroshima|JP||42.976|141.567|9|59
Mpanda|BI||-3.17|29.403|2|59
Cruz Alta|BR||-28.644|-53.606|-3|59
Xiaoweizhai|CN||26.19|107.513|8|59
Baki|ID||-7.613|110.784|7|59
Cerro de Pasco|PE||-10.666|-76.253|-5|59
Mikhaylovka|RU||50.062|43.233|3|59
Solnechnogorsk|RU||56.175|36.971|3|59
Villach|AT||46.61|13.856|1|59
Antu|CN||43.102|128.908|8|59
Bañga|PH||6.424|124.778|8|59
Benalmádena|ES||36.596|-4.573|1|59
Wani|IN||20.055|78.953|5.5|59
Ardakān|IR||32.31|54.017|3.5|59
Avan|AM||40.214|44.578|4|59
Menzel Bourguiba|TN||37.154|9.786|1|59
Dubuque|US|IA|42.501|-90.665|-6|59
Wallasey|GB||53.423|-3.065|0|59
Kamphaeng Phet|TH||16.483|99.522|7|59
Koga|JP||33.733|130.467|9|59
Comayagua|HN||14.456|-87.64|-6|59
Thiruvarur|IN||10.773|79.637|5.5|59
Upleta|IN||21.74|70.283|5.5|59
Suozhen|CN||36.954|118.105|8|59
Ishikari|JP||43.24|141.354|9|59
Tessaoua|NE||13.757|7.987|1|59
Cerdanyola del Vallès|ES||41.491|2.141|1|59
Vinto|BO||-17.391|-66.317|-4|59
Kayes|CG||-4.205|13.286|1|59
Marseille 12|FR||43.296|5.436|1|59
Brookline|US|MA|42.332|-71.121|-5|59
Novi|US|MI|42.481|-83.475|-5|59
Jaguariúna|BR||-22.706|-46.986|-3|59
Pestlőrinc|HU||47.43|19.216|1|59
Littlehampton|GB||50.811|-0.541|0|59
Er Roseires|SD||11.866|34.387|2|59
Tokoname|JP||34.883|136.85|9|59
Arsen’yev|RU||44.157|133.273|10|59
Shwegu|MM||24.227|96.791|6.5|59
Viseu|BR||-1.197|-46.14|-3|59
Hanyū|JP||36.167|139.533|9|59
Ṣāleḥīeh|IR||35.505|51.191|3.5|59
Des Plaines|US|IL|42.033|-87.883|-6|59
Beliatta|LK||6.05|80.733|5.5|59
Kampong Dungun|MY||3.217|101.317|8|59
Hameln|DE||52.104|9.356|1|59
Carrara|IT||44.079|10.098|1|59
Taifu|CN||28.982|105.637|8|59
Los Patios|CO||7.838|-72.504|-5|59
Mnihla|TN||36.848|10.111|1|59
Carson City|US|NV|39.164|-119.767|-8|59
Padangpanjang|ID||-0.456|100.405|7|59
Orland Park|US|IL|41.63|-87.854|-6|59
San Pedro Ayampuc|GT||14.779|-90.453|-6|59
Oumé|CI||6.383|-5.418|0|59
Mpondwe|UG||0.04|29.725|3|59
Nūzvīd|IN||16.789|80.846|5.5|59
Frutal|BR||-20.025|-48.941|-3|59
Ngã Năm|VN||9.565|105.599|7|59
Bartlett|US|TN|35.205|-89.874|-6|59
Glogovac|XK||42.628|20.894|1|59
Beitbridge|ZW||-22.217|30.0|2|59
Guerara|DZ||32.792|4.499|1|59
Toki|JP||35.35|137.183|9|59
Woodland|US|CA|38.679|-121.773|-8|59
Lonavla|IN||18.753|73.406|5.5|59
Loum|CM||4.718|9.735|1|59
Shiqiaozi|CN||36.162|119.263|8|59
Una|IN||20.823|71.038|5.5|59
Jidong|CN||45.256|131.116|8|59
São Gabriel|BR||-30.336|-54.32|-3|58
Lehi|US|UT|40.392|-111.851|-7|58
Dom Eliseu|BR||-4.285|-47.505|-3|58
Ouled Djellal|DZ||34.43|5.061|1|58
Fenyi|CN||27.811|114.668|8|58
Racibórz|PL||50.092|18.219|1|58
White Plains|US|NY|41.034|-73.763|-5|58
Uzlovaya|RU||53.984|38.16|3|58
Vasastaden|SE||59.35|18.033|1|58
Paombong|PH||14.831|120.789|8|58
Weleri|ID||-6.971|110.067|7|58
Chonglong|CN||29.781|104.852|8|58
Sayama|JP||34.517|135.563|9|58
Xinglongshan|CN||43.956|125.466|8|58
Choshi|JP||35.733|140.833|9|58
San Pedro de Jujuy|AR||-24.231|-64.866|-3|58
Al Ḩāmūl|EG||31.311|31.148|2|58
Fort Beaufort|ZA||-32.775|26.634|2|58
Benevento|IT||41.131|14.778|1|58
Trairi|BR||-3.278|-39.269|-3|58
Arcadia|US|CA|34.14|-118.035|-8|58
Reston|US|VA|38.969|-77.341|-5|58
Friedrichshafen|DE||47.657|9.476|1|58
Batatais|BR||-20.891|-47.585|-3|58
Finote Selam|ET||10.7|37.267|3|58
Barkam|CN||31.901|102.221|8|58
Sakurai|JP||34.5|135.85|9|58
Chaiyaphum|TH||15.81|102.029|7|58
Tongchuan|CN||31.094|105.087|8|58
Shibuzi|CN||36.124|119.103|8|58
Uttaradit|TH||17.626|100.094|7|58
Lixian|CN||34.19|105.172|8|58
Murakami|JP||38.233|139.483|9|58
Larbaâ|DZ||36.565|3.154|1|58
Hongqiao|CN||26.768|112.108|8|58
Sérres|GR||41.085|23.548|2|58
Antsalova|MG||-18.667|44.617|3|58
Trenčín|SK||48.895|18.044|1|58
Žižkov|CZ||50.083|14.45|1|58
Changbai|CN||41.418|128.196|8|58
Zhutuo|CN||29.018|105.849|8|58
Korçë|AL||40.619|20.781|1|58
San Andrés|CO||12.579|-81.7|-5|58
Patzún|GT||14.682|-91.014|-6|58
Będzin|PL||50.326|19.126|1|58
Sillod|IN||20.303|75.653|5.5|58
Kırklareli|TR||41.735|27.225|3|58
Colón|AR||-32.223|-58.144|-3|58
Ocala|US|FL|29.187|-82.14|-5|58
Kisela Voda|MK||41.949|21.503|1|58
Nikšić|ME||42.773|18.944|1|58
Dingtao|CN||35.074|115.566|8|58
Clay|US|NY|43.186|-76.172|-5|58
Myaungmya|MM||16.599|94.921|6.5|58
Omoa|HN||15.776|-88.038|-6|58
Dongxi|CN||28.761|106.661|8|58
Los Dos Caminos|VE||10.494|-66.829|-4|58
Arzew|DZ||35.85|-0.318|1|58
Central City|US|AZ|33.44|-112.058|-7|58
Petauke|ZM||-14.241|31.32|2|58
Kanbe|MM||16.707|96.002|6.5|58
Ar Rumaythīyah|KW||29.312|48.074|3|58
Täby|SE||59.444|18.069|1|58
South Vineland|US|NJ|39.446|-75.029|-5|58
Lorient|FR||47.748|-3.372|1|58
Sanford|US|FL|28.801|-81.273|-5|58
Juye|CN||35.387|116.072|8|58
Ekangala|ZA||-25.668|28.73|2|58
Nahariyya|IL||33.009|35.098|2|58
Dapaong|TG||10.862|0.208|0|58
Felgueiras|PT||41.368|-8.194|0|58
Serian|MY||1.167|110.567|8|58
Streatham|GB||51.429|-0.132|0|58
Hancheng|CN||35.46|110.429|8|58
Göppingen|DE||48.704|9.652|1|58
Zgierz|PL||51.856|19.406|1|58
Caucasia|CO||7.987|-75.193|-5|58
Bowie|US|MD|38.943|-76.73|-5|58
Simpang Empat|MY||4.95|100.633|8|58
Port Coquitlam|CA||49.266|-122.769|-8|58
Santangpu|CN||27.406|111.987|8|58
Invercargill|NZ||-46.4|168.35|12|58
Volzhsk|RU||55.867|48.359|3|58
Kokomo|US|IN|40.486|-86.134|-5|58
Chornomors’k|UA||46.299|30.655|2|58
Sarcelles|FR||48.997|2.378|1|58
Jatiwangi|ID||-6.734|108.263|7|58
Acámbaro|MX||20.032|-100.724|-6|58
Vigevano|IT||45.314|8.854|1|58
Kawthoung|MM||9.982|98.55|6.5|58
Pessac|FR||44.806|-0.632|1|58
Imarichō-kō|JP||33.274|129.879|9|58
Magsaysay|PH||6.767|125.183|8|58
Santa Rosa de Cabal|CO||4.868|-75.621|-5|58
Sīra|IN||13.742|76.904|5.5|58
Baekrajan|ID||-6.767|110.854|7|58
Wayne|US|NJ|40.925|-74.277|-5|58
Kraaifontein|ZA||-33.848|18.717|2|58
Hardenberg|NL||52.576|6.619|1|58
Ivry-sur-Seine|FR||48.816|2.385|1|58
Kokubu-matsuki|JP||31.733|130.767|9|58
San Francisco El Alto|GT||14.945|-91.443|-6|58
Chikhli|IN||20.35|76.258|5.5|58
Veles|MK||41.717|21.772|1|58
Al Wāsiţah|EG||29.338|31.206|2|58
Tabaco|PH||13.359|123.734|8|58
Jing'an|CN||34.496|116.922|8|58
Belen|PE||-3.76|-73.25|-5|58
Pianura|IT||40.859|14.173|1|58
Kogalym|RU||62.265|74.479|5|58
Jhārgrām|IN||22.454|86.995|5.5|58
Évreux|FR||49.024|1.151|1|58
Bootle|GB||53.467|-3.017|0|58
Santee|US|CA|32.838|-116.974|-8|58
Emin|CN||46.526|83.634|6|58
Ponte Nova|BR||-20.416|-42.909|-3|58
Orito|CO||0.667|-76.873|-5|58
Longtan|CN||28.757|108.964|8|58
Shenliu|CN||29.414|112.164|8|58
Lop Buri|TH||14.798|100.654|7|58
Manicoré|BR||-5.809|-61.3|-4|58
Ksar|MR||18.099|-15.957|0|58
Görlitz|DE||51.155|14.989|1|58
Dublin|US|CA|37.702|-121.936|-8|58
St. Albert|CA||53.633|-113.635|-7|58
Hagere Maryam|ET||5.634|38.236|3|58
Stolberg|DE||50.774|6.226|1|58
la Nova Esquerra de l'Eixample|ES||41.383|2.149|1|58
Ash Shāmīyah|IQ||31.963|44.601|3|58
Ávila|ES||40.657|-4.7|1|58
Maocun|CN||34.377|117.251|8|58
Mongaguá|BR||-24.093|-46.621|-3|58
Harsīn|IR||34.272|47.586|3.5|58
Santa Luzia|BR||-3.963|-45.658|-3|58
Sundsvall|SE||62.391|17.306|1|58
Bebington|GB||53.35|-3.017|0|58
El Hatillo|VE||10.424|-66.826|-4|58
Legnano|IT||45.598|8.915|1|58
Vénissieux|FR||45.697|4.886|1|58
Kagaznāgār|IN||19.332|79.466|5.5|58
Cergy|FR||49.036|2.076|1|58
Ālbū Kamāl|SY||34.452|40.919|3|58
Trảng Bom|VN||10.954|107.006|7|58
Ban Pong|TH||13.816|99.877|7|58
Krymsk|RU||44.926|37.99|3|58
Huangpi|CN||30.885|114.378|8|58
Shanhecun|CN||45.711|128.58|8|58
Hernals|AT||48.225|16.309|1|58
Biała Podlaska|PL||52.032|23.117|1|58
Bhātāpāra|IN||21.735|81.947|5.5|58
Yantongshan|CN||43.292|126.009|8|58
Kāsībugga|IN||18.759|84.416|5.5|58
Vynohradar|UA||50.514|30.425|2|58
Guarabira|BR||-6.855|-35.49|-3|57
Cupang|PH||14.434|121.036|8|57
Hasanpur|IN||28.722|78.284|5.5|57
Clichy|FR||48.9|2.31|1|57
Na Di|TH||14.116|101.782|7|57
Guiren|CN||33.67|118.189|8|57
Chongwe|ZM||-15.329|28.682|2|57
Maulavi Bāzār|BD||24.489|91.771|6|57
Palm Harbor|US|FL|28.078|-82.764|-5|57
Kan’onjichō|JP||34.128|133.646|9|57
Santo Tomas|PH||14.108|121.141|8|57
Linares|ES||38.095|-3.636|1|57
Lohārdagā|IN||23.433|84.68|5.5|57
Kentau|KZ||43.517|68.505|5|57
Marinilla|CO||6.174|-75.336|-5|57
Medford|US|MA|42.418|-71.106|-5|57
Kidderminster|GB||52.388|-2.25|0|57
Myaydo|MM||19.368|95.215|6.5|57
Cheremkhovo|RU||53.147|103.082|8|57
Morley|GB||53.74|-1.599|0|57
Jahāngīrābād|IN||28.405|78.106|5.5|57
Sherkot|IN||29.327|78.574|5.5|57
Siu Lek Yuen|HK||22.382|114.213|8|57
Kātrās|IN||23.798|86.298|5.5|57
El Menia|DZ||30.576|2.884|1|57
Minbu|MM||20.181|94.876|6.5|57
Zhongxing|CN||33.704|118.679|8|57
Halabja|IQ||35.178|45.986|3|57
Talagante|CL||-33.664|-70.927|-4|57
Langxiang|CN||46.95|128.868|8|57
Kaffrine|SN||14.106|-15.551|0|57
Catacaos|PE||-5.267|-80.683|-5|57
Garoowe|SO||8.402|48.483|3|57
Kota Sambas|ID||1.363|109.301|7|57
Mācherla|IN||16.476|79.435|5.5|57
Naksalbāri|IN||26.683|88.22|5.5|57
Sankarankovil|IN||9.17|77.541|5.5|57
Mulbāgal|IN||13.164|78.393|5.5|57
Paris 09 Opéra|FR||48.872|2.34|1|57
Kolaboui|GN||10.796|-14.4|0|57
Midwest City|US|OK|35.45|-97.397|-6|57
Kandukūr|IN||15.215|79.904|5.5|57
Center City|US|PA|39.951|-75.159|-5|57
Nonoichi|JP||36.533|136.617|9|57
Margate|US|FL|26.245|-80.206|-5|57
Tiruvalla|IN||9.382|76.575|5.5|57
Roshanpura|IN||28.601|76.989|5.5|57
Villa Hayes|PY||-25.093|-57.527|-3|57
Thanbyuzayat|MM||15.969|97.727|6.5|57
Bergama|TR||39.121|27.181|3|57
Ponnūru|IN||16.065|80.552|5.5|57
Boufarik|DZ||36.574|2.912|1|57
Chitral|PK||35.852|71.786|5|57
South Whittier|US|CA|33.95|-118.039|-8|57
Bageqi|CN||37.141|79.835|6|57
Saint-André|RE||-20.963|55.65|4|57
Kollegāl|IN||12.154|77.111|5.5|57
Tinley Park|US|IL|41.573|-87.784|-6|57
Hamada|JP||34.883|132.083|9|57
Mukandpur|IN||28.739|77.183|5.5|57
Bandō|JP||36.07|139.867|9|57
Anamur|TR||36.075|32.837|3|57
Suiling|CN||47.235|127.108|8|57
Pflugerville|US|TX|30.439|-97.62|-6|57
Mafraq|JO||32.343|36.208|3|57
Wenxing|CN||28.682|112.879|8|57
Unjha|IN||23.804|72.391|5.5|57
Frankfurt (Oder)|DE||52.347|14.551|1|57
Fichē|ET||9.8|38.733|3|57
Zhigulëvsk|RU||53.403|49.511|4|57
Yingli|CN||37.065|118.81|8|57
Sakaidechō|JP||34.323|133.836|9|57
Cristo Rey|DO||18.5|-69.933|-4|57
Kāmyārān|IR||34.795|46.937|3.5|57
Chhibrāmau|IN||27.149|79.501|5.5|57
Borūjen|IR||31.965|51.287|3.5|57
As Sawānī|LY||32.717|13.067|2|57
Nūrābād|IR||30.114|51.522|3.5|57
Tilhar|IN||27.963|79.738|5.5|57
Dehdasht|IR||30.793|50.565|3.5|57
New Brunswick|US|NJ|40.486|-74.452|-5|57
Annaka|JP||36.33|138.896|9|57
Lunglei|IN||22.892|92.742|5.5|57
Jahangira|PK||33.964|72.221|5|57
Grand Forks|US|ND|47.925|-97.033|-6|57
Emmen|NL||52.779|6.907|1|57
Phra Phutthabat|TH||14.726|100.796|7|57
Colegiales|AR||-34.574|-58.449|-3|57
Sokol’niki|RU||55.802|37.672|3|57
Sokol|RU||55.8|37.517|3|57
Reyhanlı|TR||36.268|36.567|3|57
Baishishan|CN||43.583|127.567|8|57
Fountain Valley|US|CA|33.709|-117.954|-8|57
Hoskote|IN||13.071|77.798|5.5|57
Hendala|LK||6.991|79.883|5.5|57
Haripur|PK||33.998|72.935|5|57
Minokamo|JP||35.482|137.022|9|57
Roslavl’|RU||53.954|32.864|3|57
Stourbridge|GB||52.456|-2.143|0|57
Byasanagar|IN||20.956|86.126|5.5|57
North Hills|US|CA|34.236|-118.485|-8|57
Ninghai|CN||37.384|121.609|8|57
Manfredonia|IT||41.631|15.919|1|57
Veszprém|HU||47.093|17.911|1|57
Anlong Veaeng|KH||14.232|104.081|7|57
Neu-Hohenschönhausen|DE||52.567|13.513|1|57
Bayt Lāhyā|PS||31.546|34.495|2|57
Foligno|IT||42.955|12.703|1|57
Zhuzhai|CN||34.761|116.814|8|57
Purbalingga|ID||-7.388|109.364|7|57
Xam Nua|LA||20.416|104.045|7|57
Diamond Bar|US|CA|34.029|-117.81|-8|57
Kitgum|UG||3.278|32.887|3|57
Baden-Baden|DE||48.761|8.24|1|57
Ipirá|BR||-12.158|-39.737|-3|57
Bada Barabīl|IN||22.112|85.387|5.5|57
Hattingen|DE||51.399|7.186|1|57
Sāmalkot|IN||17.057|82.176|5.5|57
Caacupé|PY||-25.386|-57.142|-3|57
Mukō|JP||34.965|135.704|9|57
Karīmganj|IN||24.869|92.355|5.5|57
La Dolorita|VE||10.488|-66.786|-4|57
Livingston|GB||55.903|-3.523|0|57
Umm Ruwaba|SD||12.906|31.216|2|57
Ushuaia|AR||-54.811|-68.316|-3|57
Nōgata|JP||33.741|130.723|9|57
Bobbili|IN||18.574|83.359|5.5|57
Barri de Sant Andreu|ES||41.437|2.19|1|57
Jinji|CN||23.228|110.826|8|57
Fana|ML||12.779|-6.956|0|57
Marseille 11|FR||43.291|5.438|1|57
Taunton|US|MA|41.9|-71.09|-5|57
Fussa|JP||35.737|139.324|9|57
Ambalangoda|LK||6.236|80.054|5.5|57
Batac City|PH||18.055|120.565|8|57
Oak Lawn|US|IL|41.711|-87.758|-6|57
Union|US|NJ|40.698|-74.263|-5|57
Ankeny|US|IA|41.73|-93.606|-6|57
Battir|PS||31.7|35.117|2|57
Malārd|IR||35.666|50.977|3.5|57
Weining|CN||26.85|104.233|8|57
Mettur|IN||11.788|77.801|5.5|57
Chicopee|US|MA|42.149|-72.608|-5|57
Sattenapalle|IN||16.394|80.152|5.5|57
San Vicent del Raspeig|ES||38.396|-0.525|1|57
Castlereagh|GB||54.574|-5.885|0|57
Kettering|GB||52.398|-0.726|0|57
Morondava|MG||-20.289|44.318|3|57
Paudalho|BR||-7.897|-35.18|-3|57
Qingfu|CN||28.437|104.516|8|57
Jamrud|PK||34.002|71.38|5|57
Daokou|CN||35.569|114.516|8|57
Okcheon|KR||36.301|127.568|9|57
Tirūrangādi|IN||11.043|75.923|5.5|57
Yashan|CN||22.198|109.942|8|57
Woluwe-Saint-Lambert|BE||50.844|4.429|1|57
Lingayen|PH||16.022|120.232|8|57
Masinloc|PH||15.536|119.95|8|57
Borovichi|RU||58.394|33.919|3|57
Hilden|DE||51.168|6.931|1|57
Wellingborough|GB||52.303|-0.694|0|57
Tennala|IN||10.993|75.935|5.5|57
Budapest XII. kerület|HU||47.492|19.015|1|57
Aylmer|CA||45.4|-75.806|-5|57
Chakradharpur|IN||22.676|85.629|5.5|57
Oberá|AR||-27.487|-55.12|-3|57
Irving Park|US|IL|41.953|-87.736|-6|57
Dörtyol|TR||36.839|36.23|3|57
Limoeiro|BR||-7.875|-35.45|-3|57
Ureña|VE||7.922|-72.444|-4|57
Capitão Poço|BR||-1.746|-47.059|-3|57
Açu|BR||-5.577|-36.909|-3|56
Sendhwa|IN||21.686|75.096|5.5|56
Nantai|CN||40.924|122.804|8|56
Sukuta|GM||13.41|-16.708|0|56
Balai Pungut|ID||1.059|101.291|7|56
Talegaon Dābhāde|IN||18.735|73.676|5.5|56
Potenza|IT||40.642|15.808|1|56
Changleng|CN||28.7|115.817|8|56
Chernaya Rechka|RU||59.986|30.303|3|56
Saint-Michel|CA||45.568|-73.622|-5|56
Hiriyūr|IN||13.945|76.617|5.5|56
São Gabriel da Cachoeira|BR||-0.118|-67.085|-4|56
Rolim de Moura|BR||-11.804|-61.803|-4|56
Chino|JP||35.994|138.154|9|56
Mocoa|CO||1.153|-76.652|-5|56
Boudouaou|DZ||36.727|3.41|1|56
Mizuho|JP||35.394|136.669|9|56
Winterhude|DE||53.594|10.011|1|56
Anjangaon|IN||21.165|77.309|5.5|56
Mon Repos|TT||10.28|-61.446|-4|56
Tarneit|AU||-37.836|144.66|10|56
Hutang|CN||31.534|119.49|8|56
Pul-e Khumrī|AF||35.945|68.715|4.5|56
Berwyn|US|IL|41.851|-87.794|-6|56
Sanchuan|CN||26.75|100.659|8|56
Charkhi Dādri|IN||28.592|76.272|5.5|56
Châu Phong|VN||10.717|105.133|7|56
Caleta Olivia|AR||-46.448|-67.523|-3|56
Ujhāni|IN||28.003|79.008|5.5|56
Manhattan|US|KS|39.184|-96.572|-6|56
Honiara|SB||-9.433|159.95|11|56
Fier|AL||40.725|19.558|1|56
Sitou|CN||36.313|118.412|8|56
Kaédi|MR||16.151|-13.506|0|56
Bankra|IN||22.603|88.278|5.5|56
Mendaha|ID||-1.016|103.593|7|56
Forest|BE||50.817|4.328|1|56
Dabhoi|IN||22.183|73.433|5.5|56
Kūt-e ‘Abdollāh|IR||31.239|48.656|3.5|56
Zibihu|CN||26.114|99.953|8|56
Mutsu|JP||41.289|141.217|9|56
Teghra|IN||25.49|85.94|5.5|56
Baidi|CN||31.058|109.591|8|56
Sleman|ID||-7.716|110.356|7|56
Gaogou|CN||34.017|119.189|8|56
Espinal|CO||4.149|-74.884|-5|56
Huauchinango|MX||20.174|-98.055|-6|56
Vranje|RS||42.551|21.9|1|56
Kirishi|RU||59.474|32.04|3|56
Gölcük|TR||40.715|29.818|3|56
Khartsyzk|UA||48.043|38.14|2|56
Linghai|CN||41.165|121.367|8|56
Turbaco|CO||10.329|-75.411|-5|56
Dongola|SD||19.182|30.477|2|56
Paita|PE||-5.089|-81.114|-5|56
Kendale Lakes|US|FL|25.708|-80.407|-5|56
Smyrna|US|GA|33.884|-84.514|-5|56
Dearborn Heights|US|MI|42.337|-83.273|-5|56
Longshi|CN||30.215|106.457|8|56
Hermanus|ZA||-34.419|19.234|2|56
Moncalieri|IT||44.999|7.682|1|56
Ródos|GR||36.436|28.222|2|56
Obra|IN||24.419|82.988|5.5|56
Umm el Faḥm|IL||32.518|35.154|2|56
Kobo|ET||10.028|39.853|3|56
Xuzhuang|CN||34.296|117.458|8|56
Sankt Augustin|DE||50.775|7.197|1|56
Ayapel|CO||8.314|-75.14|-5|56
Tiruvallur|IN||13.144|79.909|5.5|56
Mandapeta|IN||16.863|81.929|5.5|56
Kutu|CD||-2.725|18.148|1|56
Tirur|IN||10.914|75.921|5.5|56
Porterville|US|CA|36.065|-119.017|-8|56
Kimilili|KE||0.788|34.716|3|56
Piscataway|US|NJ|40.499|-74.399|-5|56
Kandi|BJ||11.134|2.939|1|56
Pandak|ID||-7.913|110.294|7|56
Ropar|IN||30.969|76.527|5.5|56
Gongyi|CN||34.755|113.011|8|56
Al Badārī|EG||26.993|31.416|2|56
Hendersonville|US|TN|36.305|-86.62|-6|56
Roeselare|BE||50.947|3.123|1|56
Melo|UY||-32.368|-54.164|-3|56
Santo Amaro|BR||-12.547|-38.712|-3|56
Papatoetoe|NZ||-36.968|174.84|12|56
Eisen|KR||35.968|128.931|9|56
Dangila|ET||11.267|36.833|3|56
Bonga|ET||7.289|36.242|3|56
Kapenguria|KE||1.239|35.112|3|56
Ezhva|RU||61.813|50.728|3|56
Nāmakkal|IN||11.221|78.165|5.5|56
Toumodi|CI||6.558|-5.018|0|56
Cuneo|IT||44.391|7.548|1|56
Qinnan|CN||33.253|119.913|8|56
Barabai|ID||-2.583|115.383|8|56
Arcot|IN||12.906|79.319|5.5|56
Liski|RU||50.982|39.504|3|56
Gelan|CN||30.036|107.116|8|56
Morningside Heights|US|NY|40.81|-73.963|-5|56
Zvyahel|UA||50.591|27.609|2|56
San Francisco|CR||9.994|-84.127|-6|56
Lāharpur|IN||27.708|80.903|5.5|56
Impasugong|PH||8.31|125.002|8|56
Trần Văn Thời|VN||9.077|104.979|7|56
Kudamatsu|JP||34.01|131.866|9|56
Kuala Selangor|MY||3.35|101.25|8|56
Vryburg|ZA||-26.957|24.728|2|56
Bolvadin|TR||38.711|31.049|3|56
Dalianwan|CN||39.029|121.695|8|56
Changling|CN||44.273|123.976|8|56
Marechal Cândido Rondon|BR||-24.556|-54.057|-3|56
Chumphon|TH||10.496|99.18|7|56
Mozambique|MZ||-15.035|40.734|2|56
Tirhanimîne|MA||35.236|-3.955|1|56
Viramgām|IN||23.126|72.05|5.5|56
Zarrīn Shahr|IR||32.391|51.377|3.5|56
San Rafael|VE||10.962|-71.73|-4|56
Rocky Mount|US|NC|35.938|-77.791|-5|56
Belem|BR||-23.538|-46.595|-3|56
Corvallis|US|OR|44.565|-123.262|-8|56
Eschweiler|DE||50.819|6.272|1|56
Berrouaghia|DZ||36.135|2.911|1|56
Tsévié|TG||6.426|1.213|0|56
Ełk|PL||53.828|22.365|1|56
San Antonio|PY||-25.421|-57.547|-3|56
Aïn Touta|DZ||35.377|5.9|1|56
Olympia|US|WA|47.045|-122.902|-8|56
Valdosta|US|GA|30.833|-83.28|-5|56
Asadābād|IR||34.782|48.12|3.5|56
Islāmpur|IN||26.265|88.19|5.5|56
Bonan|CN||25.463|99.528|8|56
Zile|TR||40.303|35.886|3|56
Serowe|BW||-22.388|26.711|2|56
Dibaya-Lubwe|CD||-4.159|19.862|1|56
Karād|IN||17.289|74.182|5.5|56
Hanford|US|CA|36.327|-119.646|-8|56
Kampung Bukit Baharu|MY||2.215|102.285|8|56
Kawm Ḩamādah|EG||30.761|30.7|2|56
Lubao|PH||14.941|120.601|8|56
Shibirghān|AF||36.668|65.753|4.5|56
Hashtgerd|IR||35.962|50.68|3.5|56
'Ārdamatā|SD||13.475|22.485|2|56
My Drarga|MA||30.377|-9.473|1|56
Zhuyi|CN||31.025|109.386|8|56
Yanam|IN||16.733|82.214|5.5|56
Klaeng|TH||12.78|101.649|7|56
Dakhla|MA||30.411|-9.553|1|56
Pirapora|BR||-17.345|-44.942|-3|56
Świętochłowice|PL||50.296|18.917|1|56
Rumonge|BI||-3.974|29.439|2|56
Ābu Road|IN||24.48|72.782|5.5|56
Yongqing|CN||34.748|106.127|8|56
Castle Rock|US|CO|39.372|-104.856|-7|56
Linqiong|CN||30.416|103.461|8|56
Snizhne|UA||48.023|38.762|2|56
Greenwood|US|IN|39.614|-86.107|-5|56
Takizawa|JP||39.803|141.135|9|56
Brazlândia|BR||-15.679|-48.197|-3|56
At Tall|SY||33.61|36.311|3|56
Amuntai|ID||-2.418|115.249|8|56
Hà Giang|VN||22.823|104.984|7|56
Nuevo Casas Grandes|MX||30.416|-107.912|-6|56
Chicago Lawn|US|IL|41.775|-87.696|-6|56
Eminönü|TR||41.018|28.971|3|56
Hempstead|US|NY|40.706|-73.619|-5|56
Buthidaung Town|MM||20.875|92.53|6.5|56
Wellington|ZA||-33.64|19.011|2|56
Raxaul|IN||26.98|84.851|5.5|56
Moonniyur|IN||11.06|75.903|5.5|56
Novato|US|CA|38.107|-122.57|-8|56
Kettering|US|OH|39.69|-84.169|-5|56
Bellevue|US|NE|41.137|-95.891|-6|56
Tlokweng|BW||-24.669|25.971|2|56
Barwāni|IN||22.032|74.9|5.5|56
Qishan|CN||29.844|117.719|8|56
Vyaz’ma|RU||55.21|34.297|3|56
Buriticupu|BR||-4.321|-46.455|-3|55
Barrow in Furness|GB||54.111|-3.228|0|55
Videira|BR||-27.008|-51.152|-3|55
Besuki|ID||-7.734|113.698|7|55
Rîbniţa|MD||47.768|29.01|2|55
Aurora|CA||44.0|-79.466|-5|55
Lanshan|CN||33.936|117.725|8|55
Mangina|CD||0.604|29.31|2|55
Shoreline|US|WA|47.756|-122.342|-8|55
Decatur|US|AL|34.606|-86.983|-6|55
Luau|AO||-10.707|22.225|1|55
Oued Rhiou|DZ||35.961|0.919|1|55
Friedrichsfelde|DE||52.506|13.508|1|55
Anjiang|CN||27.319|110.103|8|55
San Fernando|TT||10.28|-61.468|-4|55
Xinqing|CN||48.287|129.523|8|55
Gapyeong|KR||37.831|127.511|9|55
Ksar Hellal|TN||35.648|10.89|1|55
Paramount|US|CA|33.889|-118.16|-8|55
Beledweyne|SO||4.736|45.204|3|55
Placetas|CU||22.314|-79.654|-5|55
Saint-Quentin|FR||49.849|3.288|1|55
Mpulungu|ZM||-8.762|31.114|2|55
Tønsberg|NO||59.268|10.408|1|55
Bisceglie|IT||41.243|16.501|1|55
Jaguare|BR||-23.544|-46.749|-3|55
Kottayam|IN||9.587|76.521|5.5|55
Pruszków|PL||52.171|20.812|1|55
Bozüyük|TR||39.908|30.037|3|55
Tiruttangal|IN||9.483|77.833|5.5|55
Minamiuonuma|JP||37.083|138.874|9|55
Bossangoa|CF||6.493|17.455|1|55
Taliwang|ID||-8.745|116.853|8|55
Port Arthur|US|TX|29.885|-93.942|-6|55
Petlād|IN||22.477|72.8|5.5|55
Dorbod|CN||46.861|124.442|8|55
Sesvete|HR||45.831|16.116|1|55
Yutan|CN||28.258|112.56|8|55
Abington|US|PA|40.121|-75.118|-5|55
Anderson|US|IN|40.105|-85.68|-5|55
Wedi|ID||-7.743|110.579|7|55
Jālaun|IN||26.145|79.337|5.5|55
Ahu|CN||34.377|118.603|8|55
Pátzcuaro|MX||19.513|-101.61|-6|55
Torrelavega|ES||43.349|-4.048|1|55
Hidaka|JP||35.917|139.362|9|55
Moreno|BR||-8.119|-35.092|-3|55
Mafra|BR||-26.111|-49.805|-3|55
Satte|JP||36.073|139.726|9|55
Djemmal|TN||35.622|10.757|1|55
Periya Semūr|IN||11.361|77.69|5.5|55
Ahlen|DE||51.763|7.889|1|55
Tamiami|US|FL|25.759|-80.398|-5|55
Aïn Defla|DZ||36.264|1.968|1|55
Três Pontas|BR||-21.367|-45.513|-3|55
Kas|SD||12.51|24.285|2|55
Paris 05 Panthéon|FR||48.845|2.347|1|55
Nazarovo|RU||56.011|90.417|7|55
Hulu Langat|MY||3.114|101.814|8|55
Rubizhne|UA||49.008|38.38|2|55
Villa Bruzual|VE||9.332|-69.12|-4|55
Rāmganj|BD||23.101|90.85|6|55
Madhupur|IN||24.274|86.639|5.5|55
Dhūri|IN||30.368|75.868|5.5|55
Pazardzhik|BG||42.199|24.333|2|55
Klimovsk|RU||55.364|37.53|3|55
South Croydon|GB||51.362|-0.094|0|55
Towson|US|MD|39.401|-76.602|-5|55
Naic|PH||14.318|120.766|8|55
Challakere|IN||14.318|76.652|5.5|55
Bayan|CN||46.076|127.394|8|55
Etāwa|IN||24.184|78.203|5.5|55
Zouérat|MR||22.735|-12.471|0|55
North Chicopee|US|MA|42.183|-72.6|-5|55
Shijōnawate|JP||34.733|135.683|9|55
Elda|ES||38.478|-0.792|1|55
Paraíso do Tocantins|BR||-10.176|-48.867|-3|55
Drean|DZ||36.685|7.751|1|55
Licha|CN||36.057|119.783|8|55
Pingjin|CN||30.612|107.545|8|55
Chiplūn|IN||17.533|73.509|5.5|55
Uptown|US|IL|41.966|-87.653|-6|55
Cần Giờ|VN||10.411|106.955|7|55
Mandlā|IN||22.599|80.371|5.5|55
Ābyek|IR||36.067|50.55|3.5|55
Biel/Bienne|CH||47.137|7.246|1|55
Sarasota|US|FL|27.336|-82.531|-5|55
Šabac|RS||44.747|19.69|1|55
Narail|BD||23.155|89.495|6|55
Kalasin|TH||16.433|103.507|7|55
Lesnoy|RU||57.62|63.078|5|55
Canterbury|GB||51.279|1.08|0|55
Bhīmunipatnam|IN||17.89|83.452|5.5|55
Rybatskoye|RU||59.839|30.499|3|55
Olímpia|BR||-20.737|-48.915|-3|55
Eqbālīyeh|IR||36.231|49.925|3.5|55
Cepu|ID||-7.147|111.591|7|55
Kaga-Bandoro|CF||6.99|19.187|1|55
Uritsk|RU||59.839|30.175|3|55
União da Vitória|BR||-26.23|-51.086|-3|55
Luang Prabang|LA||19.893|102.153|7|55
Sharifabad|PK||33.434|73.363|5|55
Canoinhas|BR||-26.177|-50.39|-3|55
Mawlai-Mawïong|IN||25.623|91.882|5.5|55
Cuango-Luzamba|AO||-9.146|18.045|1|55
Caxito|AO||-8.578|13.664|1|55
Shilin|CN||24.819|103.332|8|55
Jinotega|NI||13.091|-86.002|-6|55
Zamoskvorech’ye|RU||55.733|37.633|3|55
Pokrovskoye-Streshnëvo|RU||55.808|37.458|3|55
Berëzovskiy|RU||55.67|86.275|7|55
Waterloo|SL||8.339|-13.071|0|55
Dunfermline|GB||56.072|-3.459|0|55
Dompu|ID||-8.537|118.463|8|55
Kavanur|IN||12.996|80.075|5.5|55
Reghaïa|DZ||36.736|3.34|1|55
Liguo|CN||34.553|117.333|8|55
Huangnihe|CN||43.558|128.024|8|55
Viljoenskroon|ZA||-27.208|26.949|2|55
Tallang-dong|KR||33.49|126.475|9|55
Saint-Jérôme|CA||45.78|-74.004|-5|55
Cypress Hills|US|NY|40.677|-73.891|-5|55
West Haven|US|CT|41.271|-72.947|-5|55
Miyakojima|JP||24.79|125.311|9|55
Rosemead|US|CA|34.081|-118.073|-8|55
Sabinas|MX||27.856|-101.117|-6|55
Bad Salzuflen|DE||52.086|8.744|1|55
Cuenca|ES||40.067|-2.133|1|55
Euskirchen|DE||50.661|6.787|1|55
Estancia|PH||11.455|123.152|8|55
Yecheon|KR||36.657|128.455|9|55
Edgewater|US|IL|41.983|-87.664|-6|55
Pithāpuram|IN||17.117|82.253|5.5|55
Al Khafjī|SA||28.439|48.491|3|55
Jackson|US|NJ|39.776|-74.862|-5|55
Highland|US|CA|34.128|-117.209|-8|55
Kāndi|IN||23.959|88.04|5.5|55
San José de las Lajas|CU||22.961|-82.152|-5|55
Jonquière|CA||48.416|-71.249|-5|55
Jelgava|LV||56.65|23.713|2|55
Mamoudzou|YT||-12.782|45.229|3|55
Meerbusch|DE||51.253|6.688|1|55
Sangarédi|GN||11.1|-13.767|0|55
Idappadi|IN||11.586|77.839|5.5|55
Manzhouli|CN||49.6|117.433|8|55
Caaguazú|PY||-25.471|-56.016|-3|55
Pontes e Lacerda|BR||-15.226|-59.335|-4|55
Huguo|CN||28.586|105.367|8|55
Liuji|CN||34.358|117.053|8|55
Asenovgrad|BG||42.017|24.867|2|55
Sāhibābād Daulotpur|IN||28.747|77.115|5.5|55
Pozzo Strada|IT||45.068|7.625|1|55
Bandar Labuan|MY||5.283|115.254|8|55
Mount Prospect|US|IL|42.066|-87.937|-6|55
Punganūru|IN||13.367|78.572|5.5|55
Liangzhai|CN||34.5|116.75|8|55
Wolfenbüttel|DE||52.164|10.541|1|55
Huyton|GB||53.411|-2.839|0|55
Bhamo|MM||24.253|97.234|6.5|55
Leytonstone|GB||51.569|0.008|0|55
Rio de Mouro|PT||38.766|-9.328|0|55
Liaozhong|CN||41.506|122.724|8|55
Hürth|DE||50.871|6.868|1|55
Luputa|CD||-7.162|23.701|2|55
Barry|GB||51.4|-3.284|0|55
Odienné|CI||9.505|-7.564|0|55
San Josecito|VE||7.661|-72.22|-4|55
Boghni|DZ||36.542|3.953|1|55
Niort|FR||46.323|-0.459|1|55
Ghātāl|IN||22.662|87.734|5.5|55
Burauen|PH||10.976|124.893|8|55
Odivelas|PT||38.793|-9.184|0|55
Hamura|JP||35.762|139.32|9|55
Colton|US|CA|34.074|-117.314|-8|55
San Marcos|SV||13.661|-89.183|-6|55
Encanto|US|AZ|33.479|-112.078|-7|55
Sibonga|PH||10.017|123.617|8|55
Konan|JP||34.999|136.097|9|55
Jāfarābād|IN||28.679|77.271|5.5|55
Palmares|BR||-8.683|-35.592|-3|55
Wangji|CN||33.983|117.75|8|55
Belfort|FR||47.642|6.854|1|55
Giurgiu|RO||43.887|25.963|2|55
Sāgar|IN||14.165|75.029|5.5|55
Sihor|IN||21.711|71.962|5.5|55
Huacho|PE||-11.117|-77.606|-5|55
Mūndka|IN||28.68|77.03|5.5|55
Al Mayādīn|SY||35.02|40.452|3|55
Belorechensk|RU||44.77|39.872|3|55
El Banco|CO||9.001|-73.976|-5|55
San Bernardino Tlaxcalancingo|MX||19.029|-98.277|-6|55
Himimachi|JP||36.856|136.988|9|55
Dumyāţ al Jadīdah|EG||31.435|31.675|2|55
Bafang|CM||5.157|10.177|1|55
Chelghoum el Aïd|DZ||36.163|6.167|1|54
Deglur|IN||18.548|77.577|5.5|54
Meikle Earnock|GB||55.75|-4.033|0|54
Hamilton|GB||55.767|-4.033|0|54
Madhepura|IN||25.921|86.793|5.5|54
Modica|IT||36.859|14.76|1|54
Nanzhou|CN||29.364|112.407|8|54
Pocatello|US|ID|42.871|-112.446|-7|54
Bradenton|US|FL|27.499|-82.575|-5|54
Buíque|BR||-8.623|-37.156|-3|54
Pasir Ris New Town|SG||1.372|103.948|8|54
Pirojpur|BD||22.58|89.975|6|54
Swedru|GH||5.537|-0.7|0|54
Bukit Tengah|MY||5.346|100.439|8|54
Bārāmati|IN||18.152|74.578|5.5|54
Mahāsamund|IN||21.107|82.095|5.5|54
Margareten|AT||48.185|16.354|1|54
Narva|EE||59.377|28.19|2|54
Rogers Park|US|IL|42.009|-87.667|-6|54
Jinka|ET||5.65|36.65|3|54
Nelson|NZ||-41.271|173.284|12|54
Ain El Aouda|MA||33.803|-6.795|1|54
Xóm Cái Nước|VN||9.8|105.1|7|54
Weymouth|US|MA|42.221|-70.94|-5|54
Sittingbourne|GB||51.341|0.733|0|54
Port Charlotte|US|FL|26.976|-82.091|-5|54
Tramandaí|BR||-29.985|-50.134|-3|54
Tharyarwady|MM||17.654|95.788|6.5|54
Yunjin|CN||29.082|105.643|8|54
Normal|US|IL|40.514|-88.991|-6|54
Medianeira|BR||-25.295|-54.094|-3|54
Ajaccio|FR||41.919|8.738|1|54
Jagüey Grande|CU||22.526|-81.129|-5|54
Javānrūd|IR||34.807|46.491|3.5|54
Eisenzicken|AT||47.276|16.259|1|54
Macclesfield|GB||53.26|-2.126|0|54
Az̧ Z̧a‘āyin|QA||25.577|51.483|3|54
Teramo|IT||42.661|13.699|1|54
Bahlā’|OM||22.979|57.305|4|54
Sidhi|IN||24.404|81.88|5.5|54
Luojing|CN||31.478|121.339|8|54
Zehlendorf|DE||52.433|13.25|1|54
Krasnokamensk|RU||50.093|118.032|9|54
Guapimirim|BR||-22.537|-42.982|-3|54
Spring|US|TX|30.08|-95.417|-6|54
Presidente Franco|PY||-25.564|-54.611|-3|54
Allapattah|US|FL|25.815|-80.224|-5|54
Okaya|JP||36.057|138.045|9|54
Durbanville|ZA||-33.831|18.649|2|54
Dullewala|PK||31.834|71.436|5|54
Kérou|BJ||10.826|2.105|1|54
Pir Jo Goth|PK||27.592|68.618|5|54
Hietzing|AT||48.186|16.297|1|54
Gravesend|GB||51.442|0.371|0|54
Zürich (Kreis 11)|CH||47.423|8.522|1|54
Pemangkat|ID||1.167|108.967|7|54
Richland|US|WA|46.286|-119.284|-8|54
Eastleigh|GB||50.967|-1.35|0|54
Zinacantepec|MX||19.284|-99.734|-6|54
Euless|US|TX|32.837|-97.082|-6|54
Sau Mau Ping|HK||22.32|114.235|8|54
Dhanmondi|BD||23.74|90.385|6|54
Kupchino|RU||59.859|30.388|3|54
Eldorado|AR||-26.405|-54.618|-3|54
Kāsaragod|IN||12.498|74.99|5.5|54
Garhchiroli|IN||20.181|80.005|5.5|54
Blue Springs|US|MO|39.017|-94.282|-6|54
São Gonçalo do Amarante|BR||-3.607|-38.968|-3|54
Pakenham|AU||-38.07|145.474|10|54
Cajicá|CO||4.919|-74.028|-5|54
Koumra|TD||8.916|17.55|1|54
East Pensacola Heights|US|FL|30.429|-87.18|-6|54
Kalamata|GR||37.039|22.113|2|54
As Sāḩil|EG||27.063|31.344|2|54
Puttūr|IN||13.442|79.553|5.5|54
Diffa|NE||13.315|12.611|1|54
Jalor|IN||25.346|72.616|5.5|54
Nirgua|VE||10.15|-68.565|-4|54
Samāna|IN||30.154|76.199|5.5|54
Bangassou|CF||4.741|22.818|1|54
Cerignola|IT||41.265|15.896|1|54
Aranjuez|ES||40.031|-3.602|1|54
Rāzampeta|IN||14.195|79.159|5.5|54
Wāri|IN||21.153|79.008|5.5|54
Chilanga Township|ZM||-15.571|28.27|2|54
Kwaggafontein|ZA||-25.327|28.942|2|54
Shella|IN||25.179|91.64|5.5|54
Hacienda Heights|US|CA|33.993|-117.969|-8|54
Fangcun|CN||34.086|117.474|8|54
Palmaner|IN||13.2|78.747|5.5|54
Xihu|TW||23.957|120.479|8|54
Kavála|GR||40.94|24.407|2|54
Deolāli|IN||19.944|73.834|5.5|54
Lozova|UA||48.891|36.314|2|54
Nuevitas|CU||21.544|-77.265|-5|54
Suzaka|JP||36.65|138.317|9|54
Vannes|FR||47.657|-2.762|1|54
Kanakapura|IN||12.547|77.42|5.5|54
Schweinfurt|DE||50.049|10.222|1|54
Ribeira do Pombal|BR||-10.834|-38.536|-3|54
Wokha|IN||26.097|94.258|5.5|54
Altuf’yevskiy|RU||55.883|37.583|3|54
Ozone Park|US|NY|40.677|-73.844|-5|54
Neustadt an der Weinstraße|DE||49.35|8.139|1|54
Trani|IT||41.277|16.41|1|54
Sartrouville|FR||48.948|2.192|1|54
Druzhkivka|UA||48.62|37.525|2|54
Umred|IN||20.854|79.325|5.5|54
Şabbāshahr|IR||35.58|51.114|3.5|54
Yongjian|CN||25.425|100.212|8|54
Bandar-e Torkaman|IR||36.901|54.072|3.5|54
Iwade|JP||34.25|135.317|9|54
Maisons-Alfort|FR||48.812|2.439|1|54
Kālna|IN||23.219|88.363|5.5|54
Huesca|ES||42.136|-0.409|1|54
Xiazhuang|CN||25.4|100.833|8|54
Barbosa|CO||6.438|-75.331|-5|54
Timashyovsk|RU||45.617|38.945|3|54
Saint-Louis|RE||-21.286|55.411|4|54
Mingcun|CN||36.754|119.641|8|54
Severomorsk|RU||69.069|33.408|3|54
Pandamaran|MY||3.011|101.421|8|54
Phong Thạnh|VN||9.324|105.346|7|54
Chaniá|GR||35.511|24.029|2|54
Siena|IT||43.318|11.331|1|54
Mondlo|ZA||-27.983|30.718|2|54
Domodedovo|RU||55.442|37.754|3|54
Chenārān|IR||36.645|59.121|3.5|54
Briarwood|US|NY|40.709|-73.815|-5|54
Eger|HU||47.903|20.373|1|54
Pallichal|IN||8.45|77.026|5.5|54
Jacona de Plancarte|MX||19.956|-102.306|-6|54
Pīshvā|IR||35.308|51.727|3.5|54
Tāndoni|IN||10.926|78.094|5.5|54
Pārvatipuram|IN||18.784|83.426|5.5|54
Lingcheng|CN||33.816|118.114|8|54
Cathedral City|US|CA|33.78|-116.465|-8|54
Meaux|FR||48.96|2.879|1|54
Lakewood|US|NJ|40.098|-74.218|-5|54
Kericho|KE||-0.368|35.283|3|54
Portici|IT||40.816|14.337|1|54
Vyshniy Volochëk|RU||57.589|34.569|3|54
Kotharia|IN||22.234|70.819|5.5|54
Ottapalam|IN||10.774|76.378|5.5|54
Al Ibrāhīmīyah|EG||30.719|31.563|2|54
Kurihama|JP||35.228|139.702|9|54
Elyria|US|OH|41.368|-82.108|-5|54
Mongo|TD||12.185|18.688|1|54
Pulheim|DE||51.0|6.806|1|54
Bỉm Sơn|VN||20.078|105.86|7|54
Dīdwāna|IN||27.401|74.575|5.5|54
Jardines de la Silla|MX||25.629|-100.188|-6|54
Ostrołęka|PL||53.086|21.576|1|54
Starachowice|PL||51.037|21.071|1|54
Markala|ML||13.684|-6.074|0|54
Pensacola|US|FL|30.421|-87.217|-6|54
Wheaton|US|IL|41.866|-88.107|-6|54
Kintampo|GH||8.056|-1.731|0|54
Mercedes|PH||14.109|123.011|8|54
Assi Bou Nif|DZ||35.692|-0.499|1|54
Commerce City|US|CO|39.808|-104.934|-7|54
Santiago Teyahualco|MX||19.66|-99.125|-6|54
Begampur|IN||28.727|77.067|5.5|54
Charikar|AF||35.014|69.171|4.5|54
Arao|JP||32.979|130.446|9|54
Jinding|CN||26.439|99.441|8|54
Blois|FR||47.594|1.329|1|54
Smethwick|GB||52.493|-1.967|0|54
Al Marāghah|EG||26.7|31.605|2|54
Safaga|EG||26.749|33.939|2|54
Hoboken|US|NJ|40.744|-74.032|-5|54
Watsonville|US|CA|36.91|-121.757|-8|54
Kongoussi|BF||13.326|-1.535|0|54
Gaddi Annaram|IN||17.367|78.524|5.5|54
Coatepec|MX||19.452|-96.961|-6|54
Dumraon|IN||25.553|84.151|5.5|54
Miyoshi|JP||34.8|132.85|9|54
Anapa|RU||44.895|37.316|3|54
El Kef|TN||36.174|8.705|1|54
Évora|PT||38.566|-7.904|0|54
Frýdek-Místek|CZ||49.683|18.35|1|54
San Bartolomé de Tirajana|ES||27.925|-15.573|0|54
Pamplona|CO||7.376|-72.648|-5|54
Nerupperichchal|IN||11.161|77.374|5.5|54
Ercolano|IT||40.808|14.35|1|54
Goshogawara|JP||40.804|140.441|9|54
Nihommatsu|JP||37.583|140.433|9|54
Lake Havasu City|US|AZ|34.484|-114.322|-7|54
Qingxichang|CN||28.404|108.904|8|54
Papantla de Olarte|MX||20.447|-97.325|-6|54
Jaggaiahpet|IN||16.892|80.096|5.5|54
Hvidovre|DK||55.643|12.477|1|54
Jinhua|CN||26.538|99.917|8|54
Les Abymes|GP||16.273|-61.505|-4|54
Buguruslan|RU||53.655|52.442|5|54
El Viejo|NI||12.663|-87.167|-6|54
Inada|JP||36.433|140.517|9|54
Menemen|TR||38.608|27.069|3|53
Woburn|CA||43.767|-79.228|-5|53
Extrema|BR||-22.855|-46.318|-3|53
Braintree|GB||51.878|0.553|0|53
Ilo|PE||-17.632|-71.341|-5|53
Buzhuang|CN||36.912|119.557|8|53
Rampur Hat|IN||24.177|87.783|5.5|53
Brive-la-Gaillarde|FR||45.159|1.533|1|53
Chystyakove|UA||48.039|38.597|2|53
Klinteby Frihed|DK||55.197|11.596|1|53
Avedøre|DK||55.627|12.456|1|53
Khanapuram Haveli|IN||17.262|80.168|5.5|53
Arles|FR||43.677|4.63|1|53
Goālpāra|IN||26.177|90.626|5.5|53
Little Havana|US|FL|25.768|-80.233|-5|53
Tuni|IN||17.359|82.546|5.5|53
Shiquan|CN||33.041|108.236|8|53
Revere|US|MA|42.408|-71.012|-5|53
Yangtun|CN||34.883|116.883|8|53
Weymouth|GB||50.614|-2.46|0|53
Porto Feliz|BR||-23.215|-47.524|-3|53
Chortoq|UZ||41.069|71.824|5|53
Suphan Buri|TH||14.474|100.122|7|53
Beauvais|FR||49.433|2.083|1|53
Laxmangarh|IN||27.823|75.028|5.5|53
São Miguel dos Campos|BR||-9.781|-36.094|-3|53
Río Tercero|AR||-32.177|-64.113|-3|53
Zhangfeng|CN||24.191|97.802|8|53
Sotsmisto|UA||48.737|37.591|2|53
Shāhpur|IN||16.696|76.842|5.5|53
West New York|US|NJ|40.788|-74.014|-5|53
Itabirito|BR||-20.253|-43.801|-3|53
Tutóia|BR||-2.762|-42.274|-3|53
Los Polvorines|AR||-34.503|-58.706|-3|53
Voi|KE||-3.396|38.556|3|53
Granja|BR||-3.12|-40.826|-3|53
Bhongīr|IN||17.515|78.886|5.5|53
Chaozhou|TW||22.55|120.541|8|53
Tōkamachi|JP||37.133|138.767|9|53
Kelenföld|HU||47.466|19.031|1|53
Puttūr|IN||12.76|75.202|5.5|53
Chaeryŏng-ŭp|KP||38.399|125.616|9|53
Yucaipa|US|CA|34.034|-117.043|-8|53
Ullagaram|IN||12.979|80.197|5.5|53
Châteauroux|FR||46.812|1.694|1|53
São Tomé|ST||0.338|6.73|0|53
Sri Dūngargarh|IN||28.096|74.009|5.5|53
Kateríni|GR||40.27|22.506|2|53
Ayodhya|IN||26.799|82.205|5.5|53
Natitingou|BJ||10.304|1.38|1|53
Montesilvano|IT||42.511|14.145|1|53
Sampang|ID||-7.187|113.239|7|53
Mubarakpur|IN||26.089|83.291|5.5|53
Pathum Wan|TH||13.737|100.523|7|53
Consolação|BR||-23.552|-46.657|-3|53
Taquara|BR||-29.651|-50.781|-3|53
Ōami|JP||35.517|140.317|9|53
Yousuo|CN||26.025|100.068|8|53
Amalāpuram|IN||16.579|82.006|5.5|53
Gilroy|US|CA|37.006|-121.568|-8|53
Tomé|CL||-36.618|-72.956|-4|53
Hell-Ville|MG||-13.397|48.267|3|53
Arsikere|IN||13.314|76.257|5.5|53
Fryazevo|RU||55.733|38.465|3|53
Vallecas|ES||40.383|-3.617|1|53
Phaltan|IN||17.991|74.432|5.5|53
Kabale|UG||-1.249|29.99|3|53
Zhaozhuang|CN||34.739|116.456|8|53
Poinciana|US|FL|28.14|-81.458|-5|53
Ashta|IN||23.018|76.722|5.5|53
Sandīla|IN||27.07|80.515|5.5|53
Tingo María|PE||-9.295|-75.996|-5|53
Santa Isabel|BR||-23.316|-46.221|-3|53
Silivri|TR||41.074|28.246|3|53
Cholet|FR||47.059|-0.88|1|53
Novena|SG||1.317|103.844|8|53
Zawiercie|PL||50.488|19.417|1|53
Artur Nogueira|BR||-22.573|-47.172|-3|53
Ar Rastan|SY||34.927|36.732|3|53
Sinan|KR||34.826|126.109|9|53
Bagheria|IT||38.079|13.512|1|53
Rondon do Pará|BR||-4.776|-48.067|-3|53
Vikārābād|IN||17.338|77.904|5.5|53
Naka|JP||36.05|140.167|9|53
Gummersbach|DE||51.026|7.565|1|53
Cava Dè Tirreni|IT||40.7|14.708|1|53
Baruipur|IN||22.365|88.433|5.5|53
Rioverde|MX||21.931|-99.995|-6|53
Tanjungagung|ID||-3.937|103.805|7|53
Beberibe|BR||-4.18|-38.131|-3|53
Wat Tha Phra|TH||13.735|100.476|7|53
Oosterhout|NL||51.645|4.86|1|53
Gulariyā|NP||28.206|81.345|5.75|53
Banes|CU||20.961|-75.723|-5|53
Miryang|KR||35.493|128.749|9|53
Fréjus|FR||43.433|6.736|1|53
Zaragoza|PH||15.449|120.796|8|53
Butterworth|ZA||-32.331|28.15|2|53
University of Texas|US|TX|30.286|-97.739|-6|53
Al Sajaah|AE||25.315|55.632|4|53
Lahbab|AE||25.038|55.591|4|53
‘Izbat ‘Alī as Sayyid|EG||31.157|30.148|2|53
Nāyf|AE||25.271|55.303|4|53
Thái Bình|VN||20.45|106.34|7|53
Wilhelmsburg|DE||53.493|10.014|1|53
Hatogaya-honchō|JP||35.833|139.743|9|53
Ciudad de Huajuapan de León|MX||17.808|-97.78|-6|53
Mediaş|RO||46.167|24.35|2|53
Khanzhonkivskyi|UA||48.095|38.042|2|53
Ben Jerrar|MA||30.262|-9.504|1|53
Bartolomé Masó|CU||20.167|-76.944|-5|53
Bitlis|TR||38.401|42.108|3|53
Kingsport|US|TN|36.548|-82.562|-5|53
Swakopmund|NA||-22.678|14.527|2|53
Svyatoshyn|UA||50.463|30.346|2|53
Choudwar|IN||20.539|85.915|5.5|53
Tangzhang|CN||34.148|117.254|8|53
Levittown|US|PA|40.155|-74.829|-5|53
Alexandroupoli|GR||40.85|25.876|2|53
Aversa|IT||40.973|14.207|1|53
Piedade|BR||-23.712|-47.428|-3|53
Shāhābād|IN||17.131|76.944|5.5|53
Waiblingen|DE||48.832|9.316|1|53
Nueva Guinea|NI||11.688|-84.456|-6|53
Palm Beach Gardens|US|FL|26.823|-80.139|-5|53
Pantin|FR||48.894|2.409|1|53
Velletri|IT||41.686|12.778|1|53
Tha Maka|TH||13.9|99.767|7|53
São Miguel do Guamá|BR||-1.627|-47.483|-3|53
Xinguara|BR||-7.098|-49.944|-3|53
Sultānganj|IN||25.238|86.736|5.5|53
Congonhas|BR||-20.505|-43.859|-3|53
Enerhodar|UA||47.49|34.662|2|53
Patuto|PH||14.117|120.967|8|53
Mandi Dabwāli|IN||29.966|74.7|5.5|53
Tân Uyên|VN||11.084|106.788|7|53
Buseresere|TZ||-3.049|31.885|3|53
Lingwu|CN||38.102|106.34|8|53
Lyon 06|FR||45.768|4.851|1|53
Taoyuan|CN||33.853|117.77|8|53
'Alī Ābād-e Katūl|IR||36.91|54.867|3.5|53
Imara Daima Estate|KE||-1.323|36.88|3|53
Verviers|BE||50.589|5.862|1|53
Bordj el Bahri|DZ||36.791|3.25|1|53
San José del Guaviare|CO||2.568|-72.64|-5|53
Delmiro Gouveia|BR||-9.389|-37.999|-3|53
Nordhorn|DE||52.431|7.068|1|53
Cocorote|VE||10.32|-68.783|-4|53
Āgaro|ET||7.85|36.65|3|53
Port Shepstone|ZA||-30.741|30.455|2|53
Adilcevaz|TR||38.799|42.732|3|53
Trichardt|ZA||-26.492|29.229|2|53
Saint-Brieuc|FR||48.515|-2.768|1|53
Konch|IN||25.995|79.151|5.5|53
Yokkaichi|JP||33.535|131.328|9|53
São Francisco|BR||-15.949|-44.864|-3|53
Milford|US|CT|41.222|-73.056|-5|53
Beisu|CN||38.155|114.807|8|53
Bandar-e Genāveh|IR||29.579|50.517|3.5|53
Cửa Nam|VN||21.021|105.852|7|53
Bāprola|IN||28.641|77.014|5.5|53
Kota Tinggi|MY||1.738|103.9|8|53
Mariendorf|DE||52.438|13.381|1|53
Delano|US|CA|35.769|-119.247|-8|53
Colcapirhua|BO||-17.386|-66.238|-4|53
Universitäts- und Hansestadt Greifswald|DE||54.089|13.402|1|53
West Sacramento|US|CA|38.58|-121.53|-8|53
Wulingyuan|CN||29.349|110.544|8|53
Malingshan|CN||34.204|118.356|8|53
Yartsevo|RU||55.065|32.697|3|53
Huntersville|US|NC|35.411|-80.843|-5|53
Pabbi|PK||34.01|71.794|5|53
Krasnokamsk|RU||58.079|55.756|5|53
Venkatagiri|IN||13.96|79.58|5.5|53
Ergani|TR||38.269|39.754|3|53
Perth Amboy|US|NJ|40.507|-74.265|-5|53
Río Grande|AR||-53.788|-67.71|-3|53
Cuxhaven|DE||53.868|8.699|1|53
Sherman Oaks|US|CA|34.151|-118.449|-8|53
São Francisco do Sul|BR||-26.243|-48.638|-3|53
Ridder|KZ||50.345|83.516|5|53
Shiogama|JP||38.317|141.033|9|53
Hualong|CN||36.946|118.589|8|53
Wetzlar|DE||50.561|8.505|1|53
Porto Ferreira|BR||-21.854|-47.479|-3|53
Bau|MY||1.417|110.15|8|53
Palapye|BW||-22.546|27.125|2|53
Boadilla del Monte|ES||40.405|-3.878|1|53
Ålesund|NO||62.472|6.155|1|53
Kahnūj|IR||27.94|57.7|3.5|53
Utrera|ES||37.185|-5.781|1|53
Dianbu|CN||36.702|120.351|8|53
Ţūkh|EG||30.355|31.201|2|53
Zabīd|YE||14.195|43.315|3|53
Southaven|US|MS|34.989|-90.013|-6|53
Vila Guilherme|BR||-23.509|-46.606|-3|53
Brentwood|GB||51.621|0.306|0|53
Niono|ML||14.251|-5.987|0|53
Imbituba|BR||-28.24|-48.67|-3|53
Dabhel|IN||20.41|72.883|5.5|53
Amora|PT||38.63|-9.116|0|53
Saint Peters|US|MO|38.8|-90.627|-6|53
Daxing|CN||27.264|100.864|8|53
Terbanggi Besar|ID||-4.879|105.218|7|53
Maiquetía|VE||10.595|-66.956|-4|53
Puji|CN||36.132|119.721|8|53
Downtown DC|US|DC|38.894|-77.02|-5|53
Caucagüito|VE||10.487|-66.738|-4|53
Pryluky|UA||50.595|32.384|2|53
Lalian|PK||31.825|72.801|5|53
Harrisonburg|US|VA|38.45|-78.869|-5|53
Corroios|PT||38.64|-9.151|0|53
Biswān|IN||27.496|80.996|5.5|53
Peabody|US|MA|42.528|-70.929|-5|53
Lautoka|FJ||-17.617|177.45|12|52
Thongwa|MM||16.76|96.525|6.5|52
Qabula|PK||30.178|73.065|5|52
Placentia|US|CA|33.872|-117.87|-8|52
Jaén|PE||-5.707|-78.808|-5|52
Siruguppa|IN||15.63|76.892|5.5|52
Kosi|IN||27.794|77.437|5.5|52
Jette|BE||50.873|4.334|1|52
Lenexa|US|KS|38.954|-94.734|-6|52
DeSoto|US|TX|32.59|-96.857|-6|52
Mollet del Vallès|ES||41.54|2.213|1|52
Pursat|KH||12.539|103.919|7|52
Pir Mahal|PK||30.767|72.435|5|52
Ciudad Bolivia|VE||8.353|-70.571|-4|52
Burlington|US|NC|36.096|-79.438|-5|52
Sironj|IN||24.103|77.691|5.5|52
Nametil|MZ||-15.72|39.343|2|52
Menden|DE||51.443|7.778|1|52
Montauban|FR||44.018|1.354|1|52
Tomiya|JP||38.393|140.886|9|52
South Hill|US|WA|47.141|-122.27|-8|52
Kyaiklat|MM||16.445|95.724|6.5|52
Tarhuna|LY||32.435|13.633|2|52
Charleville-Mézières|FR||49.769|4.725|1|52
Albi|FR||43.93|2.148|1|52
Campos do Jordão|BR||-22.739|-45.591|-3|52
Al ‘Azīzīyah|LY||32.532|13.018|2|52
Xingqiao|CN||30.399|120.252|8|52
Jangaon|IN||17.726|79.152|5.5|52
Esher|GB||51.37|-0.367|0|52
Ivato|MG||-18.8|47.483|3|52
Mithi|PK||24.737|69.797|5|52
Daudnagar|IN||25.035|84.401|5.5|52
Zalău|RO||47.2|23.05|2|52
Metrotown|CA||49.225|-123.0|-8|52
Hannan|JP||34.333|135.25|9|52
Elkhart|US|IN|41.682|-85.977|-5|52
Bergkamen|DE||51.616|7.645|1|52
Kamifukuoka|JP||35.873|139.514|9|52
Frechen|DE||50.915|6.812|1|52
Óbidos|BR||-1.917|-55.518|-3|52
La Crosse|US|WI|43.801|-91.24|-6|52
Chagni|ET||10.956|36.505|3|52
Eilat|IL||29.558|34.948|2|52
Dandeli|IN||15.267|74.617|5.5|52
Ramapuram|IN||13.032|80.182|5.5|52
Welland|CA||42.983|-79.25|-5|52
Plottier|AR||-38.967|-68.233|-3|52
Oak Park|US|IL|41.885|-87.784|-6|52
Mansoûra|DZ||34.862|-1.339|1|52
Ponticelli|IT||40.854|14.33|1|52
Noshiro|JP||40.208|140.027|9|52
Campo Belo|BR||-20.897|-45.277|-3|52
Songlingcun|CN||40.294|118.271|8|52
Santo Estêvão|BR||-12.43|-39.251|-3|52
Tengréla|CI||10.481|-6.407|0|52
Florissant|US|MO|38.789|-90.323|-6|52
Hruzkyi|UA||48.065|37.936|2|52
Taquaritinga|BR||-21.406|-48.505|-3|52
Kalamansig|PH||6.552|124.051|8|52
Fryazino|RU||55.961|38.046|3|52
Sammamish|US|WA|47.642|-122.08|-8|52
Yunshan|CN||36.824|120.226|8|52
Maluñgun|PH||6.279|125.282|8|52
Kakata|LR||6.531|-10.354|0|52
Kobryn|BY||52.212|24.356|3|52
Matamoros|MX||25.527|-103.228|-6|52
Hervey Bay|AU||-25.288|152.769|10|52
Cangandala|AO||-9.783|16.433|1|52
Pula|HR||44.868|13.848|1|52
Dapeng|CN||34.284|117.075|8|52
Victoria|PH||13.177|121.278|8|52
Sanzhuang|CN||35.503|119.172|8|52
Shiraoka|JP||36.018|139.66|9|52
Zarinsk|RU||53.708|84.943|7|52
São José do Rio Pardo|BR||-21.596|-46.889|-3|52
Inhumas|BR||-16.358|-49.496|-3|52
Wakefield|US|NY|40.898|-73.852|-5|52
Sé|MO||22.191|113.547|8|52
Matilda Estate|SG||1.399|103.903|8|52
Tres Arroyos|AR||-38.377|-60.276|-3|52
Mudhol|IN||16.334|75.283|5.5|52
Ban Talat Yai|TH||7.885|98.4|7|52
Erbaa|TR||40.669|36.568|3|52
Tavşanlı|TR||39.542|29.499|3|52
Arandas|MX||20.706|-102.345|-6|52
Albany|US|OR|44.637|-123.106|-8|52
Zhawa|CN||37.214|79.629|6|52
Sandwīp|BD||22.514|91.455|6|52
Antratsyt|UA||48.116|39.089|2|52
Jitai|CN||36.757|118.739|8|52
Ban Lak Song|TH||13.689|100.398|7|52
Hoffman Estates|US|IL|42.043|-88.08|-6|52
Nyagan|RU||62.141|65.394|5|52
Sar-e Pul|AF||36.215|65.932|4.5|52
Lichtenrade|DE||52.398|13.406|1|52
Ad Darwa|MA||33.375|-7.536|1|52
Tarbes|FR||43.234|0.071|1|52
Dobo|ID||-5.761|134.234|9|52
Davtashen|AM||40.216|44.481|4|52
Albany Park|US|IL|41.968|-87.723|-6|52
Fontenay-sous-Bois|FR||48.854|2.483|1|52
Kimry|RU||56.875|37.36|3|52
Mouscron|BE||50.745|3.206|1|52
Ar Riqqah|KW||29.146|48.095|3|52
Ta Khmau|KH||11.483|104.95|7|52
Zizhuang|CN||34.362|117.488|8|52
Parobé|BR||-29.629|-50.835|-3|52
Liangji|CN||33.964|117.969|8|52
Chake Chake|TZ||-5.246|39.767|3|52
Thodupuzha|IN||9.894|76.722|5.5|52
Methuen|US|MA|42.726|-71.191|-5|52
Kirumba|CD||-1.091|29.293|2|52
Pinar del Rey|ES||40.472|-3.647|1|52
Thomazeau|HT||18.653|-72.094|-5|52
Kariya|JP||34.751|134.387|9|52
Caetité|BR||-14.069|-42.475|-3|52
Glendora|US|CA|34.136|-117.865|-8|52
Lamía|GR||38.899|22.433|2|52
Sātkania|BD||22.076|92.05|6|52
Jūrmala|LV||56.968|23.77|2|52
Levoberezhnyy|RU||55.865|37.473|3|52
Wilmington|US|CA|33.78|-118.263|-8|52
Mokolo|CM||10.742|13.802|1|52
Huamantla|MX||19.315|-97.925|-6|52
Ānwén|CN||29.06|120.438|8|52
Izumi|JP||32.083|130.367|9|52
Lyon 09|FR||45.773|4.803|1|52
Al Aaroui|MA||35.011|-3.009|1|52
Dunstable|GB||51.886|-0.523|0|52
Ciudad Piar|VE||7.452|-63.32|-4|52
Port Macquarie|AU||-31.431|152.909|10|52
University Heights|CA||52.144|-106.579|-6|52
Nioro|ML||15.231|-9.594|0|52
Kepanjen|ID||-8.13|112.573|7|52
San Severo|IT||41.686|15.381|1|52
Queens Village|US|NY|40.727|-73.742|-5|52
Dashahe|CN||34.538|116.625|8|52
Roskilde|DK||55.642|12.08|1|52
Gjilan|XK||42.46|21.47|1|52
Usulután|SV||13.345|-88.44|-6|52
Brookhaven|US|GA|33.858|-84.34|-5|52
Évry|FR||48.633|2.44|1|52
Thị Trấn Phước Bửu|VN||10.535|107.402|7|52
Duzhou|CN||29.878|107.078|8|52
Corralillo|CU||22.982|-80.585|-5|52
Levittown|US|NY|40.726|-73.514|-5|52
Meybod|IR||32.25|54.017|3.5|52
Secondigliano|IT||40.9|14.267|1|52
Sa'dah|YE||16.94|43.764|3|52
Palm Desert|US|CA|33.723|-116.377|-8|52
Zhongxin|CN||26.617|101.272|8|52
Devakottai|IN||9.947|78.823|5.5|52
Bad Homburg vor der Höhe|DE||50.227|8.618|1|52
Porvoo|FI||60.392|25.665|2|52
Arwal|IN||25.243|84.666|5.5|52
Louveira|BR||-23.086|-46.951|-3|52
Willich|DE||51.264|6.547|1|52
Puertollano|ES||38.687|-4.107|1|52
Ostuncalco|GT||14.869|-91.621|-6|52
Weimiao|CN||34.583|117.067|8|52
Joplin|US|MO|37.084|-94.513|-6|52
Blora|ID||-6.97|111.419|7|52
Boundiali|CI||9.522|-6.487|0|52
Mahdia|TN||35.505|11.062|1|52
Orhangazi|TR||40.489|29.309|3|52
Coruripe|BR||-10.126|-36.176|-3|52
Baljurashi|SA||19.859|41.557|3|52
Enid|US|OK|36.396|-97.878|-6|52
Calvià|ES||39.566|2.506|1|52
Tiu Keng Leng|HK||22.299|114.251|8|52
Qishan|CN||34.633|116.8|8|52
Lower Sackville|CA||44.776|-63.679|-4|52
Kāliyāganj|IN||25.634|88.327|5.5|52
Nasīrābād|IN||26.305|74.734|5.5|52
Mampong|GH||7.063|-1.4|0|52
Léo|BF||11.1|-2.107|0|52
Būlāq Abū al ‘Ilā|EG||30.06|31.231|2|52
Saint John’s|AG||17.121|-61.843|-4|52
Bom Despacho|BR||-19.736|-45.252|-3|52
Ijebu-Jesa|NG||7.683|4.818|1|52
Wanguru|KE||-0.684|37.357|3|52
Vidnoye|RU||55.552|37.709|3|52
Qoryooley|SO||1.788|44.53|3|52
Morumbi|BR||-23.596|-46.708|-3|52
Bonita Springs|US|FL|26.34|-81.779|-5|52
São Lourenço|CN||22.189|113.535|8|52
Kasba Tadla|MA||32.598|-6.268|1|52
Irondequoit|US|NY|43.213|-77.58|-5|52
Zepu|CN||38.189|77.271|6|52
Yeonggwang|KR||35.278|126.512|9|52
Caldwell|US|ID|43.663|-116.687|-7|52
Segovia|ES||40.948|-4.118|1|52
Minnetonka|US|MN|44.913|-93.503|-6|52
En Nedjma|DZ||35.648|-0.57|1|52
Mikkeli|FI||61.689|27.272|2|52
Bitonto|IT||41.11|16.691|1|52
Liuquan|CN||34.434|117.298|8|52
Futtsu|JP||35.311|139.819|9|52
Morecambe|GB||54.068|-2.861|0|52
Baião|BR||-2.791|-49.672|-3|52
Pedregal|PA||9.066|-79.426|-5|52
Sagrada Família|ES||41.404|2.173|1|52
Shahr-e Bābak|IR||30.116|55.119|3.5|52
Pinellas Park|US|FL|27.843|-82.7|-5|52
Tagawa|JP||33.633|130.8|9|52
Xanxerê|BR||-26.877|-52.404|-3|52
Ibiporã|BR||-23.269|-51.048|-3|52
Tijucas|BR||-27.241|-48.634|-3|52
Battle Creek|US|MI|42.317|-85.178|-5|52
Maha Sarakham|TH||16.185|103.301|7|52
Khagaul|IN||25.579|85.046|5.5|52
Yeongam|KR||34.801|126.697|9|52
Redhill|GB||51.24|-0.17|0|52
Barinitas|VE||8.762|-70.412|-4|52
Tachilek|MM||20.448|99.881|6.5|52
Takāb|IR||36.401|47.113|3.5|52
Mazara del Vallo|IT||37.655|12.59|1|52
Renfrew-Collingwood|CA||49.245|-123.038|-8|52
Emden|DE||53.366|7.208|1|52
Welwyn Garden City|GB||51.802|-0.207|0|52
Cardona|PH||14.486|121.228|8|51
Sado|JP||38.025|138.359|9|51
Arganda|ES||40.301|-3.437|1|51
Miura|JP||35.14|139.619|9|51
Agustín Codazzi|CO||10.037|-73.236|-5|51
Zhefang|CN||24.267|98.283|8|51
Horsham|GB||51.063|-0.328|0|51
Casa Grande|US|AZ|32.88|-111.757|-7|51
Ksar Chellala|DZ||35.212|2.319|1|51
South Shore|US|IL|41.762|-87.578|-6|51
Mott Haven|US|NY|40.809|-73.923|-5|51
Viana|BR||-3.22|-45.004|-3|51
The Villages|US|FL|28.934|-81.96|-5|51
Grand Island|US|NE|40.925|-98.342|-6|51
Sūsangerd|IR||31.564|48.19|3.5|51
Changanācheri|IN||9.442|76.536|5.5|51
Haabersti|EE||59.423|24.647|2|51
Acre|IL||32.928|35.076|2|51
Đố Sơn|VN||20.714|106.789|7|51
Sanhui|CN||30.082|106.591|8|51
Lagoa da Prata|BR||-20.023|-45.544|-3|51
Jendouba|TN||36.501|8.78|1|51
Grapevine|US|TX|32.934|-97.078|-6|51
Währing|AT||48.226|16.345|1|51
Clamart|FR||48.803|2.267|1|51
Tŭytepa|UZ||41.032|69.363|5|51
Shorāpur|IN||16.521|76.757|5.5|51
Neu-Ulm|DE||48.393|10.011|1|51
Bol|TD||13.467|14.714|1|51
Stratford|US|CT|41.185|-73.133|-5|51
Uriangato|MX||20.142|-101.179|-6|51
Quíbor|VE||9.929|-69.62|-4|51
Māndvi|IN||22.833|69.352|5.5|51
El Nido|PH||11.186|119.396|8|51
Rajgangpur|IN||22.2|84.583|5.5|51
Patiya|BD||22.295|91.979|6|51
Kentwood|US|MI|42.869|-85.645|-5|51
Kangāvar|IR||34.504|47.965|3.5|51
Morrinhos|BR||-17.731|-49.099|-3|51
Tarma|PE||-11.419|-75.69|-5|51
Nkowakowa|ZA||-23.888|30.287|2|51
Chautārā|NP||27.776|85.713|5.75|51
Gopālganj|BD||23.223|90.06|6|51
Tulun|RU||54.568|100.577|8|51
Lingen|DE||52.523|7.326|1|51
Samfya|ZM||-11.365|29.557|2|51
Sapé|BR||-7.096|-35.233|-3|51
Marseille 10|FR||43.279|5.415|1|51
Venice|IT||45.437|12.333|1|51
Ozar|IN||20.095|73.928|5.5|51
Coronel Oviedo|PY||-25.446|-56.439|-3|51
Balţīm|EG||31.556|31.089|2|51
Barreiro|PT||38.663|-9.072|0|51
Peranāmpattu|IN||12.934|78.719|5.5|51
City of Milford (balance)|US|CT|41.224|-73.062|-5|51
Las Águilas|ES||40.382|-3.771|1|51
Dianzi|CN||36.901|119.866|8|51
Gumlā|IN||23.043|84.544|5.5|51
Châlons-en-Champagne|FR||48.954|4.367|1|51
Teoloyucan|MX||19.744|-99.181|-6|51
Tigard|US|OR|45.431|-122.771|-8|51
East Hartford|US|CT|41.782|-72.612|-5|51
Rāmnagar|IN||29.392|79.128|5.5|51
Vazhakkala|IN||10.012|76.326|5.5|51
Nichinan|JP||31.6|131.367|9|51
Dartford|GB||51.447|0.214|0|51
Siocon|PH||7.706|122.135|8|51
Lakewood|CA||52.108|-106.59|-6|51
Phra Nakhon|TH||13.765|100.499|7|51
Kabbasin|SY||36.433|37.569|3|51
Shujālpur|IN||23.407|76.71|5.5|51
Apple Valley|US|MN|44.732|-93.218|-6|51
Plainfield|US|NJ|40.634|-74.407|-5|51
Susono|JP||35.174|138.907|9|51
Qulsary|KZ||46.953|54.02|5|51
Leesburg|US|VA|39.116|-77.564|-5|51
Erftstadt|DE||50.815|6.794|1|51
Aïn Oulmene|DZ||35.923|5.296|1|51
Bejaâd|MA||32.771|-6.392|1|51
Kapchorwa|UG||1.401|34.45|3|51
Tirumangalam|IN||9.823|77.984|5.5|51
Krujë|AL||41.509|19.793|1|51
Bargny Guèdj|SN||14.687|-17.228|0|51
Bargny Ngoude|SN||14.694|-17.235|0|51
Panlong|CN||29.5|105.371|8|51
Tremembé|BR||-22.958|-45.549|-3|51
Sidlaghatta|IN||13.389|77.864|5.5|51
Fuchū|JP||34.388|132.51|9|51
El Bagre|CO||7.603|-74.81|-5|51
Miyako|JP||39.647|141.941|9|51
Leopoldina|BR||-21.532|-42.643|-3|51
Parsippany|US|NJ|40.858|-74.426|-5|51
Martin|SK||49.067|18.924|1|51
Musina|ZA||-22.349|30.041|2|51
Coral Gables|US|FL|25.721|-80.268|-5|51
Gangshang|CN||34.521|118.118|8|51
Neubrück|DE||51.134|6.639|1|51
Khurai|IN||24.044|78.33|5.5|51
Brejo da Madre de Deus|BR||-8.146|-36.371|-3|51
Kayna|CD||-0.609|29.172|2|51
Reservoir|AU||-37.717|145.0|10|51
Barra|BR||-11.089|-43.142|-3|51
Comal|ID||-6.905|109.535|7|51
Brejo Santo|BR||-7.493|-38.987|-3|51
Seydişehir|TR||37.419|31.845|3|51
Guanshan|CN||33.798|117.866|8|51
Ivanteyevka|RU||55.971|37.921|3|51
Puerto Berrío|CO||6.492|-74.403|-5|51
The Trails of Frisco|US|TX|33.161|-96.872|-6|51
Hilsa|IN||25.316|85.282|5.5|51
Sidi Taibi|MA||34.187|-6.682|1|51
Staines|GB||51.431|-0.506|0|51
Hikari|JP||33.955|131.95|9|51
Datong|CN||28.596|106.667|8|51
Khalkhāl|IR||37.618|48.529|3.5|51
Rampura Phul|IN||30.276|75.243|5.5|51
Kot Mumin|PK||32.188|73.03|5|51
Tadmur|SY||34.562|38.284|3|51
Pom Prap Sattru Phai|TH||13.758|100.513|7|51
The Hammocks|US|FL|25.671|-80.445|-5|51
Jesús Menéndez|CU||21.162|-76.478|-5|51
Ţarīf Kalbā|AE||25.07|56.331|4|51
Bunawan|PH||8.167|125.991|8|51
Ubauro|PK||28.164|69.731|5|51
Gostivar|MK||41.796|20.908|1|51
Fatwa|IN||25.51|85.305|5.5|51
Gombong|ID||-7.607|109.514|7|51
Tūndla|IN||27.215|78.237|5.5|51
Acayucan|MX||17.95|-94.914|-6|51
Żoliborz|PL||52.269|20.986|1|51
Az̧ Z̧ulayl|JO||32.121|36.28|3|51
la Vila de Gràcia|ES||41.403|2.157|1|51
Birkat as Sab‘|EG||30.629|31.082|2|51
Royal Leamington Spa|GB||52.285|-1.52|0|51
Mannārakkāt|IN||10.992|76.464|5.5|51
Shuijiang|CN||29.248|107.284|8|51
Teplice|CZ||50.64|13.825|1|51
Guaxupé|BR||-21.305|-46.713|-3|51
Tobias Barreto|BR||-11.184|-37.998|-3|51
Metpalle|IN||18.847|78.626|5.5|51
Whangarei|NZ||-35.732|174.324|12|51
Kosonsoy|UZ||41.249|71.547|5|51
Gurlan|UZ||41.841|60.393|5|51
Cimitarra|CO||6.314|-73.95|-5|51
Juruti|BR||-2.152|-56.092|-3|51
Babīlā|SY||33.471|36.331|3|51
Hà Đông|VN||20.971|105.779|7|51
Buckeye|US|AZ|33.37|-112.584|-7|51
Naya Gaon|IN||30.775|76.793|5.5|51
Repalle|IN||16.018|80.83|5.5|51
Hunsūr|IN||12.304|76.293|5.5|51
Kyōtango|JP||35.606|135.044|9|51
Vittoria|IT||36.952|14.528|1|51
Donetsk|RU||48.337|39.952|3|51
Tocumen|PA||9.089|-79.383|-5|51
Flagami|US|FL|25.762|-80.316|-5|51
Vigia|BR||-0.858|-48.142|-3|51
Phra Nakhon Si Ayutthaya|TH||14.352|100.577|7|51
Guanzhuang|CN||36.263|119.194|8|51
Barranqueras|AR||-27.481|-58.939|-3|51
Catalina Foothills|US|AZ|32.298|-110.919|-7|51
Boende|CD||-0.282|20.881|1|51
Salo|FI||60.383|23.133|2|51
Legionowo|PL||52.401|20.927|1|51
Yerba Buena|AR||-26.813|-65.295|-3|51
Narbonne|FR||43.184|3.001|1|51
Lahr|DE||48.34|7.869|1|51
Padang Serai|MY||5.513|100.554|8|51
Fuchūchō|JP||34.574|133.235|9|51
Chinú|CO||9.106|-75.398|-5|51
Belleville|CA||44.167|-77.383|-5|51
Gelendzhik|RU||44.58|38.066|3|51
Hinckley|GB||52.539|-1.376|0|51
Yasu|JP||35.101|136.018|9|51
Aspern|AT||48.218|16.483|1|51
Rajanpur|PK||29.104|70.33|5|51
Mao|TD||14.123|15.312|1|51
Manaung|MM||18.855|93.729|6.5|51
Saint-Malo|FR||48.647|-2.009|1|51
Sidikalang|ID||2.749|98.313|7|51
Oshnavīyeh|IR||37.04|45.098|3.5|51
Merzifon|TR||40.873|35.463|3|51
Phetchabun|TH||16.419|101.161|7|51
Lakewood|US|OH|41.482|-81.798|-5|51
Adenta|GH||5.714|-0.154|0|51
Al Ḩusaynīyah|EG||30.862|31.918|2|51
Yūki|JP||36.3|139.883|9|51
Lytkarino|RU||55.577|37.912|3|51
Shanji|CN||34.205|117.596|8|51
Sangkapura|ID||-5.845|112.652|7|51
Suhum|GH||6.041|-0.45|0|51
Saint Croix|VI||17.728|-64.747|-4|51
Nanjangūd|IN||12.118|76.684|5.5|51
Lhünzhub|CN||29.893|91.262|8|51
Skien|NO||59.21|9.609|1|51
Ōi|JP||35.851|139.52|9|51
Jaru|BR||-10.439|-62.466|-4|51
Ibbenbueren|DE||52.28|7.715|1|51
Vila-real|ES||39.938|-0.101|1|51
Tolga|DZ||34.722|5.378|1|51
Kingisepp|RU||59.376|28.614|3|51
Herning|DK||56.136|8.977|1|51
Kizlyar|RU||43.847|46.71|3|51
Passau|DE||48.566|13.431|1|51
Abovyan|AM||40.272|44.633|4|51
Pèlèngana|ML||13.427|-6.222|0|51
El Negrito|HN||15.317|-87.7|-6|51
Clacton-on-Sea|GB||51.79|1.156|0|51
Gronau|DE||52.211|7.022|1|51
Kawalu|ID||-7.382|108.208|7|51
Zhob|PK||31.341|69.449|5|51
Cumbernauld|GB||55.947|-3.991|0|51
Khorramdarreh|IR||36.208|49.195|3.5|51
Turbo|CO||8.093|-76.728|-5|51
Kavaklı|TR||41.093|28.332|3|51
Pivdenna Borshchahivka|UA||50.411|30.404|2|50
Deçan|XK||42.54|20.288|1|50
Budapest XXII. kerület|HU||47.427|19.04|1|50
Laval|FR||48.072|-0.77|1|50
Hyères|FR||43.12|6.129|1|50
Kyaukse|MM||21.606|96.135|6.5|50
Amahai|ID||-3.34|128.92|9|50
Forbesganj|IN||26.303|87.266|5.5|50
Cần Đước|VN||10.51|106.603|7|50
North La Crosse|US|WI|43.846|-91.248|-6|50
Burien|US|WA|47.47|-122.347|-8|50
Nithari|IN||28.705|77.053|5.5|50
Ambatondrazaka|MG||-17.833|48.417|3|50
Tarnobrzeg|PL||50.573|21.679|1|50
Çarşamba|TR||41.199|36.722|3|50
Naviraí|BR||-23.065|-54.191|-4|50
Tafo|GH||6.732|-1.614|0|50
Tūyserkān|IR||34.551|48.444|3.5|50
Hanyuan|CN||32.834|106.25|8|50
Langenhagen|DE||52.448|9.737|1|50
Gallarate|IT||45.66|8.792|1|50
Willowdale East|CA||43.771|-79.401|-5|50
Havertown|US|PA|39.981|-75.309|-5|50
Vargem Grande Paulista|BR||-23.603|-47.026|-3|50
Boa Viagem|BR||-5.128|-39.732|-3|50
Arjona|CO||10.254|-75.344|-5|50
San Mateo|VE||10.213|-67.424|-4|50
Bindura|ZW||-17.302|31.331|2|50
Schwerte|DE||51.444|7.567|1|50
Taxco de Alarcón|MX||18.555|-99.606|-6|50
Matli|PK||25.043|68.656|5|50
North Bay|CA||46.317|-79.466|-5|50
Tubod|PH||8.056|123.79|8|50
Sunabeda|IN||18.728|82.829|5.5|50
Gajraula|IN||28.846|78.24|5.5|50
Yanghe|CN||36.138|119.914|8|50
Logan|US|UT|41.735|-111.834|-7|50
Kirkcaldy|GB||56.117|-3.16|0|50
Khagrachhari|BD||23.108|91.97|6|50
Barriera di Milano|IT||45.092|7.694|1|50
Ness Ziona|IL||31.929|34.799|2|50
Ma'an|JO||30.196|35.734|3|50
Speyer|DE||49.321|8.431|1|50
Saint-Hyacinthe|CA||45.631|-72.957|-5|50
Mochudi|BW||-24.417|26.15|2|50
Jahanian|PK||30.039|71.817|5|50
Modimolle|ZA||-24.7|28.4|2|50
Torbalı|TR||38.182|27.335|3|50
Vīrapāndi|IN||11.062|77.351|5.5|50
Sek’ot’a|ET||12.631|39.035|3|50
Nanao|JP||37.048|136.968|9|50
Berwick|AU||-38.033|145.35|10|50
South Peabody|US|MA|42.51|-70.949|-5|50
Dāhānu|IN||19.968|72.713|5.5|50
Rovigo|IT||45.07|11.79|1|50
Asakura|JP||33.414|130.719|9|50
Midori|JP||36.445|139.284|9|50
Rasipuram|IN||11.46|78.186|5.5|50
Al Khābūrah|OM||23.971|57.093|4|50
Saint-Gilles|BE||50.828|4.344|1|50
La Calera|CL||-32.787|-71.198|-4|50
Ventas|ES||40.422|-3.647|1|50
Sālūr|IN||18.517|83.205|5.5|50
Chusovoy|RU||58.289|57.813|5|50
Anju|KP||39.618|125.665|9|50
Aliso Viejo|US|CA|33.565|-117.727|-8|50
Bletchley|GB||51.993|-0.735|0|50
Villa Francisca|DO||18.483|-69.889|-4|50
Harrisburg|US|PA|40.274|-76.884|-5|50
Galveston|US|TX|29.301|-94.798|-6|50
Bhabhua|IN||25.04|83.607|5.5|50
Yeovil|GB||50.942|-2.632|0|50
Keighley|GB||53.868|-1.907|0|50
Mui Ne|VN||10.933|108.283|7|50
Mellit|SD||14.133|25.55|2|50
Kasaoka|JP||34.506|133.504|9|50
Kotka|FI||60.466|26.946|2|50
Poway|US|CA|32.963|-117.036|-8|50
Hodal|IN||27.892|77.367|5.5|50
Edina|US|MN|44.89|-93.35|-6|50
Monapo|MZ||-14.917|40.302|2|50
Otradnyy|RU||53.376|51.345|4|50
Minnetonka Mills|US|MN|44.941|-93.442|-6|50
Balayan|PH||13.937|120.732|8|50
Déressia|TD||9.76|16.27|1|50
Katanawa|JP||33.521|130.424|9|50
Zacapu|MX||19.815|-101.792|-6|50
Jihlava|CZ||49.396|15.591|1|50
Fungurume|CD||-10.618|26.321|2|50
Bhadrāchalam|IN||17.668|80.889|5.5|50
Snezhinsk|RU||56.078|60.748|5|50
Dunaújváros|HU||46.965|18.94|1|50
Nanjian|CN||25.045|100.514|8|50
Uiju|KP||40.199|124.532|9|50
Sfântu Gheorghe|RO||45.867|25.783|2|50
Pijijiapan|MX||15.686|-93.209|-6|50
Moyobamba|PE||-6.034|-76.974|-5|50
Alt-Hohenschönhausen|DE||52.546|13.501|1|50
Capivari|BR||-22.995|-47.508|-3|50
Heidenheim an der Brenz|DE||48.678|10.152|1|50
Tateyama|JP||34.983|139.867|9|50
Jatiroto|ID||-7.883|111.117|7|50
Kibaigwa|TZ||-6.081|36.647|3|50
Chodov|CZ||50.037|14.504|1|50
Dogondoutchi|NE||13.64|4.026|1|50
Campo Novo do Parecis|BR||-13.675|-57.892|-4|50
Werribee|AU||-37.9|144.667|10|50
Mairinque|BR||-23.546|-47.183|-3|50
Naxi|CN||28.774|105.365|8|50
Zhenxi|CN||29.899|107.465|8|50
Bījār|IR||35.867|47.605|3.5|50
Aonla|IN||28.274|79.165|5.5|50
Ali Sabih|DJ||11.156|42.712|3|50
Tirupparangunram|IN||9.882|78.073|5.5|50
Andulo|AO||-11.487|16.697|1|50
Treptow|DE||52.494|13.445|1|50
Samara|ET||11.793|41.006|3|50
LOHAS Park|HK||22.293|114.272|8|50
Al-Hamdaniya|IQ||36.271|43.378|3|50
Barriera di Lanzo|IT||45.11|7.651|1|50
Arashiyama|JP||35.015|135.678|9|50
Aarsâl|LB||34.179|36.421|2|50
Ghazieh|LB||33.517|35.369|2|50
Hpa-An|MM||16.89|97.635|6.5|50
Polanco|MX||19.433|-99.199|-6|50
Putrajaya|MY||2.935|101.691|8|50
Sri Petaling|MY||3.069|101.69|8|50
Taman Melati|MY||3.221|101.723|8|50
Kuchai Lama|MY||3.085|101.691|8|50
Tipitapa|NI||12.197|-86.097|-6|50
Juigalpa|NI||12.106|-85.365|-6|50
Ciudad Sandino|NI||12.159|-86.344|-6|50
Rawalakot|PK||33.858|73.76|5|50
Buni|PK||36.273|72.259|5|50
Monsanto|PT||39.462|-8.712|0|50
Novovladykino|RU||55.85|37.583|3|50
Vatutino|RU||55.884|37.691|3|50
Vagonoremont|RU||55.9|37.55|3|50
Semënovskoye|RU||55.683|37.55|3|50
Novokuz’minki|RU||55.717|37.783|3|50
Novokhovrino|RU||55.867|37.5|3|50
Nikol’skoye|RU||55.683|37.483|3|50
Likhobory|RU||55.85|37.567|3|50
Kozhukhovo|RU||55.706|37.676|3|50
Kozeyevo|RU||55.867|37.617|3|50
Akademgorodok|RU||54.852|83.106|7|50
Metrogorodok|RU||55.81|37.787|3|50
Untolovo|RU||60.012|30.209|3|50
‘Ayn al ‘Arab|SY||36.891|38.353|3|50
Ko Samui|TH||9.536|99.936|7|50
Merter Keresteciler|TR||41.013|28.886|3|50
Güngören Merter|TR||41.007|28.888|3|50
Utengule|TZ||-8.9|33.333|3|50
Tukuyu|TZ||-9.25|33.65|3|50
Masumbwe|TZ||-3.633|32.183|3|50
Merelani|TZ||-3.562|36.979|3|50
Bosse|UA||47.955|37.8|2|50
Stonecrest|US|GA|33.708|-84.135|-5|50
Vinhomes Smart City|VN||21.005|105.74|7|50
Vinhomes Times City|VN||20.994|105.868|7|50`;
