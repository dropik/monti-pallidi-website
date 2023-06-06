import 'package:url_launcher/url_launcher.dart';

goToMain(String locale) async {
  final Uri uri = Uri.parse('../$locale');
  await launchUrl(uri, webOnlyWindowName: '_self');
}
