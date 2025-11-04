var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_FCC2024_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FCC2024<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FCC2024_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_FCC2014_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FCC2014<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FCC2014_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_FCC2008_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FCC2008<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FCC2008_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_LanduseClass25052024_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Landuse Class (25-05-2024)<br />\
    <img src="styles/legend/LanduseClass25052024_6_0.png" /> Mudflats<br />\
    <img src="styles/legend/LanduseClass25052024_6_1.png" /> Water<br />\
    <img src="styles/legend/LanduseClass25052024_6_2.png" /> Sparse Mangrove<br />\
    <img src="styles/legend/LanduseClass25052024_6_3.png" /> Dense Mangrove<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/LanduseClass25052024_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_LanduseClass30052014_7 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Landuse Class (30-05-2014)<br />\
    <img src="styles/legend/LanduseClass30052014_7_0.png" /> Mudflats<br />\
    <img src="styles/legend/LanduseClass30052014_7_1.png" /> Water<br />\
    <img src="styles/legend/LanduseClass30052014_7_2.png" /> Sparse Mangrove<br />\
    <img src="styles/legend/LanduseClass30052014_7_3.png" /> Dense Mangrove<br />\
    <img src="styles/legend/LanduseClass30052014_7_4.png" /> Saltpan<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/LanduseClass30052014_7.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_LanduseClass27042008_8 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Landuse Class (27-04-2008)<br />\
    <img src="styles/legend/LanduseClass27042008_8_0.png" /> Mudflats<br />\
    <img src="styles/legend/LanduseClass27042008_8_1.png" /> Water<br />\
    <img src="styles/legend/LanduseClass27042008_8_2.png" /> Sparse Mangrove<br />\
    <img src="styles/legend/LanduseClass27042008_8_3.png" /> Dense Mangrove<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/LanduseClass27042008_8.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var format_IntertidalZone_9 = new ol.format.GeoJSON();
var features_IntertidalZone_9 = format_IntertidalZone_9.readFeatures(json_IntertidalZone_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IntertidalZone_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IntertidalZone_9.addFeatures(features_IntertidalZone_9);
var lyr_IntertidalZone_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IntertidalZone_9, 
                style: style_IntertidalZone_9,
                popuplayertitle: 'Intertidal Zone',
                interactive: true,
                title: '<img src="styles/legend/IntertidalZone_9.png" /> Intertidal Zone'
            });
var format_2040_Inundation_10 = new ol.format.GeoJSON();
var features_2040_Inundation_10 = format_2040_Inundation_10.readFeatures(json_2040_Inundation_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2040_Inundation_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2040_Inundation_10.addFeatures(features_2040_Inundation_10);
var lyr_2040_Inundation_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2040_Inundation_10, 
                style: style_2040_Inundation_10,
                popuplayertitle: '2040_Inundation',
                interactive: true,
                title: '<img src="styles/legend/2040_Inundation_10.png" /> 2040_Inundation'
            });
var format_2030_Inundation_11 = new ol.format.GeoJSON();
var features_2030_Inundation_11 = format_2030_Inundation_11.readFeatures(json_2030_Inundation_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2030_Inundation_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2030_Inundation_11.addFeatures(features_2030_Inundation_11);
var lyr_2030_Inundation_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2030_Inundation_11, 
                style: style_2030_Inundation_11,
                popuplayertitle: '2030_Inundation',
                interactive: true,
                title: '<img src="styles/legend/2030_Inundation_11.png" /> 2030_Inundation'
            });
var format_SuitableSites_12 = new ol.format.GeoJSON();
var features_SuitableSites_12 = format_SuitableSites_12.readFeatures(json_SuitableSites_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SuitableSites_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SuitableSites_12.addFeatures(features_SuitableSites_12);
var lyr_SuitableSites_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SuitableSites_12, 
                style: style_SuitableSites_12,
                popuplayertitle: 'Suitable Sites',
                interactive: true,
                title: '<img src="styles/legend/SuitableSites_12.png" /> Suitable Sites'
            });
var format_HighTideLine_13 = new ol.format.GeoJSON();
var features_HighTideLine_13 = format_HighTideLine_13.readFeatures(json_HighTideLine_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HighTideLine_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HighTideLine_13.addFeatures(features_HighTideLine_13);
var lyr_HighTideLine_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HighTideLine_13, 
                style: style_HighTideLine_13,
                popuplayertitle: 'High Tide Line',
                interactive: true,
                title: '<img src="styles/legend/HighTideLine_13.png" /> High Tide Line'
            });
var format_LowTideLine_14 = new ol.format.GeoJSON();
var features_LowTideLine_14 = format_LowTideLine_14.readFeatures(json_LowTideLine_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LowTideLine_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LowTideLine_14.addFeatures(features_LowTideLine_14);
var lyr_LowTideLine_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LowTideLine_14, 
                style: style_LowTideLine_14,
                popuplayertitle: 'Low Tide Line',
                interactive: true,
                title: '<img src="styles/legend/LowTideLine_14.png" /> Low Tide Line'
            });
var format_Suva_15 = new ol.format.GeoJSON();
var features_Suva_15 = format_Suva_15.readFeatures(json_Suva_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suva_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suva_15.addFeatures(features_Suva_15);
var lyr_Suva_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suva_15, 
                style: style_Suva_15,
                popuplayertitle: 'Suva',
                interactive: true,
                title: '<img src="styles/legend/Suva_15.png" /> Suva'
            });
var format_Jageshwar_16 = new ol.format.GeoJSON();
var features_Jageshwar_16 = format_Jageshwar_16.readFeatures(json_Jageshwar_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jageshwar_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jageshwar_16.addFeatures(features_Jageshwar_16);
var lyr_Jageshwar_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jageshwar_16, 
                style: style_Jageshwar_16,
                popuplayertitle: 'Jageshwar',
                interactive: true,
                title: '<img src="styles/legend/Jageshwar_16.png" /> Jageshwar'
            });
var format_Dahej_17 = new ol.format.GeoJSON();
var features_Dahej_17 = format_Dahej_17.readFeatures(json_Dahej_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dahej_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dahej_17.addFeatures(features_Dahej_17);
var lyr_Dahej_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dahej_17, 
                style: style_Dahej_17,
                popuplayertitle: 'Dahej',
                interactive: true,
                title: '<img src="styles/legend/Dahej_17.png" /> Dahej'
            });
var format_Dolia_18 = new ol.format.GeoJSON();
var features_Dolia_18 = format_Dolia_18.readFeatures(json_Dolia_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dolia_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dolia_18.addFeatures(features_Dolia_18);
var lyr_Dolia_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dolia_18, 
                style: style_Dolia_18,
                popuplayertitle: 'Dolia',
                interactive: true,
                title: '<img src="styles/legend/Dolia_18.png" /> Dolia'
            });
var format_Dhuvaran_19 = new ol.format.GeoJSON();
var features_Dhuvaran_19 = format_Dhuvaran_19.readFeatures(json_Dhuvaran_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dhuvaran_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dhuvaran_19.addFeatures(features_Dhuvaran_19);
var lyr_Dhuvaran_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dhuvaran_19, 
                style: style_Dhuvaran_19,
                popuplayertitle: 'Dhuvaran',
                interactive: true,
                title: '<img src="styles/legend/Dhuvaran_19.png" /> Dhuvaran'
            });
var group_StudySites = new ol.layer.Group({
                                layers: [lyr_Suva_15,lyr_Jageshwar_16,lyr_Dahej_17,lyr_Dolia_18,lyr_Dhuvaran_19,],
                                fold: 'open',
                                title: 'Study Sites'});

lyr_OSMStandard_0.setVisible(false);lyr_GoogleHybrid_1.setVisible(false);lyr_GoogleSatellite_2.setVisible(true);lyr_FCC2024_3.setVisible(false);lyr_FCC2014_4.setVisible(false);lyr_FCC2008_5.setVisible(false);lyr_LanduseClass25052024_6.setVisible(false);lyr_LanduseClass30052014_7.setVisible(false);lyr_LanduseClass27042008_8.setVisible(false);lyr_IntertidalZone_9.setVisible(false);lyr_2040_Inundation_10.setVisible(false);lyr_2030_Inundation_11.setVisible(false);lyr_SuitableSites_12.setVisible(true);lyr_HighTideLine_13.setVisible(true);lyr_LowTideLine_14.setVisible(true);lyr_Suva_15.setVisible(true);lyr_Jageshwar_16.setVisible(true);lyr_Dahej_17.setVisible(true);lyr_Dolia_18.setVisible(true);lyr_Dhuvaran_19.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_FCC2024_3,lyr_FCC2014_4,lyr_FCC2008_5,lyr_LanduseClass25052024_6,lyr_LanduseClass30052014_7,lyr_LanduseClass27042008_8,lyr_IntertidalZone_9,lyr_2040_Inundation_10,lyr_2030_Inundation_11,lyr_SuitableSites_12,lyr_HighTideLine_13,lyr_LowTideLine_14,group_StudySites];
lyr_IntertidalZone_9.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'area': 'area', });
lyr_2040_Inundation_10.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'area': 'area', 'perimeter': 'perimeter', });
lyr_2030_Inundation_11.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'area': 'area', });
lyr_SuitableSites_12.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'area': 'area', });
lyr_HighTideLine_13.set('fieldAliases', {'id': 'id', 'id_2': 'id_2', });
lyr_LowTideLine_14.set('fieldAliases', {'id': 'id', 'Location': 'Location', });
lyr_Suva_15.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Jageshwar_16.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dahej_17.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dolia_18.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dhuvaran_19.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_IntertidalZone_9.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'area': '', });
lyr_2040_Inundation_10.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'area': 'TextEdit', 'perimeter': 'TextEdit', });
lyr_2030_Inundation_11.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'area': 'TextEdit', });
lyr_SuitableSites_12.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'area': '', });
lyr_HighTideLine_13.set('fieldImages', {'id': 'TextEdit', 'id_2': 'TextEdit', });
lyr_LowTideLine_14.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', });
lyr_Suva_15.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Jageshwar_16.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dahej_17.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dolia_18.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dhuvaran_19.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_IntertidalZone_9.set('fieldLabels', {'id': 'no label', 'Location': 'no label', 'area': 'inline label - always visible', });
lyr_2040_Inundation_10.set('fieldLabels', {'id': 'hidden field', 'Location': 'hidden field', 'area': 'inline label - always visible', 'perimeter': 'hidden field', });
lyr_2030_Inundation_11.set('fieldLabels', {'id': 'no label', 'Location': 'no label', 'area': 'inline label - always visible', });
lyr_SuitableSites_12.set('fieldLabels', {'id': 'no label', 'Location': 'no label', 'area': 'inline label - always visible', });
lyr_HighTideLine_13.set('fieldLabels', {'id': 'no label', 'id_2': 'no label', });
lyr_LowTideLine_14.set('fieldLabels', {'id': 'no label', 'Location': 'no label', });
lyr_Suva_15.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'area': 'inline label - always visible', });
lyr_Jageshwar_16.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'area': 'inline label - always visible', });
lyr_Dahej_17.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'area': 'inline label - always visible', });
lyr_Dolia_18.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'area': 'inline label - always visible', });
lyr_Dhuvaran_19.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'area': 'inline label - always visible', });
lyr_Dhuvaran_19.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});