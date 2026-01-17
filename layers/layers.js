var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'DesaIndonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> DesaIndonesia'
            });
var format_jalan_1 = new ol.format.GeoJSON();
var features_jalan_1 = format_jalan_1.readFeatures(json_jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_1.addFeatures(features_jalan_1);
var lyr_jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_1, 
                style: style_jalan_1,
                popuplayertitle: 'jalan',
                interactive: true,
    title: 'jalan<br />\
    <img src="styles/legend/jalan_1_0.png" /> 1<br />\
    <img src="styles/legend/jalan_1_1.png" /> 2<br />\
    <img src="styles/legend/jalan_1_2.png" /> <br />' });
var format_bangunan_2 = new ol.format.GeoJSON();
var features_bangunan_2 = format_bangunan_2.readFeatures(json_bangunan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_2.addFeatures(features_bangunan_2);
var lyr_bangunan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_2, 
                style: style_bangunan_2,
                popuplayertitle: 'bangunan',
                interactive: true,
    title: 'bangunan<br />\
    <img src="styles/legend/bangunan_2_0.png" /> 1<br />\
    <img src="styles/legend/bangunan_2_1.png" /> 2<br />\
    <img src="styles/legend/bangunan_2_2.png" /> <br />' });

lyr_DesaIndonesia_0.setVisible(true);lyr_jalan_1.setVisible(true);lyr_bangunan_2.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_jalan_1,lyr_bangunan_2];
lyr_DesaIndonesia_0.set('fieldAliases', {'DESA': 'DESA', 'KECAMATAN': 'KECAMATAN', 'KABUPATEN': 'KABUPATEN', 'PROPINSI': 'PROPINSI', 'LUAS': 'LUAS', 'MI_PRINX': 'MI_PRINX', });
lyr_jalan_1.set('fieldAliases', {'id': 'id', 'nm_jalan': 'nm_jalan', 'ket': 'ket', });
lyr_bangunan_2.set('fieldAliases', {'id': 'id', 'nm_bgn': 'nm_bgn', 'ket': 'ket', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'DESA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KABUPATEN': 'TextEdit', 'PROPINSI': 'TextEdit', 'LUAS': 'TextEdit', 'MI_PRINX': 'TextEdit', });
lyr_jalan_1.set('fieldImages', {'id': 'TextEdit', 'nm_jalan': 'TextEdit', 'ket': 'TextEdit', });
lyr_bangunan_2.set('fieldImages', {'id': 'TextEdit', 'nm_bgn': 'TextEdit', 'ket': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_0.set('fieldLabels', {'DESA': 'no label', 'KECAMATAN': 'no label', 'KABUPATEN': 'no label', 'PROPINSI': 'no label', 'LUAS': 'no label', 'MI_PRINX': 'no label', });
lyr_jalan_1.set('fieldLabels', {'id': 'no label', 'nm_jalan': 'no label', 'ket': 'no label', });
lyr_bangunan_2.set('fieldLabels', {'id': 'no label', 'nm_bgn': 'no label', 'ket': 'no label', 'foto': 'no label', });
lyr_bangunan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});