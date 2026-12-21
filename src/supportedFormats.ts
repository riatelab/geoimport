export type SupportedVectorFormat =
  | 'TopoJSON'
  | 'ESRI Shapefile'
  | 'KML'
  | 'GML'
  | 'GPKG'
  | 'GPX'
  | 'FlatGeobuf'
  | 'Parquet';

export type SupportedTabularFormat = 'ODS' | 'XLSX' | 'Parquet';

export const supportedVectorFormats = [
  'TopoJSON',
  'ESRI Shapefile',
  'KML',
  'GML',
  'GPKG',
  'GPX',
  'FlatGeobuf',
  'Parquet',
];

export const supportedTabularFormats = ['ODS', 'XLSX', 'Parquet'];
