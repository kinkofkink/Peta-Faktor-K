var wms_layers = [];


        var lyr_ESRITerrain_0 = new ol.layer.Tile({
            'title': 'ESRI Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIShadedRelief_1 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_pllahanhebatt_2 = new ol.format.GeoJSON();
var features_pllahanhebatt_2 = format_pllahanhebatt_2.readFeatures(json_pllahanhebatt_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pllahanhebatt_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pllahanhebatt_2.addFeatures(features_pllahanhebatt_2);
var lyr_pllahanhebatt_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pllahanhebatt_2, 
                style: style_pllahanhebatt_2,
                popuplayertitle: 'pl lahan hebatt',
                interactive: true,
    title: 'pl lahan hebatt<br />\
    <img src="styles/legend/pllahanhebatt_2_0.png" /> DAS Pertanian<br />\
    <img src="styles/legend/pllahanhebatt_2_1.png" /> Hutan<br />\
    <img src="styles/legend/pllahanhebatt_2_2.png" /> Jalan<br />\
    <img src="styles/legend/pllahanhebatt_2_3.png" /> Kebun Campur<br />\
    <img src="styles/legend/pllahanhebatt_2_4.png" /> Pemukiman<br />\
    <img src="styles/legend/pllahanhebatt_2_5.png" /> Sawah<br />\
    <img src="styles/legend/pllahanhebatt_2_6.png" /> <br />' });

lyr_ESRITerrain_0.setVisible(true);lyr_ESRIShadedRelief_1.setVisible(true);lyr_pllahanhebatt_2.setVisible(true);
var layersList = [lyr_ESRITerrain_0,lyr_ESRIShadedRelief_1,lyr_pllahanhebatt_2];
lyr_pllahanhebatt_2.set('fieldAliases', {'id': 'id', 'Ttp Lahan': 'Ttp Lahan', 'Nilai CP': 'Nilai CP', });
lyr_pllahanhebatt_2.set('fieldImages', {'id': 'TextEdit', 'Ttp Lahan': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_pllahanhebatt_2.set('fieldLabels', {'id': 'no label', 'Ttp Lahan': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_pllahanhebatt_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});