var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_T3_MCLProvi_Lambayeque_2 = new ol.format.GeoJSON();
var features_T3_MCLProvi_Lambayeque_2 = format_T3_MCLProvi_Lambayeque_2.readFeatures(json_T3_MCLProvi_Lambayeque_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_MCLProvi_Lambayeque_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_MCLProvi_Lambayeque_2.addFeatures(features_T3_MCLProvi_Lambayeque_2);
var lyr_T3_MCLProvi_Lambayeque_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_MCLProvi_Lambayeque_2, 
                style: style_T3_MCLProvi_Lambayeque_2,
                popuplayertitle: 'T3_MCL — Provi_Lambayeque',
                interactive: true,
    title: 'T3_MCL — Provi_Lambayeque<br />\
    <img src="styles/legend/T3_MCLProvi_Lambayeque_2_0.png" /> CHICLAYO<br />\
    <img src="styles/legend/T3_MCLProvi_Lambayeque_2_1.png" /> FERREÑAFE<br />\
    <img src="styles/legend/T3_MCLProvi_Lambayeque_2_2.png" /> LAMBAYEQUE<br />\
    <img src="styles/legend/T3_MCLProvi_Lambayeque_2_3.png" /> <br />' });
var format_T3_MCLiee_lambayeque_3 = new ol.format.GeoJSON();
var features_T3_MCLiee_lambayeque_3 = format_T3_MCLiee_lambayeque_3.readFeatures(json_T3_MCLiee_lambayeque_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_MCLiee_lambayeque_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_MCLiee_lambayeque_3.addFeatures(features_T3_MCLiee_lambayeque_3);
var lyr_T3_MCLiee_lambayeque_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_MCLiee_lambayeque_3, 
                style: style_T3_MCLiee_lambayeque_3,
                popuplayertitle: 'T3_MCL — iee_lambayeque',
                interactive: true,
    title: 'T3_MCL — iee_lambayeque<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_6.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_7.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_8.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_9.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_10.png" /> Primaria<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_11.png" /> Secundaria<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_12.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_13.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_14.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_15.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/T3_MCLiee_lambayeque_3_16.png" /> <br />' });
var format_T3_MCLrvd_lambayeque_4 = new ol.format.GeoJSON();
var features_T3_MCLrvd_lambayeque_4 = format_T3_MCLrvd_lambayeque_4.readFeatures(json_T3_MCLrvd_lambayeque_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_MCLrvd_lambayeque_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_MCLrvd_lambayeque_4.addFeatures(features_T3_MCLrvd_lambayeque_4);
var lyr_T3_MCLrvd_lambayeque_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_MCLrvd_lambayeque_4, 
                style: style_T3_MCLrvd_lambayeque_4,
                popuplayertitle: 'T3_MCL — rvd_lambayeque',
                interactive: true,
    title: 'T3_MCL — rvd_lambayeque<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_0.png" /> Afirmado<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_3.png" /> Sin Afirmar<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_4.png" /> Trocha Carrozable<br />\
    <img src="styles/legend/T3_MCLrvd_lambayeque_4_5.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_T3_MCLProvi_Lambayeque_2.setVisible(true);lyr_T3_MCLiee_lambayeque_3.setVisible(true);lyr_T3_MCLrvd_lambayeque_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_T3_MCLProvi_Lambayeque_2,lyr_T3_MCLiee_lambayeque_3,lyr_T3_MCLrvd_lambayeque_4];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_T3_MCLProvi_Lambayeque_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_web': 'hiper_web', 'hiper_video': 'hiper_video', 'hiper_imagen': 'hiper_imagen', });
lyr_T3_MCLiee_lambayeque_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_T3_MCLrvd_lambayeque_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_T3_MCLProvi_Lambayeque_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'hiper_web': 'TextEdit', 'hiper_video': 'TextEdit', 'hiper_imagen': 'TextEdit', });
lyr_T3_MCLiee_lambayeque_3.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_T3_MCLrvd_lambayeque_4.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'header label - always visible', });
lyr_T3_MCLProvi_Lambayeque_2.set('fieldLabels', {'fid': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDPR': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'header label - always visible', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - always visible', 'LAST_FECHA': 'header label - always visible', 'MIN_SHAPE_': 'header label - always visible', 'ha': 'header label - always visible', 'hiper_web': 'header label - always visible', 'hiper_video': 'header label - always visible', 'hiper_imagen': 'header label - always visible', });
lyr_T3_MCLiee_lambayeque_3.set('fieldLabels', {'fid': 'header label - always visible', 'Código Modular': 'header label - always visible', 'Anexo': 'header label - always visible', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'header label - always visible', 'Departamento': 'header label - always visible', 'Provincia': 'header label - always visible', 'Distrito': 'header label - always visible', 'Código DRE/UGEL': 'header label - always visible', 'DRE / UGEL': 'header label - always visible', 'Centro Poblado': 'header label - always visible', 'Código Centro Poblado': 'header label - always visible', 'Código Local': 'header label - always visible', 'Dirección': 'header label - always visible', 'Nivel / Modalidad': 'header label - always visible', 'Gestion / Dependencia': 'header label - always visible', 'Altitud': 'header label - always visible', 'Fuente de coordenadas': 'header label - always visible', });
lyr_T3_MCLrvd_lambayeque_4.set('fieldLabels', {'fid': 'header label - always visible', 'RODADURA': 'header label - always visible', 'COD_DS11': 'header label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'header label - always visible', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'header label - always visible', 'DEP': 'header label - always visible', 'PROV': 'header label - always visible', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'header label - always visible', 'OBS': 'header label - always visible', 'SENTIDO': 'header label - always visible', 'BASE': 'header label - always visible', 'DATA': 'header label - always visible', 'FECHA_ACTU': 'header label - always visible', 'FUENTE': 'header label - always visible', 'COD_RODADU': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_T3_MCLrvd_lambayeque_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});