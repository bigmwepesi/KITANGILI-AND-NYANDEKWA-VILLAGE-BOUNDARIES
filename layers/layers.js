var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_NtiguVillage_1 = new ol.format.GeoJSON();
var features_NtiguVillage_1 = format_NtiguVillage_1.readFeatures(json_NtiguVillage_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NtiguVillage_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NtiguVillage_1.addFeatures(features_NtiguVillage_1);
var lyr_NtiguVillage_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NtiguVillage_1, 
                style: style_NtiguVillage_1,
                popuplayertitle: 'Ntigu Village ',
                interactive: true,
                title: '<img src="styles/legend/NtiguVillage_1.png" /> Ntigu Village '
            });
var format_Mwakipanga_2 = new ol.format.GeoJSON();
var features_Mwakipanga_2 = format_Mwakipanga_2.readFeatures(json_Mwakipanga_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mwakipanga_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mwakipanga_2.addFeatures(features_Mwakipanga_2);
var lyr_Mwakipanga_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mwakipanga_2, 
                style: style_Mwakipanga_2,
                popuplayertitle: 'Mwakipanga',
                interactive: true,
                title: '<img src="styles/legend/Mwakipanga_2.png" /> Mwakipanga'
            });
var format_Itale2_3 = new ol.format.GeoJSON();
var features_Itale2_3 = format_Itale2_3.readFeatures(json_Itale2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Itale2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Itale2_3.addFeatures(features_Itale2_3);
var lyr_Itale2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Itale2_3, 
                style: style_Itale2_3,
                popuplayertitle: 'Itale2',
                interactive: true,
                title: '<img src="styles/legend/Itale2_3.png" /> Itale2'
            });
var format_NyandekwaVillage_4 = new ol.format.GeoJSON();
var features_NyandekwaVillage_4 = format_NyandekwaVillage_4.readFeatures(json_NyandekwaVillage_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NyandekwaVillage_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NyandekwaVillage_4.addFeatures(features_NyandekwaVillage_4);
var lyr_NyandekwaVillage_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NyandekwaVillage_4, 
                style: style_NyandekwaVillage_4,
                popuplayertitle: 'Nyandekwa Village',
                interactive: true,
                title: '<img src="styles/legend/NyandekwaVillage_4.png" /> Nyandekwa Village'
            });
var format_UssongoVillage_5 = new ol.format.GeoJSON();
var features_UssongoVillage_5 = format_UssongoVillage_5.readFeatures(json_UssongoVillage_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UssongoVillage_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UssongoVillage_5.addFeatures(features_UssongoVillage_5);
var lyr_UssongoVillage_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UssongoVillage_5, 
                style: style_UssongoVillage_5,
                popuplayertitle: 'Ussongo Village',
                interactive: true,
                title: '<img src="styles/legend/UssongoVillage_5.png" /> Ussongo Village'
            });
var format_KitangiliVillage_6 = new ol.format.GeoJSON();
var features_KitangiliVillage_6 = format_KitangiliVillage_6.readFeatures(json_KitangiliVillage_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KitangiliVillage_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KitangiliVillage_6.addFeatures(features_KitangiliVillage_6);
var lyr_KitangiliVillage_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KitangiliVillage_6, 
                style: style_KitangiliVillage_6,
                popuplayertitle: 'Kitangili Village ',
                interactive: true,
                title: '<img src="styles/legend/KitangiliVillage_6.png" /> Kitangili Village '
            });

lyr_OSMStandard_0.setVisible(true);lyr_NtiguVillage_1.setVisible(true);lyr_Mwakipanga_2.setVisible(true);lyr_Itale2_3.setVisible(true);lyr_NyandekwaVillage_4.setVisible(true);lyr_UssongoVillage_5.setVisible(true);lyr_KitangiliVillage_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_NtiguVillage_1,lyr_Mwakipanga_2,lyr_Itale2_3,lyr_NyandekwaVillage_4,lyr_UssongoVillage_5,lyr_KitangiliVillage_6];
lyr_NtiguVillage_1.set('fieldAliases', {'Id': 'Id', 'kijiji': 'kijiji', 'Ukubwa': 'Ukubwa', 'Jina': 'Jina', });
lyr_Mwakipanga_2.set('fieldAliases', {'Id': 'Id', 'Vitongoji': 'Vitongoji', 'ukubwa': 'ukubwa', 'km': 'km', });
lyr_Itale2_3.set('fieldAliases', {'Id': 'Id', 'Vitongoji': 'Vitongoji', 'ukubwa': 'ukubwa', 'km': 'km', });
lyr_NyandekwaVillage_4.set('fieldAliases', {'Id': 'Id', 'V_NAME': 'V_NAME', 'AREA': 'AREA', 'area_1': 'area_1', 'Kijiji': 'Kijiji', });
lyr_UssongoVillage_5.set('fieldAliases', {'Id': 'Id', 'kitongoji': 'kitongoji', 'ukubwa': 'ukubwa', 'F_': 'F_', 'KM': 'KM', 'Watu': 'Watu', 'mifugo': 'mifugo', 'uwiani_wat': 'uwiani_wat', 'uwiani_wa': 'uwiani_wa', 'Kijiji': 'Kijiji', });
lyr_KitangiliVillage_6.set('fieldAliases', {'Id': 'Id', 'TUMIZI': 'TUMIZI', 'UKUBWA__HA': 'UKUBWA__HA', 'ASILIMIA': 'ASILIMIA', 'KIJIJI': 'KIJIJI', });
lyr_NtiguVillage_1.set('fieldImages', {'Id': 'TextEdit', 'kijiji': 'TextEdit', 'Ukubwa': 'TextEdit', 'Jina': 'TextEdit', });
lyr_Mwakipanga_2.set('fieldImages', {'Id': 'Range', 'Vitongoji': 'TextEdit', 'ukubwa': 'TextEdit', 'km': 'TextEdit', });
lyr_Itale2_3.set('fieldImages', {'Id': 'Range', 'Vitongoji': 'TextEdit', 'ukubwa': 'TextEdit', 'km': 'TextEdit', });
lyr_NyandekwaVillage_4.set('fieldImages', {'Id': 'Range', 'V_NAME': 'TextEdit', 'AREA': 'TextEdit', 'area_1': 'TextEdit', 'Kijiji': 'TextEdit', });
lyr_UssongoVillage_5.set('fieldImages', {'Id': 'TextEdit', 'kitongoji': 'TextEdit', 'ukubwa': 'TextEdit', 'F_': 'TextEdit', 'KM': 'TextEdit', 'Watu': 'TextEdit', 'mifugo': 'TextEdit', 'uwiani_wat': 'TextEdit', 'uwiani_wa': 'TextEdit', 'Kijiji': 'TextEdit', });
lyr_KitangiliVillage_6.set('fieldImages', {'Id': 'Range', 'TUMIZI': 'TextEdit', 'UKUBWA__HA': 'TextEdit', 'ASILIMIA': 'TextEdit', 'KIJIJI': 'TextEdit', });
lyr_NtiguVillage_1.set('fieldLabels', {'Id': 'no label', 'kijiji': 'inline label - always visible', 'Ukubwa': 'no label', 'Jina': 'no label', });
lyr_Mwakipanga_2.set('fieldLabels', {'Id': 'no label', 'Vitongoji': 'inline label - always visible', 'ukubwa': 'no label', 'km': 'no label', });
lyr_Itale2_3.set('fieldLabels', {'Id': 'no label', 'Vitongoji': 'inline label - always visible', 'ukubwa': 'no label', 'km': 'no label', });
lyr_NyandekwaVillage_4.set('fieldLabels', {'Id': 'no label', 'V_NAME': 'no label', 'AREA': 'no label', 'area_1': 'no label', 'Kijiji': 'inline label - always visible', });
lyr_UssongoVillage_5.set('fieldLabels', {'Id': 'no label', 'kitongoji': 'no label', 'ukubwa': 'no label', 'F_': 'no label', 'KM': 'no label', 'Watu': 'no label', 'mifugo': 'no label', 'uwiani_wat': 'no label', 'uwiani_wa': 'no label', 'Kijiji': 'inline label - always visible', });
lyr_KitangiliVillage_6.set('fieldLabels', {'Id': 'no label', 'TUMIZI': 'no label', 'UKUBWA__HA': 'no label', 'ASILIMIA': 'no label', 'KIJIJI': 'inline label - always visible', });
lyr_KitangiliVillage_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});