import 'package:url_launcher/url_launcher.dart';

goToMain(String locale) async {
  final Uri uri = Uri.parse('../$locale');
  await launchUrl(uri, webOnlyWindowName: '_self');
}

goToIperbooking(String locale) async {
  final Uri uri = Uri.parse(
      'https://secure.iperbooking.net/be/$locale/rifugio-monti-pallidi/');
  await launchUrl(uri, webOnlyWindowName: '_blank');
}
