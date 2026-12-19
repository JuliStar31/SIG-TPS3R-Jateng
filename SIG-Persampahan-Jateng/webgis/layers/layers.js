ol.proj.get("EPSG:4326").setExtent([107.851296, -8.384309, 112.422203, -5.725698]);
var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_WilayahsekitarJawaTengah_0 = new ol.format.GeoJSON();
var features_WilayahsekitarJawaTengah_0 = format_WilayahsekitarJawaTengah_0.readFeatures(json_WilayahsekitarJawaTengah_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WilayahsekitarJawaTengah_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_WilayahsekitarJawaTengah_0.addFeatures(features_WilayahsekitarJawaTengah_0);var lyr_WilayahsekitarJawaTengah_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_WilayahsekitarJawaTengah_0, 
                style: style_WilayahsekitarJawaTengah_0,
                title: '<img src="styles/legend/WilayahsekitarJawaTengah_0.png" /> Wilayah sekitar Jawa Tengah'
            });var format_Komposisisisamakanan2024_1 = new ol.format.GeoJSON();
var features_Komposisisisamakanan2024_1 = format_Komposisisisamakanan2024_1.readFeatures(json_Komposisisisamakanan2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Komposisisisamakanan2024_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Komposisisisamakanan2024_1.addFeatures(features_Komposisisisamakanan2024_1);var lyr_Komposisisisamakanan2024_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Komposisisisamakanan2024_1, 
                style: style_Komposisisisamakanan2024_1,
                title: 'Komposisi sisa makanan 2024 (%)'
            });var format_Komposisiplastik2024_2 = new ol.format.GeoJSON();
var features_Komposisiplastik2024_2 = format_Komposisiplastik2024_2.readFeatures(json_Komposisiplastik2024_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Komposisiplastik2024_2 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Komposisiplastik2024_2.addFeatures(features_Komposisiplastik2024_2);var lyr_Komposisiplastik2024_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Komposisiplastik2024_2, 
                style: style_Komposisiplastik2024_2,
                title: 'Komposisi plastik 2024 (%)'
            });var format_Timbulansampah2024tonhari_3 = new ol.format.GeoJSON();
var features_Timbulansampah2024tonhari_3 = format_Timbulansampah2024tonhari_3.readFeatures(json_Timbulansampah2024tonhari_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Timbulansampah2024tonhari_3 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Timbulansampah2024tonhari_3.addFeatures(features_Timbulansampah2024tonhari_3);var lyr_Timbulansampah2024tonhari_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Timbulansampah2024tonhari_3, 
                style: style_Timbulansampah2024tonhari_3,
                title: 'Timbulan sampah 2024 (ton/hari)'
            });var format_Batasdannamakabupatenkota_4 = new ol.format.GeoJSON();
var features_Batasdannamakabupatenkota_4 = format_Batasdannamakabupatenkota_4.readFeatures(json_Batasdannamakabupatenkota_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Batasdannamakabupatenkota_4 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Batasdannamakabupatenkota_4.addFeatures(features_Batasdannamakabupatenkota_4);var lyr_Batasdannamakabupatenkota_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Batasdannamakabupatenkota_4, 
                style: style_Batasdannamakabupatenkota_4,
                title: '<img src="styles/legend/Batasdannamakabupatenkota_4.png" /> Batas dan nama kabupaten/kota'
            });
var group_Konteks = new ol.layer.Group({
                                layers: [lyr_WilayahsekitarJawaTengah_0,],
                                title: "Konteks"});
var group_Petatematik2024 = new ol.layer.Group({
                                layers: [lyr_Komposisisisamakanan2024_1,lyr_Komposisiplastik2024_2,lyr_Timbulansampah2024tonhari_3,],
                                title: "Peta tematik 2024"});
var group_Referensiwilayah = new ol.layer.Group({
                                layers: [lyr_Batasdannamakabupatenkota_4,],
                                title: "Referensi wilayah"});

lyr_WilayahsekitarJawaTengah_0.setVisible(true);lyr_Komposisisisamakanan2024_1.setVisible(true);lyr_Komposisiplastik2024_2.setVisible(true);lyr_Timbulansampah2024tonhari_3.setVisible(true);lyr_Batasdannamakabupatenkota_4.setVisible(true);
var layersList = [baseLayer,group_Konteks,group_Petatematik2024,group_Referensiwilayah];
lyr_WilayahsekitarJawaTengah_0.set('fieldAliases', {'shapeName': 'shapeName', 'shapeISO': 'shapeISO', 'shapeID': 'shapeID', 'shapeGroup': 'shapeGroup', 'shapeType': 'shapeType', });
lyr_Komposisisisamakanan2024_1.set('fieldAliases', {'kode': 'kode', 'nama': 'nama', 'jenis': 'jenis', 'tahun': 'tahun', 'ton_hari': 'Timbulan (ton/hari)', 'ton_tahun': 'Timbulan (ton/tahun)', 'n_komp': 'n_komp', 'sum_pct': 'sum_pct', 'bsu_catat': 'BSU menurut wilayah pada sumber', 'bsu_peta': 'BSU menurut koordinat', 'p_makan': 'Sisa makanan (%)', 'p_kayu': 'p_kayu', 'p_kertas': 'p_kertas', 'p_plastik': 'Plastik (%)', 'p_logam': 'p_logam', 'p_kain': 'p_kain', 'p_karet': 'p_karet', 'p_kaca': 'p_kaca', 'p_lain': 'p_lain', 't_makan': 't_makan', 't_kayu': 't_kayu', 't_kertas': 't_kertas', 't_plastik': 't_plastik', 't_logam': 't_logam', 't_kain': 't_kain', 't_karet': 't_karet', 't_kaca': 't_kaca', 't_lain': 't_lain', });
lyr_Komposisiplastik2024_2.set('fieldAliases', {'kode': 'kode', 'nama': 'nama', 'jenis': 'jenis', 'tahun': 'tahun', 'ton_hari': 'Timbulan (ton/hari)', 'ton_tahun': 'Timbulan (ton/tahun)', 'n_komp': 'n_komp', 'sum_pct': 'sum_pct', 'bsu_catat': 'BSU menurut wilayah pada sumber', 'bsu_peta': 'BSU menurut koordinat', 'p_makan': 'Sisa makanan (%)', 'p_kayu': 'p_kayu', 'p_kertas': 'p_kertas', 'p_plastik': 'Plastik (%)', 'p_logam': 'p_logam', 'p_kain': 'p_kain', 'p_karet': 'p_karet', 'p_kaca': 'p_kaca', 'p_lain': 'p_lain', 't_makan': 't_makan', 't_kayu': 't_kayu', 't_kertas': 't_kertas', 't_plastik': 't_plastik', 't_logam': 't_logam', 't_kain': 't_kain', 't_karet': 't_karet', 't_kaca': 't_kaca', 't_lain': 't_lain', });
lyr_Timbulansampah2024tonhari_3.set('fieldAliases', {'kode': 'kode', 'nama': 'nama', 'jenis': 'jenis', 'tahun': 'tahun', 'ton_hari': 'Timbulan (ton/hari)', 'ton_tahun': 'Timbulan (ton/tahun)', 'n_komp': 'n_komp', 'sum_pct': 'sum_pct', 'bsu_catat': 'BSU menurut wilayah pada sumber', 'bsu_peta': 'BSU menurut koordinat', 'p_makan': 'Sisa makanan (%)', 'p_kayu': 'p_kayu', 'p_kertas': 'p_kertas', 'p_plastik': 'Plastik (%)', 'p_logam': 'p_logam', 'p_kain': 'p_kain', 'p_karet': 'p_karet', 'p_kaca': 'p_kaca', 'p_lain': 'p_lain', 't_makan': 't_makan', 't_kayu': 't_kayu', 't_kertas': 't_kertas', 't_plastik': 't_plastik', 't_logam': 't_logam', 't_kain': 't_kain', 't_karet': 't_karet', 't_kaca': 't_kaca', 't_lain': 't_lain', });
lyr_Batasdannamakabupatenkota_4.set('fieldAliases', {'kode': 'kode', 'nama': 'nama', 'jenis': 'jenis', 'tahun': 'tahun', });
lyr_WilayahsekitarJawaTengah_0.set('fieldImages', {'shapeName': 'TextEdit', 'shapeISO': 'TextEdit', 'shapeID': 'TextEdit', 'shapeGroup': 'TextEdit', 'shapeType': 'TextEdit', });
lyr_Komposisisisamakanan2024_1.set('fieldImages', {'kode': 'TextEdit', 'nama': 'TextEdit', 'jenis': 'TextEdit', 'tahun': 'TextEdit', 'ton_hari': 'TextEdit', 'ton_tahun': 'TextEdit', 'n_komp': 'TextEdit', 'sum_pct': 'TextEdit', 'bsu_catat': 'TextEdit', 'bsu_peta': 'TextEdit', 'p_makan': 'TextEdit', 'p_kayu': 'TextEdit', 'p_kertas': 'TextEdit', 'p_plastik': 'TextEdit', 'p_logam': 'TextEdit', 'p_kain': 'TextEdit', 'p_karet': 'TextEdit', 'p_kaca': 'TextEdit', 'p_lain': 'TextEdit', 't_makan': 'TextEdit', 't_kayu': 'TextEdit', 't_kertas': 'TextEdit', 't_plastik': 'TextEdit', 't_logam': 'TextEdit', 't_kain': 'TextEdit', 't_karet': 'TextEdit', 't_kaca': 'TextEdit', 't_lain': 'TextEdit', });
lyr_Komposisiplastik2024_2.set('fieldImages', {'kode': 'TextEdit', 'nama': 'TextEdit', 'jenis': 'TextEdit', 'tahun': 'TextEdit', 'ton_hari': 'TextEdit', 'ton_tahun': 'TextEdit', 'n_komp': 'TextEdit', 'sum_pct': 'TextEdit', 'bsu_catat': 'TextEdit', 'bsu_peta': 'TextEdit', 'p_makan': 'TextEdit', 'p_kayu': 'TextEdit', 'p_kertas': 'TextEdit', 'p_plastik': 'TextEdit', 'p_logam': 'TextEdit', 'p_kain': 'TextEdit', 'p_karet': 'TextEdit', 'p_kaca': 'TextEdit', 'p_lain': 'TextEdit', 't_makan': 'TextEdit', 't_kayu': 'TextEdit', 't_kertas': 'TextEdit', 't_plastik': 'TextEdit', 't_logam': 'TextEdit', 't_kain': 'TextEdit', 't_karet': 'TextEdit', 't_kaca': 'TextEdit', 't_lain': 'TextEdit', });
lyr_Timbulansampah2024tonhari_3.set('fieldImages', {'kode': 'TextEdit', 'nama': 'TextEdit', 'jenis': 'TextEdit', 'tahun': 'TextEdit', 'ton_hari': 'TextEdit', 'ton_tahun': 'TextEdit', 'n_komp': 'TextEdit', 'sum_pct': 'TextEdit', 'bsu_catat': 'TextEdit', 'bsu_peta': 'TextEdit', 'p_makan': 'TextEdit', 'p_kayu': 'TextEdit', 'p_kertas': 'TextEdit', 'p_plastik': 'TextEdit', 'p_logam': 'TextEdit', 'p_kain': 'TextEdit', 'p_karet': 'TextEdit', 'p_kaca': 'TextEdit', 'p_lain': 'TextEdit', 't_makan': 'TextEdit', 't_kayu': 'TextEdit', 't_kertas': 'TextEdit', 't_plastik': 'TextEdit', 't_logam': 'TextEdit', 't_kain': 'TextEdit', 't_karet': 'TextEdit', 't_kaca': 'TextEdit', 't_lain': 'TextEdit', });
lyr_Batasdannamakabupatenkota_4.set('fieldImages', {'kode': 'TextEdit', 'nama': 'TextEdit', 'jenis': 'TextEdit', 'tahun': 'TextEdit', });
lyr_WilayahsekitarJawaTengah_0.set('fieldLabels', {});
lyr_Komposisisisamakanan2024_1.set('fieldLabels', {});
lyr_Komposisiplastik2024_2.set('fieldLabels', {});
lyr_Timbulansampah2024tonhari_3.set('fieldLabels', {});
lyr_Batasdannamakabupatenkota_4.set('fieldLabels', {});
lyr_Batasdannamakabupatenkota_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});