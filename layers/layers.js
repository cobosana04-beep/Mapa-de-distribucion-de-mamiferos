var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Pumaconcolor_1 = new ol.format.GeoJSON();
var features_Pumaconcolor_1 = format_Pumaconcolor_1.readFeatures(json_Pumaconcolor_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pumaconcolor_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pumaconcolor_1.addFeatures(features_Pumaconcolor_1);
var lyr_Pumaconcolor_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pumaconcolor_1, 
                style: style_Pumaconcolor_1,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Pumaconcolor_1.png" /> Puma concolor'
            });
var format_Harpailurusyagouaroundi_2 = new ol.format.GeoJSON();
var features_Harpailurusyagouaroundi_2 = format_Harpailurusyagouaroundi_2.readFeatures(json_Harpailurusyagouaroundi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Harpailurusyagouaroundi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Harpailurusyagouaroundi_2.addFeatures(features_Harpailurusyagouaroundi_2);
var lyr_Harpailurusyagouaroundi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Harpailurusyagouaroundi_2, 
                style: style_Harpailurusyagouaroundi_2,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Harpailurusyagouaroundi_2.png" /> Harpailurus yagouaroundi'
            });
var format_Leoparduspardalis_3 = new ol.format.GeoJSON();
var features_Leoparduspardalis_3 = format_Leoparduspardalis_3.readFeatures(json_Leoparduspardalis_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Leoparduspardalis_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Leoparduspardalis_3.addFeatures(features_Leoparduspardalis_3);
var lyr_Leoparduspardalis_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Leoparduspardalis_3, 
                style: style_Leoparduspardalis_3,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Leoparduspardalis_3.png" /> Leopardus pardalis'
            });
var format_Lontralongicaudis_4 = new ol.format.GeoJSON();
var features_Lontralongicaudis_4 = format_Lontralongicaudis_4.readFeatures(json_Lontralongicaudis_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lontralongicaudis_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lontralongicaudis_4.addFeatures(features_Lontralongicaudis_4);
var lyr_Lontralongicaudis_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lontralongicaudis_4, 
                style: style_Lontralongicaudis_4,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Lontralongicaudis_4.png" /> Lontra longicaudis'
            });
var format_Conepatussemistriatus_5 = new ol.format.GeoJSON();
var features_Conepatussemistriatus_5 = format_Conepatussemistriatus_5.readFeatures(json_Conepatussemistriatus_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Conepatussemistriatus_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Conepatussemistriatus_5.addFeatures(features_Conepatussemistriatus_5);
var lyr_Conepatussemistriatus_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Conepatussemistriatus_5, 
                style: style_Conepatussemistriatus_5,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Conepatussemistriatus_5.png" /> Conepatus semistriatus'
            });
var format_Eirabarbara_6 = new ol.format.GeoJSON();
var features_Eirabarbara_6 = format_Eirabarbara_6.readFeatures(json_Eirabarbara_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eirabarbara_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eirabarbara_6.addFeatures(features_Eirabarbara_6);
var lyr_Eirabarbara_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eirabarbara_6, 
                style: style_Eirabarbara_6,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Eirabarbara_6.png" /> Eira barbara'
            });
var format_Galictisvittata_7 = new ol.format.GeoJSON();
var features_Galictisvittata_7 = format_Galictisvittata_7.readFeatures(json_Galictisvittata_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Galictisvittata_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Galictisvittata_7.addFeatures(features_Galictisvittata_7);
var lyr_Galictisvittata_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Galictisvittata_7, 
                style: style_Galictisvittata_7,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Galictisvittata_7.png" /> Galictis vittata'
            });
var format_Nasuanarica_8 = new ol.format.GeoJSON();
var features_Nasuanarica_8 = format_Nasuanarica_8.readFeatures(json_Nasuanarica_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nasuanarica_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nasuanarica_8.addFeatures(features_Nasuanarica_8);
var lyr_Nasuanarica_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nasuanarica_8, 
                style: style_Nasuanarica_8,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Nasuanarica_8.png" /> Nasua narica'
            });
var format_Procyoncancrivorus_9 = new ol.format.GeoJSON();
var features_Procyoncancrivorus_9 = format_Procyoncancrivorus_9.readFeatures(json_Procyoncancrivorus_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Procyoncancrivorus_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Procyoncancrivorus_9.addFeatures(features_Procyoncancrivorus_9);
var lyr_Procyoncancrivorus_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Procyoncancrivorus_9, 
                style: style_Procyoncancrivorus_9,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Procyoncancrivorus_9.png" /> Procyon cancrivorus'
            });
var format_Cuniculuspaca_10 = new ol.format.GeoJSON();
var features_Cuniculuspaca_10 = format_Cuniculuspaca_10.readFeatures(json_Cuniculuspaca_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cuniculuspaca_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cuniculuspaca_10.addFeatures(features_Cuniculuspaca_10);
var lyr_Cuniculuspaca_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cuniculuspaca_10, 
                style: style_Cuniculuspaca_10,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Cuniculuspaca_10.png" /> Cuniculus paca'
            });
var format_Dasyproctapunctata_11 = new ol.format.GeoJSON();
var features_Dasyproctapunctata_11 = format_Dasyproctapunctata_11.readFeatures(json_Dasyproctapunctata_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dasyproctapunctata_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dasyproctapunctata_11.addFeatures(features_Dasyproctapunctata_11);
var lyr_Dasyproctapunctata_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dasyproctapunctata_11, 
                style: style_Dasyproctapunctata_11,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Dasyproctapunctata_11.png" /> Dasyprocta punctata'
            });
var format_Dasypusnovemcinctus_12 = new ol.format.GeoJSON();
var features_Dasypusnovemcinctus_12 = format_Dasypusnovemcinctus_12.readFeatures(json_Dasypusnovemcinctus_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dasypusnovemcinctus_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dasypusnovemcinctus_12.addFeatures(features_Dasypusnovemcinctus_12);
var lyr_Dasypusnovemcinctus_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dasypusnovemcinctus_12, 
                style: style_Dasypusnovemcinctus_12,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Dasypusnovemcinctus_12.png" /> Dasypus novemcinctus'
            });
var format_Tamanduamexicana_13 = new ol.format.GeoJSON();
var features_Tamanduamexicana_13 = format_Tamanduamexicana_13.readFeatures(json_Tamanduamexicana_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tamanduamexicana_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tamanduamexicana_13.addFeatures(features_Tamanduamexicana_13);
var lyr_Tamanduamexicana_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tamanduamexicana_13, 
                style: style_Tamanduamexicana_13,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Tamanduamexicana_13.png" /> Tamandua mexicana'
            });
var format_Philanderopossum_14 = new ol.format.GeoJSON();
var features_Philanderopossum_14 = format_Philanderopossum_14.readFeatures(json_Philanderopossum_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Philanderopossum_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Philanderopossum_14.addFeatures(features_Philanderopossum_14);
var lyr_Philanderopossum_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Philanderopossum_14, 
                style: style_Philanderopossum_14,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Philanderopossum_14.png" /> Philander opossum'
            });
var format_Didelphismarsupialis_15 = new ol.format.GeoJSON();
var features_Didelphismarsupialis_15 = format_Didelphismarsupialis_15.readFeatures(json_Didelphismarsupialis_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Didelphismarsupialis_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Didelphismarsupialis_15.addFeatures(features_Didelphismarsupialis_15);
var lyr_Didelphismarsupialis_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Didelphismarsupialis_15, 
                style: style_Didelphismarsupialis_15,
                popuplayertitle: 'IAR',
                interactive: true,
                title: '<img src="styles/legend/Didelphismarsupialis_15.png" /> Didelphis marsupialis'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Pumaconcolor_1.setVisible(false);lyr_Harpailurusyagouaroundi_2.setVisible(false);lyr_Leoparduspardalis_3.setVisible(false);lyr_Lontralongicaudis_4.setVisible(false);lyr_Conepatussemistriatus_5.setVisible(false);lyr_Eirabarbara_6.setVisible(false);lyr_Galictisvittata_7.setVisible(false);lyr_Nasuanarica_8.setVisible(false);lyr_Procyoncancrivorus_9.setVisible(false);lyr_Cuniculuspaca_10.setVisible(false);lyr_Dasyproctapunctata_11.setVisible(false);lyr_Dasypusnovemcinctus_12.setVisible(false);lyr_Tamanduamexicana_13.setVisible(false);lyr_Philanderopossum_14.setVisible(false);lyr_Didelphismarsupialis_15.setVisible(false);
var layersList = [lyr_GoogleSatellite_0,lyr_Pumaconcolor_1,lyr_Harpailurusyagouaroundi_2,lyr_Leoparduspardalis_3,lyr_Lontralongicaudis_4,lyr_Conepatussemistriatus_5,lyr_Eirabarbara_6,lyr_Galictisvittata_7,lyr_Nasuanarica_8,lyr_Procyoncancrivorus_9,lyr_Cuniculuspaca_10,lyr_Dasyproctapunctata_11,lyr_Dasypusnovemcinctus_12,lyr_Tamanduamexicana_13,lyr_Philanderopossum_14,lyr_Didelphismarsupialis_15];
lyr_Pumaconcolor_1.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Harpailurusyagouaroundi_2.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Leoparduspardalis_3.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Lontralongicaudis_4.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Conepatussemistriatus_5.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Eirabarbara_6.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Galictisvittata_7.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Nasuanarica_8.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Procyoncancrivorus_9.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Cuniculuspaca_10.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Dasyproctapunctata_11.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Dasypusnovemcinctus_12.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Tamanduamexicana_13.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Philanderopossum_14.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Didelphismarsupialis_15.set('fieldAliases', {'fid': 'fid', 'IAR': 'IAR', });
lyr_Pumaconcolor_1.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Harpailurusyagouaroundi_2.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Leoparduspardalis_3.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Lontralongicaudis_4.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Conepatussemistriatus_5.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Eirabarbara_6.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Galictisvittata_7.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Nasuanarica_8.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Procyoncancrivorus_9.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Cuniculuspaca_10.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Dasyproctapunctata_11.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Dasypusnovemcinctus_12.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Tamanduamexicana_13.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Philanderopossum_14.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Didelphismarsupialis_15.set('fieldImages', {'fid': 'TextEdit', 'IAR': 'TextEdit', });
lyr_Pumaconcolor_1.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Harpailurusyagouaroundi_2.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Leoparduspardalis_3.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Lontralongicaudis_4.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Conepatussemistriatus_5.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Eirabarbara_6.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Galictisvittata_7.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Nasuanarica_8.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Procyoncancrivorus_9.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Cuniculuspaca_10.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Dasyproctapunctata_11.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Dasypusnovemcinctus_12.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Tamanduamexicana_13.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Philanderopossum_14.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Didelphismarsupialis_15.set('fieldLabels', {'fid': 'hidden field', 'IAR': 'no label', });
lyr_Didelphismarsupialis_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});