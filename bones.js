// Anatomical bone reference catalog. Standard adult count: 206 bones; variable accessory sesamoids are not included.
export const BONE_CATALOG = [
{group:"Kafatası — beyin kutusu",items:[
["Frontal kemik",1,"Alın bölgesini ve göz çukurlarının tavanının bir bölümünü oluşturur; frontal sinüs içerir."],
["Parietal kemik",2,"Kafatasının üst ve yan duvarlarını oluşturur; beyni dış etkilere karşı korur."],
["Temporal kemik",2,"Kafatasının yan-alt duvarına katılır; işitme ve denge organlarını barındırır."],
["Occipital kemik",1,"Kafatasının arka-alt bölümünü oluşturur; foramen magnum üzerinden beyin sapı omuriliğe devam eder."],
["Sphenoid kemik",1,"Kafatası tabanının merkezinde yer alır; birçok kemiği birleştirir ve hipofiz bezinin oturduğu sella turcica'yı taşır."],
["Ethmoid kemik",1,"Burun boşluğu ve orbitanın medial duvarına katılır; koku sinirlerinin geçtiği delikli lamina cribrosa'yı içerir."]
]},
{group:"Yüz kemikleri",items:[
["Nasal kemik",2,"Burun köprüsünün kemik iskeletini oluşturur."],
["Maxilla (üst çene)",2,"Üst dişleri taşır; sert damağın, burun boşluğunun ve orbitanın oluşumuna katılır."],
["Zygomatic kemik",2,"Elmacık çıkıntısını ve orbitanın dış duvarının bir bölümünü oluşturur."],
["Palatine kemik",2,"Sert damağın arka bölümünü ve burun boşluğunun yan duvarını oluşturur."],
["Lacrimal kemik",2,"Orbitanın medial duvarına katılır; gözyaşı kesesi oluğunun oluşumuna yardım eder."],
["Inferior nasal concha",2,"Burun içindeki hava akımını yönlendirir; havanın ısıtılması, nemlendirilmesi ve filtrelenmesine katkı sağlar."],
["Vomer",1,"Burun septumunun kemik bölümünün alt-arka kısmını oluşturur."],
["Mandible (alt çene)",1,"Alt dişleri taşır; çiğneme, konuşma ve ağız açma-kapama hareketlerine katılan hareketli kafatası kemiğidir."]
]},
{group:"Orta kulak kemikçikleri ve dil kemiği",items:[
["Malleus (çekiç)",2,"Kulak zarından aldığı titreşimleri incus'a aktarır."],
["Incus (örs)",2,"Malleus ile stapes arasında titreşim iletimini sağlar."],
["Stapes (üzengi)",2,"Titreşimleri oval pencereye ileterek iç kulakta ses iletimine katkıda bulunur."],
["Hyoid (dil kemiği)",1,"Başka bir kemikle doğrudan eklem yapmayan kemiktir; dil, yutak ve gırtlak kaslarına tutunma sağlar, yutma ve konuşmaya katılır."]
]},
{group:"Omurga",items:[
["Atlas (C1)",1,"Başın ağırlığını taşır; oksipital kemikle yaptığı eklem başın öne-arkaya eğilmesini sağlar."],
["Axis (C2)",1,"Dens çıkıntısı etrafında atlasın ve başın sağa-sola dönmesine olanak verir."],
["Servikal omurlar (C3–C7)",5,"Boyun omurgasını destekler, omuriliği korur ve boyun hareketlerine katılır."],
["Torakal omurlar (T1–T12)",12,"Kaburgalarla eklemleşerek göğüs kafesinin arka bağlantısını kurar ve omuriliği korur."],
["Lumbal omurlar (L1–L5)",5,"Gövde ağırlığının önemli bölümünü taşır; belin esneme ve doğrulma hareketlerine katılır."],
["Sacrum (sakrum)",1,"Omurgayı pelvisle birleştirir ve gövde ağırlığını leğen kemiklerine aktarır."],
["Coccyx (kuyruk sokumu)",1,"Pelvik taban kasları ve bağları için tutunma noktası sağlar."]
]},
{group:"Göğüs kafesi",items:[
["Sternum (göğüs kemiği)",1,"Kaburgaların çoğunu önde birleştirir; kalp ve büyük damarların önünde koruyucu bariyere katılır."],
["Kaburgalar 1–7 (gerçek kaburgalar)",14,"Kıkırdaklarıyla doğrudan sternuma bağlanır; göğüs organlarını korur ve solunum hareketlerine katılır."],
["Kaburgalar 8–10 (yalancı kaburgalar)",6,"Kıkırdak bağlantıları üstteki kaburga kıkırdağı üzerinden sternuma ulaşır; göğüs kafesinin esnekliğine katılır."],
["Kaburgalar 11–12 (yüzen kaburgalar)",4,"Önde sternuma bağlanmaz; arka gövde duvarını destekler ve çevre dokulara tutunma alanı sağlar."]
]},
{group:"Omuz kuşağı",items:[
["Clavicle (köprücük kemiği)",2,"Üst ekstremiteyi gövdeye bağlayan kemik köprüdür; omuzu gövdeden uzak tutarak kol hareket alanını korur."],
["Scapula (kürek kemiği)",2,"Omuz ekleminin glenoid çukurunu taşır; çok sayıda omuz ve sırt kasına tutunma alanı sağlar."]
]},
{group:"Kol ve el",items:[
["Humerus (üst kol kemiği)",2,"Omuz ve dirsek eklemlerini oluşturur; kas kuvvetini ön kola aktarır."],
["Radius (ışın kemiği)",2,"Ön kolun başparmak tarafındadır; pronasyon-supinasyon hareketlerinde ulna çevresinde döner ve el bileğine katılır."],
["Ulna (dirsek kemiği)",2,"Ön kolun serçe parmak tarafındadır; olecranon çıkıntısı dirseğin kemik çıkıntısını oluşturur ve dirsek menteşe hareketini yönlendirir."],
["Scaphoid (skafoid)",2,"El bileğinin proksimal sırasındadır; el bileği yük aktarımı ve hareketine katılır."],
["Lunate (lunatum)",2,"El bileğinin proksimal sırasındadır; radius ile eklemleşerek el bileği hareketine katılır."],
["Triquetrum (triquetrum)",2,"El bileğinin proksimal-ulnar tarafında yer alır; bilek stabilitesine katılır."],
["Pisiform (pisiform)",2,"Flexor carpi ulnaris tendonunun içinde bulunan sesamoid el bileği kemiğidir; tendonun kaldıraç etkisini artırır."],
["Trapezium (trapezium)",2,"Başparmak tarak kemiğiyle eyer eklem yapar; başparmağın karşıya getirilmesini mümkün kılar."],
["Trapezoid (trapezoideum)",2,"İkinci metakarpal ile eklemleşir; el bileğinin stabilitesine katkı sağlar."],
["Capitate (capitatum)",2,"El bileğinin merkezindeki en büyük karpal kemiktir; el bileği yüklerinin aktarımına katılır."],
["Hamate (hamatum)",2,"Kanca şeklindeki hamulus'u hipotenar bölge kas ve bağları için tutunma noktası oluşturur."],
["Metakarpal I–V",10,"Avuç içi iskeletini oluşturur; el kavrama ve nesneleri yönlendirme hareketlerinde kuvvet aktarır."],
["El proksimal falanksları",10,"Parmakların proksimal kemikleridir; parmak eklemlerinin hareketine ve kavramaya katılır."],
["El orta falanksları",8,"Başparmak dışında her parmakta bulunur; parmakların bükülme-açılma hareketine katılır."],
["El distal falanksları",10,"Parmak uçlarını destekler; tırnak yatağının altında yer alır ve hassas kavramaya katkı sağlar."]
]},
{group:"Pelvis",items:[
["Os coxae (kalça kemiği)",2,"İlium, ischium ve pubis'in birleşmesiyle oluşur; gövde ağırlığını alt ekstremitelere aktarır ve pelvik organları destekler."],
["Ilium (ilium)",2,"Kalça kemiğinin üst ve geniş bölümüdür; sakroiliak ekleme ve kas tutunmalarına katılır."],
["Ischium (ischium)",2,"Kalça kemiğinin arka-alt bölümüdür; otururken ağırlığın aktarıldığı ischial tuberosity'yi taşır."],
["Pubis (pubis)",2,"Kalça kemiğinin ön-alt bölümüdür; karşı tarafla pubic symphysis üzerinden birleşir."]
]},
{group:"Uyluk ve bacak",items:[
["Femur (uyluk kemiği)",2,"Vücudun en uzun ve güçlü kemiğidir; kalça ve diz eklemlerine katılır, ağırlığı taşır ve hareket için kaldıraç sağlar."],
["Patella (diz kapağı)",2,"Kuadriseps tendonunun içinde yer alan en büyük sesamoid kemiktir; tendonu korur ve diz açma kuvvetinin mekanik etkisini artırır."],
["Tibia (kaval kemiği)",2,"Alt bacağın temel ağırlık taşıyan kemiğidir; diz ve ayak bileği eklemlerine katılır."],
["Fibula (kamış kemiği)",2,"Alt bacağın dış yanında bulunur; ayak bileğinin dış stabilitesine ve kas tutunmalarına katkı sağlar, ağırlığın çoğunu taşımaz."],
["Talus (aşık kemiği)",2,"Tibia ve fibula ile ayak bileği eklemini oluşturur; bacak ağırlığını ayağa aktarır."],
["Calcaneus (topuk kemiği)",2,"Ayağın en büyük tarsal kemiğidir; topuğu oluşturur ve Aşil tendonunun tutunma yeridir."],
["Navicular (naviculare)",2,"Ayağın medial kemerinin korunmasına ve talus'tan öne doğru yük aktarımına katılır."],
["Cuboid (cuboid)",2,"Ayağın lateral kolonunda yer alır; uzunlamasına kemer ve yük aktarımına katılır."],
["Medial cuneiform (iç kuneiform)",2,"Birinci metatarsal ile eklemleşir; medial ayak kemerini destekler."],
["Intermediate cuneiform (orta kuneiform)",2,"İkinci metatarsal ile eklemleşir; orta ayak stabilitesine katılır."],
["Lateral cuneiform (dış kuneiform)",2,"Üçüncü metatarsal ile eklemleşir; orta ayak kemerini destekler."],
["Metatarsal I–V",10,"Ayak tarak kemiklerini oluşturur; yürüme ve koşmada vücut ağırlığının ön ayağa aktarılmasına katılır."],
["Ayak proksimal falanksları",10,"Ayak parmaklarının proksimal kemikleridir; denge ve yürüme sırasında parmak hareketlerine katılır."],
["Ayak orta falanksları",8,"Başparmak dışında parmaklarda bulunur; parmakların bükülme ve açılmasına katılır."],
["Ayak distal falanksları",10,"Ayak parmak uçlarını oluşturur; yürümenin itiş ve denge evrelerine katkı sağlar."]
]}
];
