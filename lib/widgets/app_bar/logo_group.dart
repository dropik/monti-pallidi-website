import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/utils.dart';

class LogoGroup extends StatelessWidget {
  final bool isMobile;

  const LogoGroup({
    super.key,
    this.isMobile = false,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: !isMobile
          ? const EdgeInsets.all(32)
          : const EdgeInsets.symmetric(
              horizontal: 16,
              vertical: 16,
            ),
      child: FittedBox(
        fit: BoxFit.fitHeight,
        alignment: Alignment.centerLeft,
        child: IconButton(
          onPressed: () => goToMain(AppLocalizations.of(context).locale),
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
}
