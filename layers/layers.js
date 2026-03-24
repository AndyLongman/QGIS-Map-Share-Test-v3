var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var lyr_Viewshed_BalmoralStation_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Viewshed_Balmoral Station<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_0.png" /> 1<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_1.png" /> 2<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_2.png" /> 3<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_3.png" /> 4<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_4.png" /> 5<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_5.png" /> 6<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_6.png" /> 7<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_7.png" /> 8<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_8.png" /> 9<br />\
    <img src="styles/legend/Viewshed_BalmoralStation_1_9.png" /> 10<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Viewshed_BalmoralStation_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [18856592.305369, -5645169.095723, 19200345.337051, -5186586.451555]
        })
    });
var format_TeManahunaSolarFarms_2 = new ol.format.GeoJSON();
var features_TeManahunaSolarFarms_2 = format_TeManahunaSolarFarms_2.readFeatures(json_TeManahunaSolarFarms_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TeManahunaSolarFarms_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TeManahunaSolarFarms_2.addFeatures(features_TeManahunaSolarFarms_2);
var lyr_TeManahunaSolarFarms_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TeManahunaSolarFarms_2, 
                style: style_TeManahunaSolarFarms_2,
                popuplayertitle: 'Te Manahuna Solar Farms',
                interactive: true,
                title: '<img src="styles/legend/TeManahunaSolarFarms_2.png" /> Te Manahuna Solar Farms'
            });
var format_SitesofNaturalSignificance_3 = new ol.format.GeoJSON();
var features_SitesofNaturalSignificance_3 = format_SitesofNaturalSignificance_3.readFeatures(json_SitesofNaturalSignificance_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesofNaturalSignificance_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesofNaturalSignificance_3.addFeatures(features_SitesofNaturalSignificance_3);
var lyr_SitesofNaturalSignificance_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesofNaturalSignificance_3, 
                style: style_SitesofNaturalSignificance_3,
                popuplayertitle: 'Sites of Natural Significance',
                interactive: true,
                title: '<img src="styles/legend/SitesofNaturalSignificance_3.png" /> Sites of Natural Significance'
            });
var format_AreasofSignificancetoMori_4 = new ol.format.GeoJSON();
var features_AreasofSignificancetoMori_4 = format_AreasofSignificancetoMori_4.readFeatures(json_AreasofSignificancetoMori_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreasofSignificancetoMori_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreasofSignificancetoMori_4.addFeatures(features_AreasofSignificancetoMori_4);
var lyr_AreasofSignificancetoMori_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreasofSignificancetoMori_4, 
                style: style_AreasofSignificancetoMori_4,
                popuplayertitle: 'Areas of Significance to Māori',
                interactive: true,
                title: '<img src="styles/legend/AreasofSignificancetoMori_4.png" /> Areas of Significance to Māori'
            });
var format_SitesofSignificancetoMori_5 = new ol.format.GeoJSON();
var features_SitesofSignificancetoMori_5 = format_SitesofSignificancetoMori_5.readFeatures(json_SitesofSignificancetoMori_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesofSignificancetoMori_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesofSignificancetoMori_5.addFeatures(features_SitesofSignificancetoMori_5);
var lyr_SitesofSignificancetoMori_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesofSignificancetoMori_5, 
                style: style_SitesofSignificancetoMori_5,
                popuplayertitle: 'Sites of Significance to Māori',
                interactive: true,
    title: 'Sites of Significance to Māori<br />\
    <img src="styles/legend/SitesofSignificancetoMori_5_0.png" /> Ancient Trails<br />\
    <img src="styles/legend/SitesofSignificancetoMori_5_1.png" /> Waterbodies<br />' });
var format_TransmissionLines_6 = new ol.format.GeoJSON();
var features_TransmissionLines_6 = format_TransmissionLines_6.readFeatures(json_TransmissionLines_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TransmissionLines_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TransmissionLines_6.addFeatures(features_TransmissionLines_6);
var lyr_TransmissionLines_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TransmissionLines_6, 
                style: style_TransmissionLines_6,
                popuplayertitle: 'Transmission Lines',
                interactive: true,
                title: '<img src="styles/legend/TransmissionLines_6.png" /> Transmission Lines'
            });
var group_BalmoralStation = new ol.layer.Group({
                                layers: [lyr_Viewshed_BalmoralStation_1,lyr_TeManahunaSolarFarms_2,],
                                fold: 'close',
                                title: 'Balmoral Station'});
var group_IrishmanCreek = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Irishman Creek'});
var group_KakarikiRenewables = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kakariki Renewables'});
var group_HeliosEnergyGrampians = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Helios Energy Grampians'});
var group_LodestoneEnergy = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Lodestone Energy'});
var group_MyDrawing = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'My Drawing'});
var group_FarNorthSolarThePoint = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Far North Solar - The Point'});
var group_NovaEnergy = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Nova Energy'});
var group_McIntyreTwizelSolar = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'McIntyre Twizel Solar'});
var group_FarNorthSolarOhauA = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Far North Solar - Ohau A'});
var group_Takapo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Takapo'});
var group_Basemaps = new ol.layer.Group({
                                layers: [lyr_Positron_0,],
                                fold: 'open',
                                title: 'Basemaps'});
var group_Other = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Other'});
var group_OperativeDistrictPLan = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Operative District PLan'});
var group_OtherPossibleLayersofInterest = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Other Possible Layers of Interest'});

lyr_Positron_0.setVisible(true);lyr_Viewshed_BalmoralStation_1.setVisible(true);lyr_TeManahunaSolarFarms_2.setVisible(true);lyr_SitesofNaturalSignificance_3.setVisible(true);lyr_AreasofSignificancetoMori_4.setVisible(true);lyr_SitesofSignificancetoMori_5.setVisible(true);lyr_TransmissionLines_6.setVisible(true);
var layersList = [group_Basemaps,group_BalmoralStation,lyr_SitesofNaturalSignificance_3,lyr_AreasofSignificancetoMori_4,lyr_SitesofSignificancetoMori_5,lyr_TransmissionLines_6];
lyr_TeManahunaSolarFarms_2.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'description': 'description', 'symbolClass': 'symbolClass', 'measure': 'measure', 'OBJECTID': 'OBJECTID', 'farm_id': 'farm_id', });
lyr_SitesofNaturalSignificance_3.set('fieldAliases', {'OBJECTID_12': 'OBJECTID_12', 'Name': 'Name', 'Descr': 'Descr', 'ID': 'ID', 'Map_Ref': 'Map_Ref', 'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE__Area_2': 'SHAPE__Area_2', 'SHAPE__Length_2': 'SHAPE__Length_2', 'GlobalID': 'GlobalID', 'Shape__Area': 'Shape__Area', 'Shape__Length': 'Shape__Length', });
lyr_AreasofSignificancetoMori_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'ID', 'name': 'name', 'Category': 'Category', 'CulturalValue': 'Cultural Value', 'Description': 'Description', 'GlobalID': 'GlobalID', 'Shape__Area': 'Shape__Area', 'Shape__Length': 'Shape__Length', });
lyr_SitesofSignificancetoMori_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'ID', 'name': 'name', 'Category': 'Category', 'CulturalValue': 'Cultural Value', 'Description': 'Description', 'GlobalID': 'GlobalID', 'Shape__Length': 'Shape__Length', });
lyr_TransmissionLines_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'MXLOCATION': 'MXLOCATION', 'designvolt': 'designvolt', 'status': 'status', 'description': 'description', 'type': 'type', 'Symbol': 'Symbol', 'GlobalID': 'GlobalID', 'Shape__Length': 'Shape__Length', });
lyr_TeManahunaSolarFarms_2.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'description': 'TextEdit', 'symbolClass': 'Range', 'measure': 'TextEdit', 'OBJECTID': 'Range', 'farm_id': 'Range', });
lyr_SitesofNaturalSignificance_3.set('fieldImages', {'OBJECTID_12': '', 'Name': '', 'Descr': '', 'ID': '', 'Map_Ref': '', 'OBJECTID_1': '', 'OBJECTID': '', 'SHAPE_Leng': '', 'SHAPE__Area_2': '', 'SHAPE__Length_2': '', 'GlobalID': '', 'Shape__Area': '', 'Shape__Length': '', });
lyr_AreasofSignificancetoMori_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'name': 'TextEdit', 'Category': 'TextEdit', 'CulturalValue': 'TextEdit', 'Description': 'TextEdit', 'GlobalID': 'TextEdit', 'Shape__Area': 'TextEdit', 'Shape__Length': 'TextEdit', });
lyr_SitesofSignificancetoMori_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'name': 'TextEdit', 'Category': 'TextEdit', 'CulturalValue': 'TextEdit', 'Description': 'TextEdit', 'GlobalID': 'TextEdit', 'Shape__Length': 'TextEdit', });
lyr_TransmissionLines_6.set('fieldImages', {'fid': '', 'OBJECTID': '', 'MXLOCATION': '', 'designvolt': '', 'status': '', 'description': '', 'type': '', 'Symbol': '', 'GlobalID': '', 'Shape__Length': '', });
lyr_TeManahunaSolarFarms_2.set('fieldLabels', {'fid': 'no label', 'name': 'no label', 'description': 'no label', 'symbolClass': 'no label', 'measure': 'no label', 'OBJECTID': 'no label', 'farm_id': 'no label', });
lyr_SitesofNaturalSignificance_3.set('fieldLabels', {'OBJECTID_12': 'no label', 'Name': 'no label', 'Descr': 'no label', 'ID': 'no label', 'Map_Ref': 'no label', 'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE__Area_2': 'no label', 'SHAPE__Length_2': 'no label', 'GlobalID': 'no label', 'Shape__Area': 'no label', 'Shape__Length': 'no label', });
lyr_AreasofSignificancetoMori_4.set('fieldLabels', {'OBJECTID': 'no label', 'ID': 'no label', 'name': 'no label', 'Category': 'no label', 'CulturalValue': 'no label', 'Description': 'no label', 'GlobalID': 'no label', 'Shape__Area': 'no label', 'Shape__Length': 'no label', });
lyr_SitesofSignificancetoMori_5.set('fieldLabels', {'OBJECTID': 'no label', 'ID': 'no label', 'name': 'no label', 'Category': 'no label', 'CulturalValue': 'no label', 'Description': 'no label', 'GlobalID': 'no label', 'Shape__Length': 'no label', });
lyr_TransmissionLines_6.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'MXLOCATION': 'no label', 'designvolt': 'no label', 'status': 'no label', 'description': 'no label', 'type': 'no label', 'Symbol': 'no label', 'GlobalID': 'no label', 'Shape__Length': 'no label', });
lyr_TransmissionLines_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});