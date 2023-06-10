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

goToExternal(String url) async {
  final Uri uri = Uri.parse(url);
  await launchUrl(uri, webOnlyWindowName: '_blank');
}

sendEmail(String subjectTemplate, String bodyTemplate) async {
  final Uri emailLaunchUri = Uri(
    scheme: 'mailto',
    path: 'rifugio@montipallidi.it',
    queryParameters: {'subject': subjectTemplate, 'body': bodyTemplate},
  );
  await launchUrl(emailLaunchUri);
}

call() async {
  final Uri telUri = Uri(
    scheme: 'tel',
    path: '+390462602288',
  );
  await launchUrl(telUri);
}
