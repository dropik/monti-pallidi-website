function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var host = request.headers.host && request.headers.host.value;

  if (host && host.startsWith('www.')) {
    var apex = host.substring(4);
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: 'https://' + apex + uri },
        'cache-control': { value: 'max-age=3600' }
      }
    };
  }

  // RSC payload files at root (e.g. /__next._head.txt) — rewrite to default locale
  if (uri.startsWith('/__next.')) {
    request.uri = '/it' + uri;
    return request;
  }

  if (uri.startsWith('/_next/') || uri.startsWith('/images/') || /\.[a-zA-Z0-9]{2,5}$/.test(uri)) {
    return request;
  }

  var cleanUri = uri.endsWith('/') ? uri.slice(0, -1) : uri;
  if (cleanUri === '') cleanUri = '/';

  if (cleanUri === '/') {
    request.uri = '/it.html';
    return request;
  }

  var locales = ['it', 'de', 'en', 'ru'];
  var segments = cleanUri.substring(1).split('/');
  var firstSegment = segments[0];
  var rest = segments.slice(1).join('/');

  if (locales.indexOf(firstSegment) !== -1) {
    if (firstSegment === 'it') {
      var target = rest ? '/' + rest : '/';
      return {
        statusCode: 301,
        statusDescription: 'Moved Permanently',
        headers: {
          location: { value: target },
          'cache-control': { value: 'max-age=3600' }
        }
      };
    }

    if (!rest) {
      request.uri = '/' + firstSegment + '.html';
    } else {
      request.uri = '/' + firstSegment + '/' + rest + '.html';
    }
    return request;
  }

  request.uri = '/it/' + segments.join('/') + '.html';
  return request;
}
