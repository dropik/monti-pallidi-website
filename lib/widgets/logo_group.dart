import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:url_launcher/url_launcher.dart';

class LogoGroup extends StatelessWidget {
  const LogoGroup({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(32, 32, 32, 32),
      child: FittedBox(
        fit: BoxFit.fitHeight,
        child: IconButton(
          onPressed: () => _goToMain(AppLocalizations.of(context).locale),
          hoverColor: Colors.transparent,
          focusColor: Colors.transparent,
          highlightColor: Colors.transparent,
          splashColor: Colors.transparent,
          disabledColor: Colors.transparent,
          icon: Image.asset(
            AppLocalizations.of(context).appbar_logo_icon_path,
          ),
        ),
      ),
    );
  }

  _goToMain(String locale) async {
    final Uri uri = Uri.parse('../$locale');
    await launchUrl(uri, webOnlyWindowName: '_self');
  }
}
