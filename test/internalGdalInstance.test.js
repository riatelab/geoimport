QUnit.module('internal GDAL instance', (hooks) => {
  QUnit.test('open, ogr2ogr, getFileBytes, close', async (assert) => {
    await loadLib();

    const kmlFile = new File([fc1_kml], 'layer.kml', {
      type: 'application/vnd.google-earth.kml+xml',
    });

    const input = await geoimport._gdal.open(kmlFile);
    const opts = ['-f', 'GeoJSON', '-t_srs', 'EPSG:4326'];
    const output = await geoimport._gdal.ogr2ogr(input.datasets[0], opts);
    const bytes = await geoimport._gdal.getFileBytes(output);
    const res = JSON.parse(new TextDecoder().decode(bytes));
    await geoimport._gdal.close(input);

    assert.equal(
      res.type,
      'FeatureCollection',
      'Result is a FeatureCollection',
    );
    assert.equal(
      res.features.length,
      2,
      'Result has the correct number of features',
    );
    assert.equal(
      JSON.stringify(res.features[0].geometry.coordinates),
      `[1,1]`,
      'Feature 1 has the correct coordinates',
    );
    assert.equal(
      JSON.stringify(res.features[1].geometry.coordinates),
      `[5,5]`,
      'Feature 2 has the correct coordinates',
    );
  });
});
