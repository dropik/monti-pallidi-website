import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/utils.dart';

class LogoGroup extends StatelessWidget {
  const LogoGroup({
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;

    return Padding(
      padding: !isMobile
          ? const EdgeInsets.symmetric(
              horizontal: 32,
              vertical: 16,
            )
          : const EdgeInsets.symmetric(
              horizontal: 16,
              vertical: 0,
            ),
      child: SizedBox(
        height: !isMobile ? 90 : 73,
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
