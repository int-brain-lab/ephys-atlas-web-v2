// CloudFront Function, viewer-request. Associate with the default behavior.
// Requests on the former host are permanently redirected to the primary host
// (D104) with path and query preserved; browsers keep the fragment. Data
// behaviors do not run this function, so data URLs stay valid on both hosts.
// On the primary host, the single mutable site entry selects the static landing
// page or lazy viewer at the browser-visible path. Missing resources remain
// errors.
var PRIMARY_HOST = 'electra.iblcore.org';
var FORMER_HOST = 'ephys-atlas.iblcore.org';

function querySuffix(querystring) {
  var parts = [];
  for (var key in querystring) {
    var entry = querystring[key];
    var values = entry.multiValue ? entry.multiValue : [entry];
    for (var i = 0; i < values.length; i++) {
      parts.push(values[i].value === '' ? key : key + '=' + values[i].value);
    }
  }
  return parts.length ? '?' + parts.join('&') : '';
}

function handler(event) {
  var request = event.request;
  var host = request.headers && request.headers.host ? request.headers.host.value.toLowerCase() : '';
  if (host === FORMER_HOST) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: 'https://' + PRIMARY_HOST + request.uri + querySuffix(request.querystring) },
        'cache-control': { value: 'max-age=3600' },
      },
    };
  }
  if (request.uri === '/' || request.uri === '/app' || request.uri === '/app/') {
    request.uri = '/site/index.html';
  }
  return request;
}
